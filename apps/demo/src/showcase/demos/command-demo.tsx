import { DemoSection } from '@/showcase/component-page';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Modal, ModalContent, ModalHeader, ModalTrigger } from '@/components/ui/modal';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Calculator, Calendar, CreditCard, Settings, User, Search, FileText, Mail } from 'lucide-react';

function PaletteBody({ placeholder = 'Search people or pages...' }: { placeholder?: string }) {
  return (
    <>
      <CommandInput placeholder={placeholder} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="People">
          <CommandItem>
            <User />
            <span>Aisha Rahman</span>
          </CommandItem>
          <CommandItem>
            <User />
            <span>Daniel Tan</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Pages">
          <CommandItem>
            <FileText />
            <span>Performance Reviews</span>
          </CommandItem>
          <CommandItem>
            <Settings />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  );
}

export default function CommandDemo() {
  return (
    <>
      <DemoSection
        title="Command Palette"
        code={`import {
  Command, CommandEmpty, CommandGroup,
  CommandInput, CommandItem, CommandList,
} from "@/components/ui/command"

<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Search</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`}
      >
        <Command className="md:min-w-[450px]">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>
                <Calendar />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <Search />
                <span>Search Employees</span>
              </CommandItem>
              <CommandItem>
                <Calculator />
                <span>Calculator</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Documents">
              <CommandItem>
                <FileText />
                <span>Performance Reviews</span>
              </CommandItem>
              <CommandItem>
                <Mail />
                <span>Inbox</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>
                <User />
                <span>Profile</span>
              </CommandItem>
              <CommandItem>
                <CreditCard />
                <span>Billing</span>
              </CommandItem>
              <CommandItem>
                <Settings />
                <span>Settings</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DemoSection>

      <DemoSection
        title="Inside overlays"
        code={`// The overlay draws the frame, so Command drops its own border and shadow
// inside Popover, Modal, Dialog, AlertDialog and Sheet. Placed straight in the
// content (no padding), the overlay clips it to its own corners.
<Modal>
  <ModalTrigger asChild><Button variant="outline">Search in Modal</Button></ModalTrigger>
  <ModalContent size="sm">
    <ModalHeader title="Jump to" />
    <Command>...</Command>
  </ModalContent>
</Modal>

<DialogContent className="p-0" showCloseButton={false}>
  <DialogTitle className="sr-only">Command palette</DialogTitle>
  <Command>...</Command>
</DialogContent>

<PopoverContent className="w-72 p-0">
  <Command>...</Command>
</PopoverContent>

// A standalone Command (no overlay around it) keeps its own frame.`}
      >
        <div className="flex flex-wrap gap-3" data-testid="command-overlays">
          <Modal>
            <ModalTrigger asChild>
              <Button variant="outline">Search in Modal</Button>
            </ModalTrigger>
            <ModalContent size="sm">
              <ModalHeader title="Jump to" />
              <Command>
                <PaletteBody />
              </Command>
            </ModalContent>
          </Modal>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Search in Dialog</Button>
            </DialogTrigger>
            <DialogContent className="p-0" showCloseButton={false} aria-describedby={undefined}>
              <DialogTitle className="sr-only">Command palette</DialogTitle>
              <Command>
                <PaletteBody />
              </Command>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Search in Sheet</Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle>Jump to</SheetTitle>
              </SheetHeader>
              <Command className="mt-4 h-auto">
                <PaletteBody />
              </Command>
            </SheetContent>
          </Sheet>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Search in Popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-0" align="start">
              <Command>
                <PaletteBody placeholder="Search..." />
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </DemoSection>
    </>
  );
}
