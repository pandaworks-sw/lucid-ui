import { Button } from '@/components/ui/button';
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DemoSection } from '@/showcase/component-page';

function MaskSwatch({ label, pattern, mask }: { label: string; pattern: string; mask: string }) {
  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="relative h-40 overflow-hidden rounded-lg border bg-background">
        <div aria-hidden className={`pointer-events-none absolute inset-0 ${pattern} ${mask}`} />
      </div>
    </div>
  );
}

function PatternSwatch({ label, className }: { label: string; className: string }) {
  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className={`h-40 rounded-lg border bg-background ${className}`} />
    </div>
  );
}

function AuroraSwatch({ label, className }: { label: string; className: string }) {
  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className={`flex h-32 items-center justify-center rounded-lg border bg-background ${className}`}>
        <span className="text-sm font-medium text-muted-foreground/60">{label.replace('bg-pattern-aurora-', '')}</span>
      </div>
    </div>
  );
}

export default function PatternBackgroundDemo() {
  return (
    <>
      <DemoSection title="Structural Patterns">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <PatternSwatch label="bg-pattern-dots" className="bg-pattern-dots" />
          <PatternSwatch label="bg-pattern-grid" className="bg-pattern-grid" />
          <PatternSwatch label="bg-pattern-cross" className="bg-pattern-cross" />
        </div>
      </DemoSection>

      <DemoSection
        title="Stripes"
        code={`<div className="bg-pattern-stripes" />
<div className="bg-pattern-danger" />  {/* destructive token at low alpha */}`}
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <PatternSwatch label="bg-pattern-stripes" className="bg-pattern-stripes" />
          <PatternSwatch label="bg-pattern-danger" className="bg-pattern-danger" />
        </div>
      </DemoSection>

      <DemoSection
        title="Masks"
        code={`{/* A mask hides everything the element paints, children included,
   so put pattern + mask on an aria-hidden layer behind the content. */}
<div className="relative">
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-grid bg-pattern-fade-edges" />
  <div className="relative">…content…</div>
</div>

bg-pattern-fade-edges   // fades out on all four sides
bg-pattern-fade-bottom  // solid at the top, gone at the bottom
bg-pattern-fade-right   // strongest on the left, gone before the right edge
bg-pattern-spotlight    // radial; move it with [--pattern-spotlight-at:top]`}
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <MaskSwatch label="bg-pattern-fade-edges" pattern="bg-pattern-grid" mask="bg-pattern-fade-edges" />
          <MaskSwatch label="bg-pattern-fade-bottom" pattern="bg-pattern-dots" mask="bg-pattern-fade-bottom" />
          <MaskSwatch label="bg-pattern-fade-right" pattern="bg-pattern-stripes" mask="bg-pattern-fade-right" />
          <MaskSwatch label="bg-pattern-spotlight" pattern="bg-pattern-cross" mask="bg-pattern-spotlight" />
        </div>
      </DemoSection>

      <DemoSection
        title="Hero grid faded at the edges"
        code={`<section className="relative overflow-hidden rounded-lg border bg-background">
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-grid bg-pattern-fade-edges" />
  <div className="relative …">
    <h2 className="text-display-md">Everything your people need</h2>
    <p className="text-muted-foreground">…</p>
  </div>
</section>`}
      >
        <section className="relative overflow-hidden rounded-lg border bg-background">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-grid bg-pattern-fade-edges" />
          <div className="relative flex flex-col items-center gap-3 px-6 py-16 text-center">
            <h2 className="text-display-md">Everything your people need</h2>
            <p className="max-w-md text-sm text-muted-foreground">
              The grid fades out toward every edge, so the section melts into the page instead of ending on a hard line.
              Text keeps its normal contrast: the lines are 6% alpha.
            </p>
            <Button>Get started</Button>
          </div>
        </section>
      </DemoSection>

      <DemoSection
        title="Danger zone"
        code={`<Card className="relative overflow-hidden">
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-danger bg-pattern-fade-right" />
  <CardHeader className="relative">
    <CardTitle>Danger zone</CardTitle>
    <CardDescription>…</CardDescription>
    <CardAction><Button action="delete">Delete workspace</Button></CardAction>
  </CardHeader>
</Card>`}
      >
        <Card className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-pattern-danger bg-pattern-fade-right" />
          <CardHeader className="relative">
            <CardTitle>Danger zone</CardTitle>
            <CardDescription>
              Deleting the workspace removes every employee record, document and audit log. This cannot be undone.
            </CardDescription>
            <CardAction>
              <Button action="delete">Delete workspace</Button>
            </CardAction>
          </CardHeader>
        </Card>
      </DemoSection>

      <DemoSection title="Noise Texture">
        <PatternSwatch label="bg-pattern-noise" className="bg-pattern-noise" />
      </DemoSection>

      <DemoSection title="Aurora (Neutral)">
        <PatternSwatch label="bg-pattern-aurora" className="bg-pattern-aurora" />
      </DemoSection>

      <DemoSection title="Aurora Color Variants">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <AuroraSwatch label="bg-pattern-aurora-blue" className="bg-pattern-aurora-blue" />
          <AuroraSwatch label="bg-pattern-aurora-purple" className="bg-pattern-aurora-purple" />
          <AuroraSwatch label="bg-pattern-aurora-peach" className="bg-pattern-aurora-peach" />
          <AuroraSwatch label="bg-pattern-aurora-indigo" className="bg-pattern-aurora-indigo" />
          <AuroraSwatch label="bg-pattern-aurora-green" className="bg-pattern-aurora-green" />
          <AuroraSwatch label="bg-pattern-aurora-amber" className="bg-pattern-aurora-amber" />
          <AuroraSwatch label="bg-pattern-aurora-rose" className="bg-pattern-aurora-rose" />
          <AuroraSwatch label="bg-pattern-aurora-teal" className="bg-pattern-aurora-teal" />
        </div>
      </DemoSection>

      <DemoSection title="Composition Examples">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground">Dots + content</span>
            <div className="flex h-40 items-center justify-center rounded-lg border bg-pattern-dots bg-background">
              <div className="rounded-lg border bg-card px-6 py-4 shadow-sm">
                <p className="text-sm font-medium">Card on dots</p>
                <p className="text-xs text-muted-foreground">Content sits cleanly on top</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground">Grid + color wash</span>
            <div className="flex h-40 items-center justify-center rounded-lg border bg-pattern-grid bg-primary/3">
              <div className="rounded-lg border bg-card px-6 py-4 shadow-sm">
                <p className="text-sm font-medium">Tinted grid</p>
                <p className="text-xs text-muted-foreground">Combine with bg-primary/3</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground">Aurora + hero section</span>
            <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border bg-pattern-aurora-blue bg-background">
              <h3 className="text-lg font-semibold">Welcome back</h3>
              <p className="text-sm text-muted-foreground">Your dashboard awaits</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground">Noise + card surface</span>
            <div className="relative flex h-40 items-center justify-center rounded-lg border bg-pattern-noise bg-muted">
              <p className="text-sm font-medium">Textured surface</p>
            </div>
          </div>
        </div>
      </DemoSection>
    </>
  );
}
