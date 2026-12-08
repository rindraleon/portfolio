import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Input({ className, ...props }: Readonly<InputHTMLAttributes<HTMLInputElement>>) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-xl border border-white/10 bg-[#08090a] px-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
