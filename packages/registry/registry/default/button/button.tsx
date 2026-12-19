import { forwardRef, type ButtonHTMLAttributes, type ElementType } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  Archive,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Loader2,
  Pencil,
  Plus,
  Printer,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

type ButtonAction =
  | 'create'
  | 'edit'
  | 'save'
  | 'delete'
  | 'cancel'
  | 'view'
  | 'export'
  | 'import'
  | 'archive'
  | 'duplicate'
  | 'print'
  | 'link';

interface ActionPreset {
  icon: ElementType;
  variant: NonNullable<VariantProps<typeof buttonVariants>['variant']>;
  label: string;
}

// One-colour solid look (progressive enhancement). Where relative colour
// syntax is supported, hover, pressed, the bottom-half shade and the inset
// edges are all derived from the variant's single `--btn-base` token (see the
// `btn-tone` utility in styles.css). Other browsers ignore every
// `relative-color:` class and keep the plain fallback classes beside them.
const SOLID_TONE =
  'btn-tone relative-color:bg-(image:--btn-gradient) relative-color:shadow-(--btn-shadow) relative-color:hover:bg-(--btn-hover) relative-color:hover:shadow-(--btn-shadow) relative-color:active:bg-(--btn-active) relative-color:active:bg-(image:--btn-gradient-pressed) relative-color:active:shadow-(--btn-shadow-pressed) relative-color:disabled:shadow-none';

const buttonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px active:shadow-none active:transition-none disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 [--btn-base:var(--primary)] ${SOLID_TONE}`,
        destructive: `bg-destructive-aa text-destructive-foreground shadow-xs hover:shadow-sm [--btn-base:var(--destructive-aa)] ${SOLID_TONE}`,
        outline: 'border border-border bg-input-bg text-foreground shadow-xs hover:bg-muted hover:shadow-sm',
        secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:shadow-sm',
        ghost:
          'hover:text-brand-text hover:scale-105 active:scale-95 active:translate-y-0 active:transition-transform active:duration-100',
        link: 'text-primary underline-offset-4 hover:underline active:translate-y-0 shadow-none',
      },
      size: {
        default: 'h-9 px-4',
        sm: 'h-7 rounded-md px-3 text-xs',
        lg: 'h-11 rounded-md px-6',
        icon: 'h-9 w-9',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const ACTION_PRESETS: Record<ButtonAction, ActionPreset> = {
  create: { icon: Plus, variant: 'default', label: 'Create' },
  edit: { icon: Pencil, variant: 'outline', label: 'Edit' },
  save: { icon: Save, variant: 'default', label: 'Save' },
  delete: { icon: Trash2, variant: 'destructive', label: 'Delete' },
  cancel: { icon: X, variant: 'outline', label: 'Cancel' },
  view: { icon: Eye, variant: 'ghost', label: 'View' },
  export: { icon: Download, variant: 'outline', label: 'Export' },
  import: { icon: Upload, variant: 'outline', label: 'Import' },
  archive: { icon: Archive, variant: 'secondary', label: 'Archive' },
  duplicate: { icon: Copy, variant: 'outline', label: 'Duplicate' },
  print: { icon: Printer, variant: 'outline', label: 'Print' },
  link: { icon: ExternalLink, variant: 'ghost', label: 'Link' },
};

const ICON_SIZES = new Set<ButtonProps['size']>(['icon', 'icon-sm', 'icon-lg']);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  action?: ButtonAction;
  icon?: ElementType;
  tooltip?: string;
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant: variantProp,
      size,
      asChild = false,
      action,
      icon: iconProp,
      tooltip,
      loading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const preset = action ? ACTION_PRESETS[action] : undefined;
    const resolvedVariant = variantProp ?? preset?.variant ?? 'default';
    const ResolvedIcon = loading ? Loader2 : (iconProp ?? preset?.icon ?? null);
    const isIconOnly = ICON_SIZES.has(size);
    const accessibleLabel =
      isIconOnly && !props['aria-labelledby'] ? (props['aria-label'] ?? tooltip ?? preset?.label) : props['aria-label'];

    // Auto-label: if action set, no children, and not icon-only, use preset label
    const resolvedChildren = children ?? (!isIconOnly && preset ? preset.label : undefined);

    // When `asChild`, the consumer's element owns its own internals — Radix Slot
    // requires exactly one React element child, so we must not also inject the
    // auto-icon (that would make the children prop a 2-item array and trip
    // `React.Children.only`). Icons + presets only apply to the native-button path.
    const button = asChild ? (
      <Slot className={cn(buttonVariants({ variant: resolvedVariant, size, className }))} ref={ref} {...props}>
        {resolvedChildren}
      </Slot>
    ) : (
      <button
        className={cn(buttonVariants({ variant: resolvedVariant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
        aria-label={accessibleLabel}
        aria-busy={loading || props['aria-busy']}
      >
        {ResolvedIcon && <ResolvedIcon aria-hidden="true" className={cn(loading && 'motion-safe:animate-spin')} />}
        {resolvedChildren}
      </button>
    );

    // Auto-tooltip for icon-only sizes
    if (isIconOnly && ResolvedIcon) {
      const tooltipText = tooltip ?? preset?.label;
      if (tooltipText) {
        return (
          <Tooltip>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent>{tooltipText}</TooltipContent>
          </Tooltip>
        );
      }
    }

    return button;
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
export type { ButtonAction };
