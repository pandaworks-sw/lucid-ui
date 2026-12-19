import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { DemoSection } from '@/showcase/component-page';

export default function CheckboxDemo() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-8">
      <DemoSection
        title="Default"
        code={`import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-3">
  <Checkbox id="terms" checked={checked} onCheckedChange={setChecked} />
  <Label htmlFor="terms">Accept terms and conditions</Label>
</div>`}
      >
        <div className="flex items-center gap-3">
          <Checkbox id="default" checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
          <Label htmlFor="default">Accept terms and conditions</Label>
        </div>
      </DemoSection>

      <DemoSection title="With Label">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Checkbox id="email" defaultChecked />
            <Label htmlFor="email">Email notifications</Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="sms" />
            <Label htmlFor="sms">SMS notifications</Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="push" />
            <Label htmlFor="push">Push notifications</Label>
          </div>
        </div>
      </DemoSection>

      <DemoSection title="Indeterminate">
        <div className="flex items-center gap-3">
          <Checkbox id="indeterminate" checked="indeterminate" />
          <Label htmlFor="indeterminate">Select all (some selected)</Label>
        </div>
      </DemoSection>

      <DemoSection title="Disabled">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Checkbox id="disabled" disabled />
            <Label htmlFor="disabled" className="opacity-50">
              Unchecked disabled
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="disabled-checked" disabled defaultChecked />
            <Label htmlFor="disabled-checked" className="opacity-50">
              Checked disabled
            </Label>
          </div>
        </div>
      </DemoSection>

      <DemoSection
        title="Unchecked edge on every surface"
        code={`// No props needed — the unchecked border reads at >= 3:1 on any surface.
<div className="bg-card"><Checkbox id="c1" /></div>
<div className="bg-background"><Checkbox id="c2" /></div>
<div className="bg-input-bg"><Checkbox id="c3" /></div>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          Unchecked edges use the <code className="text-xs">--control-edge</code> token (stone-500 light / stone-400
          dark), which clears the 3:1 non-text contrast minimum on cards, the page background and input surfaces in both
          themes.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['bg-card', 'Card'],
            ['bg-background', 'Page'],
            ['bg-input-bg', 'Input surface'],
          ].map(([surface, label]) => (
            <div key={surface} className={`flex items-center gap-3 rounded-lg border p-4 ${surface}`}>
              <Checkbox id={`edge-${surface}`} />
              <Label htmlFor={`edge-${surface}`}>{label}</Label>
            </div>
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
