import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Textarea({
  className,
  ...props
}: Readonly<TextareaHTMLAttributes<HTMLTextAreaElement>>) {
  return (
    <textarea
      className={cn(
        'w-full rounded-xl border border-white/10 bg-[#08090a] p-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
