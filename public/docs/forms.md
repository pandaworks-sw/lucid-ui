# Form Components

Input controls and form elements.

## SearchInput

A search input with icon, optional clear button, and built-in debounce for filtering lists.

```tsx
import { SearchInput } from "@/components/ui/search-input"

<SearchInput
  value={query}
  onChange={setQuery}
  onSearch={handleDebouncedSearch}
  onClear={() => setQuery("")}
  placeholder="Search employees..."
  debounce={300}
/>
```

Props:
- `debounce?: number` -- Debounce delay in ms (default: 300)
- `onSearch?: (value: string) => void` -- Fires with the debounced value
- `onChange?: (value: string) => void` -- Fires immediately on every keystroke
- `onClear?: () => void` -- Shows a clear (X) button when provided and value is non-empty
- `value?: string` -- Controlled value
- `placeholder?: string` -- Placeholder text (default: "Search...")

Dependencies: input

## Input

Standard HTML input with consistent styling.

```tsx
import { Input } from "@/components/ui/input"

<Input type="email" placeholder="name@example.com" />
```

The border uses the `--field-edge` token (`border-field-edge`): `#79858f` light / `#75818b` dark, ≥3:1 (WCAG 1.4.11) on `--card`, `--background` and `--input-bg` in both themes. Use `border-field-edge` on any custom text field so it matches.

## PasswordInput

A password field that wraps `Input` with a built-in show/hide toggle button. Forwards refs to the underlying input and accepts every standard input prop (`value`, `onChange`, `placeholder`, `autoComplete`, `disabled`, `name`, `required`, `aria-*`, etc.).

```tsx
import { PasswordInput } from "@/components/ui/password-input"

<PasswordInput placeholder="Password" autoComplete="current-password" />
```

Behavior:

- **Visibility toggle**: an Eye / EyeOff icon button sits inside the field (right side). Clicking flips `type` between `password` and `text`. The button has `aria-pressed` and a stateful `aria-label` ("Show password" / "Hide password").
- **Disabled lockstep**: `disabled` on the component disables both the input and the toggle button.
- **Initial state**: pass `defaultVisible` to start in revealed mode (useful for one-time codes or temporary passwords).
- **Customizable label**: pass `toggleLabel={{ show, hide }}` for localized strings.
- The field already has `pr-9` to make room for the toggle button — pass extra `className` for additional padding if needed.

Props:

- All standard `<input>` props except `type` (it's controlled internally).
- `defaultVisible?: boolean` — initial visibility. Default `false`.
- `toggleLabel?: { show: string; hide: string }` — override the toggle button's `aria-label` per state.
- `className?: string` — applied to the underlying `Input`.

Dependencies: input, lucide-react

## NumberInput

A controlled numeric input with constraint handling, step-aware decimal precision, optional suffix, and inline validation messaging. Wraps `Input` and `Label`.

```tsx
import { useState } from "react"
import { NumberInput } from "@/components/ui/number-input"

const [score, setScore] = useState<number | "">(0)

<NumberInput
  id="score"
  label="Score"
  value={score}
  onChange={setScore}
  minimum={0}
  maximum={100}
  step={5}
  suffix="%"
  helperText="0–100, increments of 5."
/>
```

Behavior:

- **Empty state**: pass `""` (not `undefined`) for the empty value; the `onChange` callback fires with `""` when the field is cleared.
- **Step + decimals**: the precision shown after blur is derived from `step` (e.g. `step={0.05}` → 2 decimal places). Values are formatted with `toFixed(decimalPlaces)`.
- **Constraint messaging**: when blur (or programmatic input) clamps the value to `minimum` / `maximum`, a transient info message appears below the field for ~3 seconds. Pass an `error` string to suppress validation messaging in favor of the persistent error.
- **Keyboard stepping**: ↑ / ↓ adjust by `step` and clamp to bounds. Wheel scrolling on a focused input is intentionally blocked.
- **Suffix**: rendered as a non-interactive label inside the field (e.g. `%`, `h`, `x`); the input gets `pr-12` to make room.

Props:

- `value: number | ""` — controlled value; `""` represents an empty field.
- `onChange: (value: number | "") => void` — fires while typing (when the parsed number passes constraints) and on blur with the formatted value.
- `id?: string`, `label?: string`, `placeholder?: string`, `helperText?: string`, `error?: string`
- `required?: boolean` — adds a destructive `*` after the label.
- `disabled?: boolean`
- `minimum?: number`, `maximum?: number` — inclusive bounds. When omitted, that side is unbounded.
- `step?: number` — defaults to `1`. Drives both arrow-key increment and decimal precision.
- `suffix?: string` — short trailing label rendered inside the field.
- `onBlur?: () => void` — fires after the internal blur formatting completes.
- `className?: string` — applied to the outer wrapper.

Dependencies: input, label

## Label

Accessible label for form controls.

```tsx
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />
```

## Textarea

Multi-line text input.

```tsx
import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Enter description..." />
```

The border uses the `--field-edge` token (`border-field-edge`): `#79858f` light / `#75818b` dark, ≥3:1 (WCAG 1.4.11) on `--card`, `--background` and `--input-bg` in both themes. Use `border-field-edge` on any custom text field so it matches.

## Checkbox

Checkbox with checked, unchecked, and indeterminate states.

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>
```

The unchecked box border uses the `--control-edge` token (stone-500 light / stone-400 dark), which clears the 3:1 non-text minimum (WCAG 1.4.11) on `--card`, `--background` and `--input-bg` in both themes. Text-field borders use the separate `--field-edge` token.

## RadioGroup

Mutually exclusive radio options.

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

<RadioGroup defaultValue="option-1">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="option-1" id="r1" />
    <Label htmlFor="r1">Option 1</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="option-2" id="r2" />
    <Label htmlFor="r2">Option 2</Label>
  </div>
</RadioGroup>
```

The unchecked radio ring uses the `--control-edge` token (stone-500 light / stone-400 dark), which clears the 3:1 non-text minimum (WCAG 1.4.11) on `--card`, `--background` and `--input-bg` in both themes. Text-field borders use the separate `--field-edge` token.

## Switch

Toggle switch for boolean on/off states.

```tsx
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Switch id="notifications" />
  <Label htmlFor="notifications">Enable notifications</Label>
</div>
```

The unchecked track carries a 1px border in the `--control-edge` token (stone-500 light / stone-400 dark), which clears the 3:1 non-text minimum (WCAG 1.4.11) on `--card`, `--background` and `--input-bg` in both themes. Text-field borders use the separate `--field-edge` token.

## Select

Dropdown select built on Radix UI. Use for short, static option lists.

```tsx
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select"

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select department..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="engineering">Engineering</SelectItem>
    <SelectItem value="hr">Human Resources</SelectItem>
    <SelectItem value="finance">Finance</SelectItem>
  </SelectContent>
</Select>
```

`SelectContent` uses the `rounded-menu` radius (13px = 8px item radius + 4px `p-1` padding + 1px border), so the highlighted item is concentric with the panel corner. Its height is capped at the space Radix reports (`max-h-(--radix-select-content-available-height)`), and it animates from the Radix transform origin.

The trigger border uses `--field-edge` like the other text fields (≥3:1 on card, page and input fill in both themes).

## DatePicker

Single date picker with calendar popover.

```tsx
import { DatePicker } from "@/components/ui/date-picker"

<DatePicker
  selected={date}
  onChange={setDate}
  placeholder="Select date..."
/>
```

Props:
- `selected?: Date | null`
- `onChange?: (date: Date | null) => void`
- `placeholder?: string`
- `disabled?: boolean`

## DateRangePicker

Dual date picker with quick-select presets for date ranges.

```tsx
import { DateRangePicker } from "@/components/ui/date-range-picker"

<DateRangePicker
  startDate={start}
  endDate={end}
  onChange={([start, end]) => { setStart(start); setEnd(end); }}
  placeholder={{ start: "Start date", end: "End date" }}
/>
```

Props:
- `startDate: Date | undefined`
- `endDate: Date | undefined`
- `onChange: (dates: [Date | null, Date | null]) => void`
- `placeholder?: { start?: string; end?: string }`
- `minDate?: Date`, `maxDate?: Date`

## Slider

Range slider with single/dual thumb support.

```tsx
import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[50]} max={100} step={1} />
```

## SelectableCard

Composable card for single (radio) or multi (checkbox) selection.

```tsx
import {
  SelectableCardGroup, SelectableCard,
  SelectableCardTitle, SelectableCardDescription,
} from "@/components/ui/selectable-card"

// Single select (radio)
<SelectableCardGroup type="single" value={plan} onValueChange={setPlan}>
  <SelectableCard value="basic">
    <SelectableCardTitle>Basic</SelectableCardTitle>
    <SelectableCardDescription>For individuals</SelectableCardDescription>
  </SelectableCard>
  <SelectableCard value="pro">
    <SelectableCardTitle>Pro</SelectableCardTitle>
    <SelectableCardDescription>For teams</SelectableCardDescription>
  </SelectableCard>
</SelectableCardGroup>
```

Sizes: `sm`, `default`, `lg`

Sizing:

| Scenario | Size |
|----------|------|
| Settings page choice (e.g. notification preference, role selection inside a Card) | `sm` |
| Standard onboarding step, plan picker, feature-toggle group | `default` |
| Marketing-style plan/tier picker, hero pricing page | `lg` |

All cards in the same `SelectableCardGroup` must share one size.

The unselected radio / checkbox indicator uses the `--control-edge` token (≥ 3:1 against the card in both themes).
