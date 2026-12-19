import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DemoSection } from '@/showcase/component-page';

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="space-y-8">
      <DemoSection
        title="Default"
        code={`import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Switch id="airplane" checked={enabled} onCheckedChange={setEnabled} />
  <Label htmlFor="airplane">Airplane Mode</Label>
</div>`}
      >
        <div className="flex items-center gap-2">
          <Switch id="airplane" checked={enabled} onCheckedChange={setEnabled} />
          <Label htmlFor="airplane">Airplane Mode</Label>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Status: {enabled ? 'On' : 'Off'}</p>
      </DemoSection>

      <DemoSection title="With Labels">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Switch id="wifi" defaultChecked />
            <Label htmlFor="wifi">Wi-Fi</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="bluetooth" />
            <Label htmlFor="bluetooth">Bluetooth</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="notifications" defaultChecked />
            <Label htmlFor="notifications">Notifications</Label>
          </div>
        </div>
      </DemoSection>

      <DemoSection title="Disabled">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Switch id="disabled-off" disabled />
            <Label htmlFor="disabled-off" className="opacity-50">
              Disabled (off)
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="disabled-on" disabled defaultChecked />
            <Label htmlFor="disabled-on" className="opacity-50">
              Disabled (on)
            </Label>
          </div>
        </div>
      </DemoSection>

      <DemoSection
        title="Unchecked track edge on every surface"
        code={`// No props needed — the off-state track border reads at >= 3:1 on any surface.
<div className="bg-card"><Switch id="s1" /></div>
<div className="bg-background"><Switch id="s2" /></div>
<div className="bg-input-bg"><Switch id="s3" /></div>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          The unchecked track carries a 1px <code className="text-xs">--control-edge</code> border so the off state is
          visible at &gt;= 3:1 on cards, the page background and input surfaces. The checked state is unchanged.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['bg-card', 'Card'],
            ['bg-background', 'Page'],
            ['bg-input-bg', 'Input surface'],
          ].map(([surface, label]) => (
            <div key={surface} className={`flex items-center gap-3 rounded-lg border p-4 ${surface}`}>
              <Switch id={`edge-${surface}`} />
              <Label htmlFor={`edge-${surface}`}>{label}</Label>
            </div>
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
