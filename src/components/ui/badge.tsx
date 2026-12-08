import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md font-mono text-[10px] font-semibold tracking-wider uppercase',
  {
    variants: {
      variant: {
        default: 'border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-zinc-300',
        emerald: 'border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300',
        pill: 'rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300',
        overlay: 'border border-white/15 bg-black/70 px-2.5 py-1 text-[#f4f4f5] backdrop-blur-md',
        featured:
          'border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 text-emerald-300 backdrop-blur-md',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: Readonly<BadgeProps>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
