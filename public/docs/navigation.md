# Navigation Components

Tabs, accordions, pagination, and other navigation patterns.

## Tabs

Variants: `default` (animated sliding pill), `line` (underline-style)

The `default` variant renders a bordered track with a neutral pill (`bg-accent`) that springs to the active tab and follows the pointer on hover, returning to the active tab on leave (spring transition, powered by `framer-motion`). The pill is purely decorative (`aria-hidden`); active state is still driven by Radix `data-state`. The `line` variant keeps its underline indicator and has no pill. Both work in `horizontal` and `vertical` orientation. No new props — the pill is automatic.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

<Tabs defaultValue="general">
  <TabsList variant="line">
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
  </TabsList>
  <TabsContent value="general">General settings</TabsContent>
  <TabsContent value="security">Security settings</TabsContent>
</Tabs>
```

> Requires the `framer-motion` peer/runtime dependency (shipped as a dependency of `@pandaworks-sw/lucid-ui`).

## Accordion

```tsx
import {
  Accordion, AccordionContent,
  AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section 1</AccordionTrigger>
    <AccordionContent>Content 1</AccordionContent>
  </AccordionItem>
</Accordion>
```

## Collapsible

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Hidden content</CollapsibleContent>
</Collapsible>
```

## Pagination

```tsx
import {
  Pagination, PaginationContent, PaginationItem,
  PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>
```

## ScrollArea

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-[200px]">
  {/* Long content */}
</ScrollArea>
```

## Toggle

Sizes: `sm` (`h-8`), `default` (`h-9`), `lg` (`h-10`).

```tsx
import { Toggle } from "@/components/ui/toggle"
import { Bold } from "lucide-react"

<Toggle aria-label="Toggle bold">
  <Bold className="h-4 w-4" />
</Toggle>
```

Sizing — pair with the surrounding control density:

| Scenario | Size |
|----------|------|
| Inline rich-text or formatting toolbar in a `PageHeader` or modal | `default` |
| Toolbar inside a table row, filter bar, or dense card header | `sm` |
| Toolbar inside a marketing surface or full-screen editor hero | `lg` |

Toggles in a row should all share one size — never mix.

States: the on state is a solid `primary` fill with `primary-foreground` text — 16.03:1 card / 13.33:1 page light, 10.51:1 card / 15.13:1 page dark — so on and off are clearly different (WCAG 1.4.11). `variant="outline"` draws a `--field-edge` border (≥3:1 on card and page) that turns `primary` when on. The default variant has no border.

## ToggleGroup

Same `sm` / `default` / `lg` axis as `Toggle`. Match the size to the host context using the same rules. Items share Toggle's on state and outline edge.

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Bold, Italic, Underline } from "lucide-react"

<ToggleGroup type="multiple">
  <ToggleGroupItem value="bold"><Bold /></ToggleGroupItem>
  <ToggleGroupItem value="italic"><Italic /></ToggleGroupItem>
  <ToggleGroupItem value="underline"><Underline /></ToggleGroupItem>
</ToggleGroup>
```

Item width: each item is at least as wide as its own label (`min-w-fit`), so text never overflows or touches the edge of the on fill at any size. In a `w-fit` group (the default) items are content-width; give the group `className="w-full"` and the spare width is shared equally between items. Text-only items get button-like side padding (`sm` 10px, `default` 12px, `lg` 16px); icon-only and icon + text items keep Toggle's padding. Only the first and last items are rounded.

```tsx
<ToggleGroup type="single" variant="outline" defaultValue="medium" aria-label="Priority">
  <ToggleGroupItem value="low">Low</ToggleGroupItem>
  <ToggleGroupItem value="medium">Medium</ToggleGroupItem>
  <ToggleGroupItem value="critical">Critical</ToggleGroupItem>
</ToggleGroup>
```
