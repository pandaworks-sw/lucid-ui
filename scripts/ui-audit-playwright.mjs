import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE_URL = (process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:5187/lucid-ui').replace(/\/$/, '');
const OUT_DIR = path.join(ROOT, '.playwright/screenshot/ui-audit');
const serve = process.argv.includes('--serve');
let vite;
let serverClosed;
let browser;
const result = { checks: [], consoleErrors: [], pageErrors: [] };

async function startServer() {
  const url = new URL(BASE_URL);
  assert(['127.0.0.1', 'localhost'].includes(url.hostname), '--serve requires a local URL');
  vite = spawn(
    'pnpm',
    ['--filter', '@pandaworks-sw/demo', 'exec', 'vite', '--host', url.hostname, '--port', url.port, '--strictPort'],
    { cwd: ROOT, stdio: 'pipe' }
  );
  serverClosed = new Promise((resolve) => vite.once('close', resolve));
  let output = '';
  let startError;
  vite.on('error', (error) => {
    startError = error;
  });
  vite.stdout.on('data', (data) => {
    output += data;
  });
  vite.stderr.on('data', (data) => {
    output += data;
  });
  // Wait for our process to bind. Never audit an unrelated server on an occupied port.
  for (let attempt = 0; attempt < 150; attempt++) {
    if (startError) throw startError;
    if (vite.exitCode !== null) throw new Error(`Demo server exited: ${output}`);
    if (stripVTControlCharacters(output).includes('Local:')) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Demo server did not start: ${output}`);
}

async function check(name, action) {
  try {
    await action();
    result.checks.push({ name, pass: true });
  } catch (error) {
    result.checks.push({ name, pass: false, error: String(error) });
  }
}

async function run() {
  if (serve) await startServer();
  await fs.mkdir(OUT_DIR, { recursive: true });
  browser = await chromium.launch({ headless: true });
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      colorScheme: theme,
      reducedMotion: 'reduce',
    });
    // Contrast helpers shared by the evaluate() calls below (sRGB relative luminance).
    await context.addInitScript(() => {
      const rgba = (color) => {
        const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
        return { r, g, b, a };
      };
      // Solid colour of the nearest ancestor with an opaque background.
      const surfaceOf = (element) => {
        for (let node = element.parentElement; node; node = node.parentElement) {
          const bg = rgba(getComputedStyle(node).backgroundColor);
          if (bg.a === 1) return bg;
        }
        return rgba(getComputedStyle(document.documentElement).backgroundColor);
      };
      const luminance = ({ r, g, b }) => {
        const linear = [r, g, b].map((v) => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
      };
      const ratio = (a, b) => {
        const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
        return (high + 0.05) / (low + 0.05);
      };
      window.__contrast = { rgba, surfaceOf, ratio };
    });
    const page = await context.newPage();
    page.on('pageerror', (error) => result.pageErrors.push(String(error)));
    page.on('console', (message) => {
      if (message.type() === 'error') result.consoleErrors.push(message.text());
    });
    await check(`${theme}: button names and loading`, async () => {
      await page.goto(`${BASE_URL}/#/button`);
      await page.getByRole('heading', { name: 'Button', exact: true }).waitFor();
      assert.equal(await page.getByRole('button', { name: 'Edit Atlas project', exact: true }).count(), 1);
      assert.equal(
        await page.getByRole('button', { name: 'Save', exact: true }).first().getAttribute('aria-busy'),
        'true'
      );
      assert.equal(
        await page.locator('html').evaluate((element) => element.classList.contains('dark')),
        theme === 'dark'
      );
      await page.screenshot({ path: path.join(OUT_DIR, `button-${theme}.png`) });
    });
    await check(`${theme}: modal keyboard dismissal and focus return`, async () => {
      await page.goto(`${BASE_URL}/#/modal`);
      const trigger = page.getByRole('button', { name: 'Open Modal', exact: true }).first();
      await trigger.click();
      await page.getByRole('dialog', { name: 'Edit Profile', exact: true }).waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
      await page.waitForFunction(() => document.activeElement?.textContent === 'Open Modal');
      assert(await trigger.evaluate((element) => element === document.activeElement));
    });
    await check(`${theme}: sheet opens and closes`, async () => {
      await page.goto(`${BASE_URL}/#/sheet`);
      await page.getByRole('button', { name: 'Open right', exact: true }).click();
      const sheet = page.getByRole('dialog', { name: 'Sheet from right' });
      await sheet.waitFor();
      await page.waitForFunction(() => {
        const element = document.querySelector('[role="dialog"]');
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top >= 6 && rect.right <= innerWidth - 6 && rect.bottom <= innerHeight - 6;
      });
      assert(await sheet.evaluate((element) => Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) >= 12));
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
    });
    await check(`${theme}: dropdown keyboard dismissal`, async () => {
      await page.goto(`${BASE_URL}/#/dropdown-menu`);
      await page.getByRole('button', { name: 'Open Menu', exact: true }).click();
      await page.getByRole('menu').waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('menu').waitFor({ state: 'hidden' });
    });
    await check(`${theme}: card and table content`, async () => {
      await page.goto(`${BASE_URL}/#/card`);
      await page.getByText('Employee Overview', { exact: true }).first().waitFor();
      await page.goto(`${BASE_URL}/#/table`);
      await page.getByRole('cell', { name: 'EMP-001', exact: true }).first().waitFor();
    });
    await check(`${theme}: prefers-contrast more raises card and field edges`, async () => {
      await page.goto(`${BASE_URL}/#/card`);
      await page.getByText('Employee Overview', { exact: true }).first().waitFor();
      const edges = () =>
        page.evaluate(() => {
          const luminance = (color) => {
            const [r, g, b] = color
              .match(/[\d.]+/g)
              .slice(0, 3)
              .map((value) => Number(value) / 255);
            const linear = [r, g, b].map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
            return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
          };
          const ratio = (a, b) => {
            const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
            return (high + 0.05) / (low + 0.05);
          };
          const card = document.querySelector('[data-slot="card-header"]').parentElement;
          const cardStyle = getComputedStyle(card);
          // A fresh probe per token: reusing one would read a mid-transition colour.
          const token = (name) => {
            const probe = document.createElement('div');
            probe.style.color = `var(${name})`;
            document.body.append(probe);
            const value = getComputedStyle(probe).color;
            probe.remove();
            return value;
          };
          const page = token('--background');
          const input = token('--input');
          const muted = token('--muted-foreground');
          return {
            cardEdgeVsPage: ratio(cardStyle.borderTopColor, page),
            cardEdgeVsCard: ratio(cardStyle.borderTopColor, cardStyle.backgroundColor),
            inputVsCard: ratio(input, cardStyle.backgroundColor),
            mutedOnCard: ratio(muted, cardStyle.backgroundColor),
          };
        });
      const normal = await edges();
      await page.emulateMedia({ contrast: 'more' });
      const more = await edges();
      await page.screenshot({ path: path.join(OUT_DIR, `card-${theme}-contrast-more.png`) });
      await page.emulateMedia({ contrast: 'no-preference' });
      assert(more.cardEdgeVsPage >= 3, `card edge vs page ${more.cardEdgeVsPage}`);
      assert(more.cardEdgeVsCard >= 3, `card edge vs card ${more.cardEdgeVsCard}`);
      assert(more.inputVsCard >= 3, `input edge vs card ${more.inputVsCard}`);
      assert(more.mutedOnCard > normal.mutedOnCard, 'muted text did not strengthen');
    });
    // Control edges (--control-edge) and the contrast-more tokens (--input, --border)
    // act on the same controls: re-measure them together in both contrast modes.
    const measureControls = () =>
      page.evaluate(() => {
        const rgba = (color) => {
          const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
          return { r, g, b, a };
        };
        // Solid colour of the nearest ancestor with an opaque background.
        const surfaceOf = (element) => {
          for (let node = element.parentElement; node; node = node.parentElement) {
            const bg = rgba(getComputedStyle(node).backgroundColor);
            if (bg.a === 1) return bg;
          }
          return rgba(getComputedStyle(document.documentElement).backgroundColor);
        };
        const over = (top, bottom) => ({
          r: top.r * top.a + bottom.r * (1 - top.a),
          g: top.g * top.a + bottom.g * (1 - top.a),
          b: top.b * top.a + bottom.b * (1 - top.a),
          a: 1,
        });
        const luminance = ({ r, g, b }) => {
          const linear = [r, g, b].map((v) => {
            const c = v / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
        };
        const ratio = (a, b) => {
          const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
          return (high + 0.05) / (low + 0.05);
        };
        const switches = [...document.querySelectorAll('[data-slot="switch"][data-state="unchecked"]:not(:disabled)')];
        const checkboxes = [
          ...document.querySelectorAll('[data-slot="checkbox"][data-state="unchecked"]:not(:disabled)'),
        ];
        return {
          switches: switches.map((element) => {
            const style = getComputedStyle(element);
            const surface = surfaceOf(element);
            const track = over(rgba(style.backgroundColor), surface);
            const thumb = over(
              rgba(getComputedStyle(element.querySelector('[data-slot="switch-thumb"]')).backgroundColor),
              track
            );
            return {
              edgeVsSurface: ratio(rgba(style.borderTopColor), surface),
              thumbVsTrack: ratio(thumb, track),
            };
          }),
          checkboxes: checkboxes.map((element) =>
            ratio(rgba(getComputedStyle(element).borderTopColor), surfaceOf(element))
          ),
        };
      });
    for (const contrast of ['no-preference', 'more']) {
      await check(`${theme} contrast ${contrast}: switch and checkbox edges`, async () => {
        await page.emulateMedia({ contrast });
        await page.goto(`${BASE_URL}/#/switch`);
        await page.locator('[data-slot="switch"]').first().waitFor();
        const switchPage = await measureControls();
        await page.goto(`${BASE_URL}/#/checkbox`);
        await page.locator('[data-slot="checkbox"]').first().waitFor();
        const checkboxPage = await measureControls();
        await page.emulateMedia({ contrast: 'no-preference' });
        assert(switchPage.switches.length > 0 && checkboxPage.checkboxes.length > 0, 'no unchecked controls found');
        for (const [index, item] of switchPage.switches.entries()) {
          assert(item.edgeVsSurface >= 3, `switch ${index} edge vs surface ${item.edgeVsSurface.toFixed(2)}`);
          // The default light thumb sits on a pale track and relies on the edge; contrast-more must not regress.
          if (contrast === 'more') {
            assert(item.thumbVsTrack >= 3, `switch ${index} thumb vs track ${item.thumbVsTrack.toFixed(2)}`);
          }
        }
        for (const [index, value] of checkboxPage.checkboxes.entries()) {
          assert(value >= 3, `checkbox ${index} edge vs surface ${value.toFixed(2)}`);
        }
      });
    }
    await check(`${theme}: menu corners and button tone on one page`, async () => {
      await page.goto(`${BASE_URL}/pure-showcase#/dashboard`);
      const create = page.getByRole('button', { name: 'New project', exact: true });
      await create.waitFor();
      assert(
        await create.evaluate((element) => getComputedStyle(element).backgroundImage.includes('gradient')),
        'solid button is missing its derived tone'
      );
      await page.getByRole('button', { name: /Ahmad Razif/ }).click();
      const menu = page.getByRole('menu');
      await menu.waitFor();
      assert.equal(
        await menu.evaluate((element) => getComputedStyle(element).borderTopLeftRadius),
        '13px',
        'menu container must use the concentric menu radius'
      );
      await page.screenshot({ path: path.join(OUT_DIR, `menu-button-${theme}.png`) });
      await page.keyboard.press('Escape');
      await menu.waitFor({ state: 'hidden' });
    });
    await check(`${theme}: popover opens and closes`, async () => {
      await page.goto(`${BASE_URL}/#/popover`);
      await page.getByRole('button', { name: 'Open Popover', exact: true }).click();
      await page.locator('[data-slot="popover-content"]').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('[data-slot="popover-content"]').waitFor({ state: 'hidden' });
    });
    await check(`${theme}: SaaS account menu`, async () => {
      await page.goto(`${BASE_URL}/saas-showcase`);
      await page.getByRole('button', { name: 'Account', exact: true }).click();
      await page.getByRole('menu').waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('menu').waitFor({ state: 'hidden' });
    });
    // Tailwind v4 ignores the v3 `-[--var]` form, so check the Radix size and origin
    // variables actually reach the computed style.
    await check(`${theme}: Radix size and origin variables apply`, async () => {
      await page.goto(`${BASE_URL}/#/select`);
      await page.locator('button[role="combobox"]').first().click();
      const listbox = page.getByRole('listbox');
      await listbox.waitFor();
      const select = await listbox.evaluate((element) => {
        const content = element.closest('[data-radix-select-viewport]')?.parentElement ?? element;
        const style = getComputedStyle(content);
        return {
          maxHeight: style.maxHeight,
          available: style.getPropertyValue('--radix-select-content-available-height').trim(),
        };
      });
      assert.notEqual(select.maxHeight, 'none', 'select max-height not applied');
      assert(
        Math.abs(Number.parseFloat(select.maxHeight) - Number.parseFloat(select.available)) < 0.5,
        `select max-height ${select.maxHeight} does not follow the available height ${select.available}`
      );
      // The computed origin must equal what the Radix variable resolves to on the same box.
      // Polled: the popper writes the variable a frame after the content mounts.
      const originApplied = (selector, variable) =>
        page
          .waitForFunction(
            ([sel, name]) => {
              const element = document.querySelector(sel);
              if (!element || !getComputedStyle(element).getPropertyValue(name).trim()) return false;
              const applied = getComputedStyle(element).transformOrigin;
              const previous = element.style.transformOrigin;
              element.style.transformOrigin = `var(${name})`;
              const expected = getComputedStyle(element).transformOrigin;
              element.style.transformOrigin = previous;
              return applied === expected;
            },
            [selector, variable],
            { timeout: 2000 }
          )
          .then(
            () => true,
            () => false
          );
      assert(
        await originApplied(':has(> [data-radix-select-viewport])', '--radix-select-content-transform-origin'),
        'select transform-origin not applied'
      );
      await page.keyboard.press('Escape');

      await page.goto(`${BASE_URL}/#/dropdown-menu`);
      await page.getByRole('button', { name: 'Open Menu', exact: true }).click();
      await page.getByRole('menu').waitFor();
      assert(
        await originApplied('[role="menu"]', '--radix-dropdown-menu-content-transform-origin'),
        'dropdown transform-origin not applied'
      );
      await page.keyboard.press('Escape');
      await page.getByRole('menu').waitFor({ state: 'hidden' });

      await page.goto(`${BASE_URL}/pure-showcase#/dashboard`);
      const userTrigger = page.getByRole('button', { name: /Ahmad Razif/ });
      await userTrigger.waitFor();
      // Measure before opening: Radix hides the trigger from the a11y tree once the menu is open.
      const triggerWidth = (await userTrigger.boundingBox()).width;
      await userTrigger.click();
      const menuWidth = await page.getByRole('menu').evaluate((element) => element.getBoundingClientRect().width);
      await page.keyboard.press('Escape');
      assert(
        Math.abs(menuWidth - Math.max(triggerWidth, 224)) < 1,
        `user menu ${menuWidth}px does not match trigger ${triggerWidth}px`
      );
    });
    // Every text-field boundary sits on --field-edge and must clear 3:1 on whatever surface holds it.
    for (const contrast of ['no-preference', 'more']) {
      await check(`${theme} contrast ${contrast}: text-field edges`, async () => {
        await page.emulateMedia({ contrast });
        const failures = [];
        for (const [route, selector] of [
          ['input', '[data-slot="input"]'],
          ['textarea', 'textarea'],
          ['select', 'button[role="combobox"]'],
          ['tag-input', '[data-slot="tag-input"]'],
        ]) {
          await page.goto(`${BASE_URL}/#/${route}`);
          await page.locator(selector).first().waitFor();
          const values = await page.evaluate((sel) => {
            const { rgba, surfaceOf, ratio } = window.__contrast;
            return [...document.querySelectorAll(sel)]
              .filter((element) => !element.matches(':disabled, [aria-invalid="true"], [data-disabled]'))
              .map((element) => ratio(rgba(getComputedStyle(element).borderTopColor), surfaceOf(element)));
          }, selector);
          if (values.length === 0) failures.push(`${route}: no fields found`);
          for (const [index, value] of values.entries()) {
            if (value < 3) failures.push(`${route} ${index}: ${value.toFixed(2)}`);
          }
        }
        await page.emulateMedia({ contrast: 'no-preference' });
        assert.deepEqual(failures, [], `field edges under 3:1: ${failures.join(', ')}`);
      });
    }
    await check(`${theme}: toggle state and split-button text contrast`, async () => {
      await page.goto(`${BASE_URL}/#/toggle`);
      const toggle = page.locator('[data-slot="toggle"][data-state="off"]:not(:disabled)').first();
      await toggle.waitFor();
      const measureToggles = () =>
        page.evaluate(() => {
          const { rgba, surfaceOf, ratio } = window.__contrast;
          return [...document.querySelectorAll('[data-slot="toggle"]:not(:disabled)')].map((element) => {
            const style = getComputedStyle(element);
            const surface = surfaceOf(element);
            const fill = rgba(style.backgroundColor);
            return {
              state: element.dataset.state,
              outline: Number.parseFloat(style.borderTopWidth) > 0,
              fillVsSurface: fill.a === 1 ? ratio(fill, surface) : 1,
              edgeVsSurface: ratio(rgba(style.borderTopColor), surface),
            };
          });
        });
      await page.mouse.move(0, 0);
      const before = await measureToggles();
      await toggle.click();
      await page.mouse.move(0, 0);
      const after = await measureToggles();
      await toggle.click();
      for (const item of [...before, ...after]) {
        if (item.state === 'on') assert(item.fillVsSurface >= 3, `toggle on-fill vs surface ${item.fillVsSurface}`);
        if (item.outline) assert(item.edgeVsSurface >= 3, `toggle outline edge ${item.edgeVsSurface}`);
      }
      assert(
        after.some((item) => item.state === 'on'),
        'no toggle reached the on state'
      );

      await page.goto(`${BASE_URL}/#/split-button`);
      await page.getByRole('button', { name: 'More options' }).first().waitFor();
      const split = await page.evaluate(() => {
        const { rgba, ratio } = window.__contrast;
        return [...document.querySelectorAll('button[class*="bg-destructive-aa"], button[class*="bg-primary "]')]
          .filter((element) => !element.disabled)
          .map((element) => {
            const style = getComputedStyle(element);
            return {
              text: ratio(rgba(style.color), rgba(style.backgroundColor)),
              toned: style.backgroundImage.includes('gradient'),
            };
          });
      });
      assert(split.length > 0, 'no solid split buttons found');
      for (const [index, item] of split.entries()) {
        assert(item.text >= 4.5, `split-button ${index} text ${item.text.toFixed(2)}`);
        assert(item.toned, `split-button ${index} is missing the derived tone`);
      }
    });
    await check(`${theme}: success button label contrast and tone`, async () => {
      const failures = [];
      for (const route of ['button', 'split-button']) {
        await page.goto(`${BASE_URL}/#/${route}`);
        await page.locator('button[class*="bg-success-aa"]').first().waitFor();
        await page.mouse.move(0, 0);
        const items = await page.evaluate(() => {
          const { rgba, ratio } = window.__contrast;
          return [...document.querySelectorAll('button[class*="bg-success-aa"]:not(:disabled)')].map((element) => {
            const style = getComputedStyle(element);
            return {
              text: ratio(rgba(style.color), rgba(style.backgroundColor)),
              toned: style.backgroundImage.includes('gradient'),
            };
          });
        });
        if (items.length === 0) failures.push(`${route}: no success buttons`);
        for (const [index, item] of items.entries()) {
          if (item.text < 4.5) failures.push(`${route} ${index}: label ${item.text.toFixed(2)}`);
          if (!item.toned) failures.push(`${route} ${index}: missing the derived tone`);
        }
      }
      assert.deepEqual(failures, [], failures.join(', '));
    });
    // Outline Button / SplitButton edges (and the ghost SplitButton divider) sit on --field-edge:
    // 3:1 against the card and page panels that hold them and against their own fill.
    for (const contrast of ['no-preference', 'more']) {
      await check(`${theme} contrast ${contrast}: outline button edges`, async () => {
        await page.emulateMedia({ contrast });
        const failures = [];
        for (const [route, testId] of [
          ['button', 'button-outline-surfaces'],
          ['split-button', 'split-button-surfaces'],
        ]) {
          await page.goto(`${BASE_URL}/#/${route}`);
          await page.locator(`[data-testid="${testId}"] [data-surface]`).first().waitFor();
          await page.mouse.move(0, 0);
          const values = await page.evaluate((id) => {
            const { rgba, ratio } = window.__contrast;
            const out = [];
            for (const panel of document.querySelectorAll(`[data-testid="${id}"] [data-surface]`)) {
              const surface = rgba(getComputedStyle(panel).backgroundColor);
              for (const button of panel.querySelectorAll('button')) {
                const style = getComputedStyle(button);
                const fill = rgba(style.backgroundColor);
                for (const side of ['Top', 'Left']) {
                  if (Number.parseFloat(style[`border${side}Width`]) === 0) continue;
                  const edge = rgba(style[`border${side}Color`]);
                  const name = `${panel.dataset.surface} "${button.textContent.trim() || button.getAttribute('aria-label')}" ${side.toLowerCase()}`;
                  out.push({ name, value: ratio(edge, surface) });
                  if (fill.a === 1) out.push({ name: `${name} vs own fill`, value: ratio(edge, fill) });
                }
              }
            }
            return out;
          }, testId);
          if (values.length === 0) failures.push(`${route}: no outline edges found`);
          for (const { name, value } of values) if (value < 3) failures.push(`${route} ${name}: ${value.toFixed(2)}`);
        }
        await page.goto(`${BASE_URL}/#/pagination`);
        await page.locator('[aria-current="page"]').first().waitFor();
        const active = await page.evaluate(() => {
          const { rgba, surfaceOf, ratio } = window.__contrast;
          return [...document.querySelectorAll('[aria-current="page"]')].map((element) =>
            ratio(rgba(getComputedStyle(element).borderTopColor), surfaceOf(element))
          );
        });
        for (const [index, value] of active.entries()) {
          if (value < 3) failures.push(`pagination active ${index}: ${value.toFixed(2)}`);
        }
        await page.emulateMedia({ contrast: 'no-preference' });
        assert.deepEqual(failures, [], `outline edges under 3:1: ${failures.join(', ')}`);
      });
    }
    await check(`${theme}: toggle-group text labels fit their items`, async () => {
      await page.goto(`${BASE_URL}/#/toggle-group`);
      await page.locator('[data-testid="toggle-group-text-labels"] [data-slot="toggle-group-item"]').first().waitFor();
      const groups = await page.evaluate(() =>
        [...document.querySelectorAll('[data-slot="toggle-group"]')].map((group) => {
          const items = [...group.querySelectorAll('[data-slot="toggle-group-item"]')];
          return {
            label: group.getAttribute('aria-label') ?? '',
            items: items.map((item, index) => {
              const box = item.getBoundingClientRect();
              const style = getComputedStyle(item);
              const range = document.createRange();
              range.selectNodeContents(item);
              const content = range.getBoundingClientRect();
              return {
                text: item.textContent.trim(),
                iconOnly: item.textContent.trim() === '' && item.querySelector('svg') !== null,
                overflow: item.scrollWidth - item.clientWidth,
                insetLeft: content.left - box.left,
                insetRight: box.right - content.right,
                radiusLeft: Number.parseFloat(style.borderTopLeftRadius),
                radiusRight: Number.parseFloat(style.borderTopRightRadius),
                first: index === 0,
                last: index === items.length - 1,
              };
            }),
          };
        })
      );
      const failures = [];
      for (const group of groups) {
        for (const item of group.items) {
          const name = `${group.label} "${item.text}"`;
          if (item.overflow > 0) failures.push(`${name} overflows by ${item.overflow}px`);
          if (!item.iconOnly && (item.insetLeft < 4 || item.insetRight < 4)) {
            failures.push(
              `${name} label touches the edge (${item.insetLeft.toFixed(1)}/${item.insetRight.toFixed(1)})`
            );
          }
          if (item.first && item.radiusLeft === 0) failures.push(`${name} lost its left corners`);
          if (item.last && item.radiusRight === 0) failures.push(`${name} lost its right corners`);
          if (!item.first && item.radiusLeft > 0) failures.push(`${name} has an inner left radius`);
          if (!item.last && item.radiusRight > 0) failures.push(`${name} has an inner right radius`);
        }
      }
      assert(groups.length >= 6, `expected the text-label groups, found ${groups.length} groups`);
      assert.deepEqual(failures, [], failures.join(', '));
    });
    await check(`${theme}: command drops its frame inside overlays`, async () => {
      await page.goto(`${BASE_URL}/#/command`);
      const frame = (selector) =>
        page.evaluate((sel) => {
          const element = document.querySelector(sel);
          if (!element) return null;
          const style = getComputedStyle(element);
          const box = element.getBoundingClientRect();
          const host = element.closest('[role="dialog"], [data-slot="popover-content"]')?.getBoundingClientRect();
          // Tailwind composes box-shadow from several layers; a frame-free Command leaves them all transparent.
          const layers = style.boxShadow === 'none' ? [] : (style.boxShadow.match(/rgba?\([^)]*\)/g) ?? []);
          const visibleShadow = layers.some((color) => {
            const alpha = color.match(/[\d.]+/g).map(Number)[3];
            return alpha === undefined || alpha > 0;
          });
          return {
            border: Number.parseFloat(style.borderTopWidth),
            shadow: visibleShadow,
            inside:
              !host ||
              (box.left >= host.left - 0.5 && box.right <= host.right + 0.5 && box.bottom <= host.bottom + 0.5),
          };
        }, selector);
      await page.locator('[cmdk-root]').first().waitFor();
      const standalone = await frame('[cmdk-root]');
      assert(standalone && standalone.border > 0, 'standalone Command lost its border');
      assert(standalone.shadow, 'standalone Command lost its shadow');
      const failures = [];
      for (const [trigger, host] of [
        ['Search in Modal', '[data-slot="modal-content"]'],
        ['Search in Dialog', '[data-slot="dialog-content"]'],
        ['Search in Sheet', '[data-slot="sheet-content"]'],
        ['Search in Popover', '[data-slot="popover-content"]'],
      ]) {
        await page.getByRole('button', { name: trigger, exact: true }).click();
        const selector = `${host} [cmdk-root]`;
        await page.locator(selector).waitFor();
        const inner = await frame(selector);
        if (inner.border !== 0) failures.push(`${trigger}: border ${inner.border}px`);
        if (inner.shadow) failures.push(`${trigger}: visible shadow`);
        if (!inner.inside) failures.push(`${trigger}: Command spills outside the overlay`);
        await page.keyboard.press('Escape');
        await page.locator(selector).waitFor({ state: 'detached' });
      }
      assert.deepEqual(failures, [], failures.join(', '));
    });
    // Pointer in the gap between two sidebar items must hover and activate the lower item.
    async function sidebarGap(selector, upper, lower) {
      const items = page.locator(selector);
      await items.nth(lower).scrollIntoViewIfNeeded();
      const [a, b] = await Promise.all([items.nth(upper).boundingBox(), items.nth(lower).boundingBox()]);
      const x = b.x + b.width / 2;
      const y = (a.y + a.height + b.y) / 2;
      assert(b.y - (a.y + a.height) > 0, `${selector}: expected a gap between items ${upper} and ${lower}`);
      await page.mouse.move(x, y);
      const hit = await page.evaluate(
        ([px, py, sel]) => {
          const element = document.elementFromPoint(px, py)?.closest(sel);
          return element && { text: element.textContent.trim(), bg: getComputedStyle(element).backgroundColor };
        },
        [x, y, selector]
      );
      const expected = (await items.nth(lower).textContent()).trim();
      assert.equal(hit?.text, expected, `${selector}: gap is not part of "${expected}"`);
      // Hover colours animate in (transition-colors), so poll until the fill settles.
      const hovered = await page
        .waitForFunction(
          ([px, py, sel]) => {
            const element = document.elementFromPoint(px, py)?.closest(sel);
            return element && getComputedStyle(element).backgroundColor !== 'rgba(0, 0, 0, 0)';
          },
          [x, y, selector],
          { timeout: 2000 }
        )
        .then(
          () => true,
          () => false
        );
      assert(hovered, `${selector}: no hover state in the gap (${hit.bg})`);
      await page.mouse.click(x, y);
      await page.waitForFunction(
        ([sel, index]) => document.querySelectorAll(sel)[index]?.getAttribute('data-active') === 'true',
        [selector, lower]
      );
    }
    await check(`${theme}: sidebar gap hover and click`, async () => {
      await page.goto(`${BASE_URL}/pure-showcase#/dashboard`);
      await sidebarGap('[data-sidebar="menu"] > li > [data-sidebar="menu-button"]', 2, 3);
      await page.goto(`${BASE_URL}/#/app-shell`);
      await page.getByRole('heading', { name: 'Gap-free menu hit area' }).waitFor();
      await sidebarGap('[data-sidebar="menu-sub-button"]', 0, 1);
      // The strip between the sub-list's edge and its first / last row (SidebarMenuSub's
      // py-0.5) must also belong to that row.
      const edgeHits = await page.evaluate(() => {
        const list = document.querySelector('[data-sidebar="menu-sub"]');
        const items = list.querySelectorAll('[data-sidebar="menu-sub-button"]');
        const [first, last] = [items[0], items[items.length - 1]];
        const listBox = list.getBoundingClientRect();
        const firstBox = first.getBoundingClientRect();
        const lastBox = last.getBoundingClientRect();
        const x = firstBox.x + firstBox.width / 2;
        return {
          top:
            document
              .elementFromPoint(x, (listBox.top + firstBox.top) / 2)
              ?.closest('[data-sidebar="menu-sub-button"]') === first,
          bottom:
            document
              .elementFromPoint(x, (lastBox.bottom + listBox.bottom) / 2)
              ?.closest('[data-sidebar="menu-sub-button"]') === last,
        };
      });
      assert(edgeHits.top, 'strip above the first sub item is dead space');
      assert(edgeHits.bottom, 'strip below the last sub item is dead space');
    });
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of ['dashboard', 'projects']) {
        await check(`${theme} ${width}: ${route} layout`, async () => {
          await page.goto(`${BASE_URL}/pure-showcase#/${route}`);
          const heading = page.getByRole('heading', {
            name: route === 'dashboard' ? 'Workspace' : 'Projects',
            exact: true,
          });
          await heading.waitFor();
          await page.screenshot({ path: path.join(OUT_DIR, `${route}-${theme}-${width}.png`) });
          const dimensions = await page.evaluate(() => ({
            viewport: innerWidth,
            document: document.documentElement.scrollWidth,
          }));
          assert(dimensions.document <= dimensions.viewport, `${route}: horizontal page overflow at ${width}px`);
          assert(
            await heading.evaluate((element) => parseFloat(getComputedStyle(element).fontSize) >= 24),
            'Page titles must be at least 24px'
          );
          if (route === 'projects') {
            assert.equal(
              await page.getByRole('button', { name: 'New project', exact: true }).count(),
              1,
              'Projects must have one New project action'
            );
            assert.equal(
              await page.getByRole('button', { name: 'Sort projects', exact: true }).count(),
              1,
              'Hidden columns must remain sortable'
            );
            const names = () => page.locator('tbody tr td:first-child button:first-child').allTextContents();
            const beforeSort = await names();
            assert(beforeSort.length > 0, 'Project names must exist before checking sorting');
            await page.getByRole('button', { name: 'Sort projects', exact: true }).click();
            await page.getByRole('menuitem', { name: 'Progress', exact: true }).click();
            const afterSort = await names();
            assert.notDeepEqual(afterSort, beforeSort, 'Progress sort must change project order');
            await page.getByRole('button', { name: 'Sort projects', exact: true }).click();
            await page.getByRole('menuitem', { name: 'Due date', exact: true }).click();
            assert.notDeepEqual(await names(), afterSort, 'Due date sort must change project order');
            const actions = await page.getByRole('button', { name: 'Row actions', exact: true }).first().boundingBox();
            assert(actions && actions.x + actions.width <= width, 'Row actions must stay in view');
          } else {
            assert(
              await page
                .locator('[data-slot="stat-card"] [data-slot="animated-number"]')
                .first()
                .evaluate((element) => parseFloat(getComputedStyle(element).fontSize) >= 28),
              'Short headline metrics must be at least 28px'
            );
          }
        });
        if (width === 1440) {
          await check(`${theme}: ${route} accessibility`, async () => {
            const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
            const violations = scan.violations.filter(
              (item) => item.impact === 'serious' || item.impact === 'critical'
            );
            assert.deepEqual(
              violations.map((item) => ({
                id: item.id,
                impact: item.impact,
                nodes: item.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
              })),
              [],
              'No serious or critical accessibility violations'
            );
          });
        }
      }
    }
    await check(`${theme}: mobile component navigation`, async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${BASE_URL}/#/button`);
      await page.getByRole('heading', { name: 'Button', exact: true }).waitFor();
      const menu = page.getByRole('button', { name: 'Browse components', exact: true });
      assert.equal(await menu.count(), 1, 'Mobile gallery needs a component navigation control');
      await menu.click();
      const navigation = page.getByRole('dialog', { name: 'Components', exact: true });
      await navigation.waitFor();
      await navigation.getByRole('button', { name: 'Input', exact: true }).click();
      await navigation.waitFor({ state: 'hidden' });
      await page.getByRole('heading', { name: 'Input', exact: true }).waitFor();
      await page.screenshot({ path: path.join(OUT_DIR, `gallery-${theme}-390.png`) });
    });
    await context.close();
  }
}

try {
  await run();
} catch (error) {
  result.pageErrors.push(String(error));
} finally {
  await browser?.close();
  if (vite?.pid && vite.exitCode === null && vite.signalCode === null) {
    vite.kill('SIGTERM');
  }
  await serverClosed;
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.writeFile(path.join(OUT_DIR, 'results.json'), JSON.stringify(result, null, 2));
}
const failed = result.checks.filter((entry) => !entry.pass);
process.stdout.write(
  `${result.checks.length - failed.length} browser checks passed; ${failed.length} failed; ${result.pageErrors.length} page errors; ${result.consoleErrors.length} console errors\n`
);
if (failed.length || result.pageErrors.length || result.consoleErrors.length) {
  process.stderr.write(`${JSON.stringify(result, null, 2)}\n`);
  process.exitCode = 1;
}
