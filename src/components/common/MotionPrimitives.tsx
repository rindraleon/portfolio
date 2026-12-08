import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export function Reveal({
  children,
  delay = 0,
  className,
}: Readonly<{
  children: ReactNode;
  delay?: number;
  className?: string;
}>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  subtitle,
  action,
}: Readonly<{
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  action?: ReactNode;
}>) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-emerald-400" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-emerald-400 uppercase">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title} {accent && <span className="italic text-gradient-emerald">{accent}</span>}
        </h2>
        {subtitle && (
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
