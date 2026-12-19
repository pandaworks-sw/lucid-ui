import { Bold, Italic, Underline } from 'lucide-react';
import { Toggle } from '@/components/ui/toggle';
import { DemoSection } from '@/showcase/component-page';

export default function ToggleDemo() {
  return (
    <div className="space-y-8">
      <DemoSection
        title="Default"
        code={`import { Bold, Italic } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

<Toggle aria-label="Toggle bold">
  <Bold />
</Toggle>

<Toggle variant="outline" aria-label="Toggle italic">
  <Italic />
  Italic
</Toggle>`}
      >
        <div className="flex gap-2">
          <Toggle aria-label="Toggle bold">
            <Bold />
          </Toggle>
          <Toggle aria-label="Toggle italic">
            <Italic />
          </Toggle>
          <Toggle aria-label="Toggle underline">
            <Underline />
          </Toggle>
        </div>
      </DemoSection>

      <DemoSection title="Outline">
        <div className="flex gap-2">
          <Toggle variant="outline" aria-label="Toggle bold">
            <Bold />
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle italic">
            <Italic />
          </Toggle>
        </div>
      </DemoSection>

      <DemoSection title="With Text">
        <div className="flex gap-2">
          <Toggle aria-label="Toggle bold">
            <Bold />
            Bold
          </Toggle>
          <Toggle aria-label="Toggle italic">
            <Italic />
            Italic
          </Toggle>
        </div>
      </DemoSection>

      <DemoSection title="Sizes">
        <div className="flex items-center gap-2">
          <Toggle size="sm" aria-label="Toggle small">
            <Bold />
          </Toggle>
          <Toggle size="default" aria-label="Toggle default">
            <Bold />
          </Toggle>
          <Toggle size="lg" aria-label="Toggle large">
            <Bold />
          </Toggle>
        </div>
      </DemoSection>

      <DemoSection title="Disabled">
        <Toggle disabled aria-label="Toggle disabled">
          <Bold />
        </Toggle>
      </DemoSection>

      <DemoSection
        title="On and off states"
        code={`// The on state is a solid primary fill; outline adds a --field-edge border.
<Toggle defaultPressed aria-label="Bold">
  <Bold />
</Toggle>
<Toggle variant="outline" aria-label="Italic">
  <Italic />
</Toggle>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          On is a solid primary fill, so it differs from off by far more than 3:1 on cards and on the page in both
          themes. The outline variant draws a <code className="text-xs">--field-edge</code> border that turns primary
          when on.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['bg-card', 'Card'],
            ['bg-background', 'Page'],
          ].map(([surface, label]) => (
            <div key={surface} className={`flex flex-wrap items-center gap-2 rounded-lg border p-4 ${surface}`}>
              <Toggle defaultPressed aria-label={`Bold on ${label}`}>
                <Bold />
              </Toggle>
              <Toggle aria-label={`Italic on ${label}`}>
                <Italic />
              </Toggle>
              <Toggle variant="outline" defaultPressed aria-label={`Underline on ${label}`}>
                <Underline />
              </Toggle>
              <Toggle variant="outline" aria-label={`Outline italic on ${label}`}>
                <Italic />
              </Toggle>
            </div>
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
