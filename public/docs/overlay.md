# Overlay Components

Sheets, menus, tooltips, and popovers. For modal dialogs, see [modal.md](modal.md) (form modals) and AlertDialog in [feedback.md](feedback.md) (confirmation prompts).

## Sheet

Slide-out panel overlay.

```tsx
import {
  Sheet, SheetContent, SheetDescription,
  SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger asChild>
    <Button>Open</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Title</SheetTitle>
      <SheetDescription>Description</SheetDescription>
    </SheetHeader>
    {/* Content */}
  </SheetContent>
</Sheet>
```

Sides: `top`, `right`, `bottom`, `left`

## DropdownMenu

```tsx
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

`DropdownMenuContent` and `DropdownMenuSubContent` use the `rounded-menu` radius: item radius (`--radius-sm`, 8px) + `p-1` padding (4px) + border (1px) = 13px, so item highlights sit concentric in the panel corner. Don't override it with `rounded-lg` / `rounded-md` — use `rounded-menu` for any custom `p-1` container of rounded items.

## Tooltip

```tsx
import {
  Tooltip, TooltipContent,
  TooltipProvider, TooltipTrigger,
} from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button size="icon"><Info /></Button>
    </TooltipTrigger>
    <TooltipContent>More information</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## Popover

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open</Button>
  </PopoverTrigger>
  <PopoverContent>Content here</PopoverContent>
</Popover>
```

When a `PopoverContent` contains a `Command` (`[cmdk-root]`), it switches to `rounded-menu` automatically, and the inner `Command` drops its own border and shadow so the panel has a single edge. Popovers with regular content keep `rounded-md` and `p-4`.

## Command (Command Palette)

```tsx
import {
  Command, CommandEmpty, CommandGroup,
  CommandInput, CommandItem, CommandList,
} from "@/components/ui/command"

<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem>Create Employee</CommandItem>
      <CommandItem>Generate Report</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

`Command` ships its own `rounded-menu` corner, border and shadow when standalone — no `rounded-lg border shadow-md` className needed. Inside a `PopoverContent` the border and shadow are dropped (the popover provides them).
