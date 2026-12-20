# SplitButton

Compound button with primary action and dropdown for secondary actions.

```tsx
import {
  SplitButton, SplitButtonAction,
  SplitButtonMenu, SplitButtonMenuItem,
} from "@/components/ui/split-button"

<SplitButton variant="default">
  <SplitButtonAction onClick={handleSave}>Save</SplitButtonAction>
  <SplitButtonMenu>
    <SplitButtonMenuItem onClick={handleSaveDraft}>Save as Draft</SplitButtonMenuItem>
    <SplitButtonMenuItem onClick={handlePublish}>Save and Publish</SplitButtonMenuItem>
  </SplitButtonMenu>
</SplitButton>
```

Variants: `default`, `secondary`, `outline`, `destructive`, `success`, `ghost`

`default`, `destructive` and `success` use the same solid tone as `Button` (one base colour for rest, hover and pressed; older browsers keep a flat fill). `destructive` fills with `--destructive-aa` (white label 6.4:1) and `success` with `--success-aa` (white label 5.46:1), in both themes.

`outline` matches `Button`'s outline: `--field-edge` border on a `bg-input-bg` fill, so the edge clears 3:1 on card, page and its own fill (light 3.77 / 3.14 / 3.38, dark 3.17 / 4.56 / 4.02). The action's right edge is the divider. The `ghost` divider also uses `--field-edge`.
Sizes: `sm`, `default`, `lg`

The menu panel uses the `rounded-menu` radius (13px = 8px item radius + 4px padding + 1px border), so item highlights sit concentric in the panel corners.
