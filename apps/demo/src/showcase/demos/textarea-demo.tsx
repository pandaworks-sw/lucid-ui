import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { DemoSection } from '@/showcase/component-page';

export default function TextareaDemo() {
  return (
    <div className="space-y-8">
      <DemoSection
        title="Default"
        code={`import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Type your message here." />`}
      >
        <div className="grid w-full max-w-sm gap-1.5">
          <Textarea placeholder="Type your message here." />
        </div>
      </DemoSection>

      <DemoSection title="With Label">
        <div className="grid w-full max-w-sm gap-1.5">
          <Label htmlFor="message">Your message</Label>
          <Textarea id="message" placeholder="Type your message here." />
          <p className="text-sm text-muted-foreground">Your message will be sent to support.</p>
        </div>
      </DemoSection>

      <DemoSection title="Disabled">
        <div className="grid w-full max-w-sm gap-1.5">
          <Textarea disabled placeholder="This textarea is disabled." />
        </div>
      </DemoSection>

      <DemoSection
        title="Edge on every surface"
        code={`// No props needed — the border reads at >= 3:1 on any surface.
<div className="bg-card"><Textarea placeholder="On a card" /></div>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          The border uses the <code className="text-xs">--field-edge</code> token (#79858f light / #75818b dark), which
          clears the 3:1 non-text contrast minimum on cards, the page background and input surfaces in both themes.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['bg-card', 'Card'],
            ['bg-background', 'Page'],
            ['bg-input-bg', 'Input surface'],
          ].map(([surface, label]) => (
            <div key={surface} className={`rounded-lg border p-4 ${surface}`}>
              <Textarea aria-label={`Notes on ${label}`} placeholder={label} />
            </div>
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
