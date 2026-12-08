import type { ReactNode } from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cn } from '@/lib/utils';

export const Tabs = BaseTabs.Root;

export function TabsList({
  children,
  className,
}: Readonly<{
  children: ReactNode;
  className?: string;
}>) {
  return (
    <BaseTabs.List
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0d0f11] p-1',
        className,
      )}
    >
      {children}
    </BaseTabs.List>
  );
}

export function TabsTrigger({
  value,
  children,
  className,
}: Readonly<{
  value: string;
  children: ReactNode;
  className?: string;
}>) {
  return (
    <BaseTabs.Tab
      value={value}
      className={cn(
        'inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-zinc-400 transition-all hover:text-white data-[selected]:bg-emerald-500 data-[selected]:text-zinc-950',
        className,
      )}
    >
      {children}
    </BaseTabs.Tab>
  );
}

export function TabsContent({
  value,
  children,
  className,
}: Readonly<{
  value: string;
  children: ReactNode;
  className?: string;
}>) {
  return (
    <BaseTabs.Panel value={value} className={cn('pt-5 outline-none', className)}>
      {children}
    </BaseTabs.Panel>
  );
}
