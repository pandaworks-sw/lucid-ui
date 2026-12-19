import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { DemoSection } from '@/showcase/component-page';

export default function PopoverDemo() {
  return (
    <div className="space-y-8">
      <DemoSection
        title="Basic Popover"
        code={`import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open Popover</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="grid gap-4">
      <h4 className="font-medium leading-none">Title</h4>
      <p className="text-sm text-muted-foreground">
        Popover content goes here.
      </p>
    </div>
  </PopoverContent>
</Popover>`}
      >
        <div className="flex justify-center">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Open Popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Dimensions</h4>
                  <p className="text-sm text-muted-foreground">Set the dimensions for the layer.</p>
                </div>
                <div className="grid gap-3">
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="width">Width</Label>
                    <Input id="width" defaultValue="100%" className="col-span-2" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="maxWidth">Max. width</Label>
                    <Input id="maxWidth" defaultValue="300px" className="col-span-2" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="height">Height</Label>
                    <Input id="height" defaultValue="25px" className="col-span-2" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="maxHeight">Max. height</Label>
                    <Input id="maxHeight" defaultValue="none" className="col-span-2" />
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </DemoSection>

      <DemoSection
        title="Menu content (Command inside)"
        code={`// A PopoverContent that hosts a Command switches to rounded-menu automatically,
// and the Command drops its own border/shadow so there is a single edge.
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Assign to</Button>
  </PopoverTrigger>
  <PopoverContent className="w-56 p-0" align="start">
    <Command>
      <CommandInput placeholder="Search people..." />
      <CommandList>
        <CommandEmpty>No one found.</CommandEmpty>
        <CommandGroup>
          <CommandItem>Sara Lee</CommandItem>
          <CommandItem>Tomas Roy</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          When a popover holds a <code className="text-xs">Command</code> list it becomes a menu surface: the panel
          switches to <code className="text-xs">rounded-menu</code> (13px) so item highlights sit concentric in the
          corner, and the inner Command drops its own border so there is one edge. Popovers with regular content keep
          their default corners and padding.
        </p>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Assign to</Button>
          </PopoverTrigger>
          <PopoverContent className="w-56 p-0" align="start">
            <Command>
              <CommandInput placeholder="Search people..." />
              <CommandList>
                <CommandEmpty>No one found.</CommandEmpty>
                <CommandGroup>
                  <CommandItem>Sara Lee</CommandItem>
                  <CommandItem>Tomas Roy</CommandItem>
                  <CommandItem>Aiko Tan</CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </DemoSection>
    </div>
  );
}
