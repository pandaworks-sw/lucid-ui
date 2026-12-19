import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DemoSection } from '@/showcase/component-page';

export default function SelectDemo() {
  return (
    <div className="space-y-8">
      <DemoSection
        title="Basic Select"
        code={`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select a fruit..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="cherry">Cherry</SelectItem>
  </SelectContent>
</Select>`}
      >
        <div className="max-w-xs">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select a fruit..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="durian">Durian</SelectItem>
              <SelectItem value="elderberry">Elderberry</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </DemoSection>

      <DemoSection title="With Default Value">
        <div className="max-w-xs">
          <Select defaultValue="banana">
            <SelectTrigger>
              <SelectValue placeholder="Select a fruit..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="durian">Durian</SelectItem>
              <SelectItem value="elderberry">Elderberry</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </DemoSection>

      <DemoSection title="Disabled">
        <div className="max-w-xs">
          <Select disabled>
            <SelectTrigger>
              <SelectValue placeholder="Cannot select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </DemoSection>

      <DemoSection
        title="Concentric corners"
        code={`// SelectContent uses rounded-menu (13px = item 8px + p-1 4px + border 1px).
<Select>
  <SelectTrigger className="w-48">
    <SelectValue placeholder="Pick a team" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="design">Design</SelectItem>
    <SelectItem value="engineering">Engineering</SelectItem>
  </SelectContent>
</Select>`}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          The dropdown panel uses <code className="text-xs">rounded-menu</code>, so the highlighted item&apos;s corner
          is concentric with the panel corner. Open it and hover the first or last item to see the matching curves.
        </p>
        <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Pick a team" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="people">People</SelectItem>
          </SelectContent>
        </Select>
      </DemoSection>
    </div>
  );
}
