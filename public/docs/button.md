# Button

A button with action presets, icon support, auto-tooltips, and loading state. Replaces the old `ActionButton` component.

Variants: `default`, `secondary`, `outline`, `destructive`, `success`, `ghost`, `link`
Sizes: `default`, `sm`, `lg`, `icon`, `icon-sm`, `icon-lg`

Props:
- `variant` -- Visual style variant
- `size` -- Size of the button
- `asChild` -- Render as child element (Radix Slot)
- `action` -- Action preset that auto-resolves icon, variant, and label (see table below)
- `icon` -- Custom icon override (any Lucide icon or ElementType). Overrides the action preset icon
- `tooltip` -- Tooltip text. Auto-shown for icon-only sizes; falls back to preset label
- `loading` -- Shows a motion-aware Loader2 spinner, disables the native button, and sets `aria-busy`.

Action presets (use `action` prop instead of manually setting icon + variant):

| Action | Icon | Default Variant | Auto-Label |
|--------|------|-----------------|------------|
| `create` | Plus | default | Create |
| `edit` | Pencil | outline | Edit |
| `save` | Save | default | Save |
| `delete` | Trash2 | destructive | Delete |
| `cancel` | X | outline | Cancel |
| `view` | Eye | ghost | View |
| `export` | Download | outline | Export |
| `import` | Upload | outline | Import |
| `archive` | Archive | secondary | Archive |
| `duplicate` | Copy | outline | Duplicate |
| `print` | Printer | outline | Print |
| `link` | ExternalLink | ghost | Link |

Resolution order:
- **Variant**: explicit `variant` prop > action preset variant > `"default"`
- **Icon**: `loading` spinner > explicit `icon` prop > action preset icon > none
- **Children**: explicit children > action preset label (only for non-icon sizes)

`asChild` notes:
- Use `asChild` when you need a non-button element (e.g. an `<a>` or a router `<Link>`) styled as a button. Radix `Slot` requires the child to be a single React element, so the consumer's element fully owns its internals.
- `icon`, `action`, and `loading` are ignored when `asChild` is true — render any icon inside the child element yourself. Auto-tooltip for icon-only sizes is also skipped (the slotted element renders directly without the tooltip wrapper).

```tsx
import { Button } from "@/components/ui/button"

// Action preset (auto icon + variant + label)
<Button action="create" onClick={handleCreate} />

// Icon-only with auto-tooltip
<Button action="edit" size="icon" onClick={handleEdit} />

// Custom icon on a preset
<Button action="create" icon={FilePlus}>New Template</Button>

// Override variant
<Button action="delete" variant="outline">Remove</Button>

// Loading state
<Button action="save" loading={isSaving} onClick={handleSave} />

// Standalone icon + tooltip (no action preset)
<Button icon={Settings} size="icon" tooltip="Settings" />

// Plain usage (no preset)
<Button variant="outline" size="sm">Cancel</Button>

// Positive confirm (approve, publish, mark done)
<Button variant="success" icon={Check}>Approve</Button>
```

Sizing guidance (SaaS consistency)

Pick `size` by the surrounding density, not by personal preference. Within a single Pandahrms app the same scenario should always use the same size.

| Scenario | Size |
|----------|------|
| `PageHeader` actions, page-level toolbar | `default` |
| Modal / Dialog / Sheet footer actions | `default` |
| Form submit / cancel buttons | `default` |
| Card header action (top-right of a `Card`) | `default` |
| Inline action inside a `Table` row | `sm` |
| Inline action inside a list item / dense `Card` row | `sm` |
| Filter bars and dense toolbars above a table | `sm` |
| Inline `Badge`-adjacent action | `sm` |
| Marketing or landing-page hero CTA | `lg` |
| Empty-state primary action (large illustration + headline) | `lg` |
| Onboarding / single-purpose full-screen step | `lg` |

Icon-only sizes track the text variants — pair `icon` with `default` rows, `icon-sm` with `sm` rows (e.g. row actions in a table), `icon-lg` only in hero contexts.

Rules of thumb:
- **`default` is the SaaS default.** If you're not sure, use `default`.
- **Drop to `sm` only inside a density context** (table row, list item, filter bar). Don't sprinkle `sm` on a page header just because the button "looks big."
- **`lg` is rarely correct inside the product.** Reserve it for marketing surfaces and empty states. CRUD screens should not use `lg`.
- **Don't mix sizes in the same row of buttons.** A `<Button action="save">` and `<Button action="cancel">` next to each other must share a size.

Confirmation dialogs: Button does not include built-in confirmation. Wrap with `AlertDialog` for destructive actions:

```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button action="delete" />
  </AlertDialogTrigger>
  {/* AlertDialogContent... */}
</AlertDialog>
```

Dependencies: tooltip

## One-colour solid states

The `default`, `destructive` and `success` variants derive every state from one base colour (`--primary`, `--destructive-aa` and `--success-aa`) with CSS relative colour, `oklch(from var(--btn-base) …)`:

- **Rest:** the bottom half is slightly darker, with a 1px lighter line on top and a half-pixel darker edge at the bottom.
- **Hover:** the fill moves a little away from the label colour. Dark fills get darker; light fills (dark-mode `default`) get lighter.
- **Pressed:** the fill moves further, the shade flips to the top half, and the edge line moves to the top. The existing 1px press-down stays; there is no scale.

This sits behind `@supports (color: oklch(from red calc(l - 0.1) c h))` (the `relative-color:` variant in `styles.css`). Browsers without relative colour keep the previous look: `hover:bg-primary/90` and a flat destructive fill.

Label contrast never drops below rest:

| Variant | Light rest / hover / pressed | Dark rest / hover / pressed |
|---|---|---|
| `default` | 15.2 / 16.6 / 16.6 | 11.9 / 11.9 / 11.9 (darkest pixel) |
| `destructive` | 6.4 / 7.4 / 7.4 | 6.4 / 7.4 / 7.4 |
| `success` | 5.46 / 6.24 / 6.86 | 5.46 / 6.24 / 6.86 |

`outline`, `secondary`, `ghost` and `link` are neutral surface buttons and keep their own hover fills. Disabled stays at 40% opacity (inactive controls are exempt from WCAG 1.4.3).

To give a custom solid button the same states, set `--btn-base` and add the `btn-tone` utility plus the `relative-color:*` classes used by the `default` variant.

## Success variant

`success` is the solid green action for a positive confirm: approve, publish, mark complete. Use it sparingly — one per view, next to a neutral `outline` cancel. Do not use it for ordinary saves (`default`) or for status display (use `Badge`).

It fills with `--success-aa` (`#3b763e`, the same in both themes). The chroma `--success` (`#4f8a52`) only reaches 4.13:1 with a white label, so it stays for dots, meters and chart fills.

## Outline edge

The `outline` border uses `--field-edge`, the same token as text-field borders, so the boundary clears WCAG 1.4.11 (3:1) on every surface a button sits on:

| Theme | vs card | vs page | vs input-bg (own fill) |
|---|---|---|---|
| Light (`#79858f`) | 3.77 | 3.14 | 3.38 |
| Dark (`#75818b`) | 3.17 | 4.56 | 4.02 |

Everything built on `buttonVariants({ variant: 'outline' })` picks this up, including the active `Pagination` page, the `AlertDialogCancel` button, the `DatePicker` / `DateRangePicker` / `SelectPicker` triggers (now the same edge as text fields) and the `edit`, `cancel`, `export`, `import`, `duplicate` and `print` presets. `Calendar` nav buttons default to `ghost` and are unaffected unless `buttonVariant="outline"` is passed.

## Accessible names

Native icon-only buttons use the tooltip text, then the action preset label, as a fallback accessible name. Explicit `aria-label` and `aria-labelledby` take precedence. Supply an explicit label for a custom icon without a tooltip/preset. Visible text labels remain unchanged. When using `asChild`, put the accessible name and disabled/loading handling on the child element.
