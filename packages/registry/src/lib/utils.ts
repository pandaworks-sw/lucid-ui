import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge the custom `--radius-menu` token so `rounded-menu`
// replaces a component's base `rounded-md` instead of both classes surviving.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['menu'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
