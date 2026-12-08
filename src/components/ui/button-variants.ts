import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-emerald-500 text-zinc-950 hover:bg-emerald-400 hover:shadow-[0_0_28px_rgba(34,197,94,0.35)]',
        outline:
          'border border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-emerald-400/50 hover:bg-white/10',
        emeraldOutline:
          'border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20',
        secondary:
          'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-emerald-400/40 hover:text-white',
        ghost: 'text-zinc-300 hover:bg-white/5 hover:text-emerald-400',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        default: 'h-10 px-4 text-xs',
        lg: 'h-12 px-6 text-sm',
        icon: 'size-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);
