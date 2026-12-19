# Pattern backgrounds

Decorative `bg-pattern-*` utilities shipped in `@pandaworks-sw/lucid-ui/styles.css`. Every pattern has a light and a dark value (switched by the `.dark` class). Patterns are decorative: they carry no meaning, and text placed over them must still reach 4.5:1.

## Patterns

| Utility | Look |
|---|---|
| `bg-pattern-dots` | 1px dots on a 20px grid |
| `bg-pattern-grid` | 1px lines on a 24px grid |
| `bg-pattern-cross` | Cross-hatch, size via `--_cross-size` |
| `bg-pattern-noise` | Film-grain overlay (`::before`) |
| `bg-pattern-stripes` | Thin neutral 45° lines (7% alpha) |
| `bg-pattern-danger` | Wide 45° stripes from `--destructive` (14% light / 22% dark) |
| `bg-pattern-aurora`, `bg-pattern-aurora-{blue,purple,peach,indigo,green,amber,rose,teal}` | Soft colour blobs |

## Masks

Mask utilities fade any pattern out:

| Utility | Effect |
|---|---|
| `bg-pattern-fade-edges` | Fades toward all four edges |
| `bg-pattern-fade-bottom` | Solid at the top, gone at the bottom |
| `bg-pattern-fade-right` | Solid at the left, gone by 85% of the width |
| `bg-pattern-spotlight` | Radial ellipse; move it with `--pattern-spotlight-at` (default `center`) |

A CSS mask hides everything the element paints, children included. Put the pattern and the mask on an `aria-hidden` layer behind the content:

```tsx
<section className="relative overflow-hidden rounded-xl border">
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-grid bg-pattern-fade-edges" />
  <div className="relative">…content…</div>
</section>
```

## Danger zone

```tsx
<Card className="relative overflow-hidden">
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-danger bg-pattern-fade-right" />
  <CardHeader className="relative">
    <CardTitle>Delete this workspace</CardTitle>
    <CardDescription>Removes every project, member and file. This cannot be undone.</CardDescription>
    <CardAction>
      <Button action="delete">Delete workspace</Button>
    </CardAction>
  </CardHeader>
</Card>
```

## Measured contrast over patterns

| Text | Light | Dark |
|---|---|---|
| `muted-foreground` on danger stripes (card) | 7.3:1 | 5.98:1 |
| `foreground` on danger stripes (card) | 13.36:1 | 8.69:1 |
| `muted-foreground` on stripes / grid (page) | 6.47:1 | 8.68:1 |

Ratios use the darkest stripe pixel. Under `prefers-contrast: more`, muted text on danger stripes rises to 10.54:1 light and 7.77:1 dark.
