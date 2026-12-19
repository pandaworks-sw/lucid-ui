import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { DemoSection } from '@/showcase/component-page';

export default function ToggleGroupDemo() {
  return (
    <div className="space-y-8">
      <DemoSection
        title="Single"
        code={`import { AlignLeft, AlignCenter, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup type="single" defaultValue="center">
  <ToggleGroupItem value="left" aria-label="Align left">
    <AlignLeft />
  </ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center">
    <AlignCenter />
  </ToggleGroupItem>
  <ToggleGroupItem value="right" aria-label="Align right">
    <AlignRight />
  </ToggleGroupItem>
</ToggleGroup>`}
      >
        <ToggleGroup type="single" defaultValue="center">
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>

      <DemoSection title="Multiple">
        <ToggleGroup type="multiple">
          <ToggleGroupItem value="bold" aria-label="Toggle bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>

      <DemoSection title="Outline Variant">
        <ToggleGroup type="single" variant="outline" defaultValue="center">
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>

      <DemoSection title="Sizes">
        <div className="space-y-4">
          <ToggleGroup type="single" size="sm" defaultValue="center">
            <ToggleGroupItem value="left" aria-label="Align left">
              <AlignLeft />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
              <AlignCenter />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
              <AlignRight />
            </ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="single" size="lg" defaultValue="center">
            <ToggleGroupItem value="left" aria-label="Align left">
              <AlignLeft />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
              <AlignCenter />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
              <AlignRight />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </DemoSection>

      <DemoSection
        title="On state on every surface"
        code={`// Items share Toggle's solid primary on state and --field-edge outline.
<ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
  ...
</ToggleGroup>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          Pressed items use a solid primary fill; outline items keep a 3:1 border on cards and on the page.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['bg-card', 'Card'],
            ['bg-background', 'Page'],
          ].map(([surface, label]) => (
            <div key={surface} className={`rounded-lg border p-4 ${surface}`}>
              <ToggleGroup type="multiple" variant="outline" defaultValue={['bold']}>
                <ToggleGroupItem value="bold" aria-label={`Bold on ${label}`}>
                  <Bold />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic" aria-label={`Italic on ${label}`}>
                  <Italic />
                </ToggleGroupItem>
                <ToggleGroupItem value="underline" aria-label={`Underline on ${label}`}>
                  <Underline />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
