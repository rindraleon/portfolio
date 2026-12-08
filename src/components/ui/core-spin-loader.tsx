import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const DEFAULT_STATES = [
  'Chargement...',
  'Récupération des données...',
  'Synchronisation...',
  'Préparation...',
  'Optimisation...',
];

export interface CoreSpinLoaderProps {
  label?: string;
  states?: string[];
  className?: string;
}

export function CoreSpinLoader({
  label,
  states = DEFAULT_STATES,
  className,
}: Readonly<CoreSpinLoaderProps>) {
  const [loadingText, setLoadingText] = useState(label || 'Initialisation...');

  useEffect(() => {
    const cycle = label ? [label, ...states.filter((s) => s !== label)] : states;
    setLoadingText(cycle[0] ?? 'Chargement...');
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % cycle.length;
      setLoadingText(cycle[i]);
    }, 1000);

    return () => clearInterval(interval);
  }, [label, states]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex min-h-[240px] flex-col items-center justify-center gap-8', className)}
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* Base Glow */}
        <div
          className="
            absolute inset-0 animate-pulse rounded-full blur-xl
            bg-emerald-400/15
            dark:bg-emerald-500/15
          "
        />

        {/* Outer Dashed Ring */}
        <div
          className="
            absolute inset-0 rounded-full border border-dashed
            border-emerald-500/40
            dark:border-emerald-400/25
            animate-[spin_10s_linear_infinite]
          "
        />

        {/* Main Arc */}
        <div
          className="
            absolute inset-1 rounded-full border-2 border-transparent
            border-t-emerald-500
            dark:border-t-emerald-400
            shadow-[0_0_6px_rgba(16,185,129,0.5)]
            dark:shadow-[0_0_10px_rgba(74,222,128,0.45)]
            animate-[spin_2s_linear_infinite]
          "
        />

        {/* Reverse Arc */}
        <div
          className="
            absolute inset-3 rounded-full border-2 border-transparent
            border-b-green-600
            dark:border-b-green-400
            shadow-[0_0_6px_rgba(22,163,74,0.4)]
            dark:shadow-[0_0_10px_rgba(34,197,94,0.4)]
            animate-[spin_3s_linear_infinite_reverse]
          "
        />

        {/* Inner Fast Ring */}
        <div
          className="
            absolute inset-5 rounded-full border border-transparent
            border-l-green-700/60
            dark:border-l-white/50
            animate-[spin_1s_ease-in-out_infinite]
          "
        />

        {/* Orbital Dot */}
        <div className="absolute inset-0 animate-[spin_4s_linear_infinite]">
          <div
            className="
              absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full
              bg-emerald-600
              dark:bg-emerald-400
              shadow-[0_0_4px_rgba(16,185,129,0.9)]
              dark:shadow-[0_0_8px_rgba(74,222,128,0.85)]
            "
          />
        </div>

        {/* Center Core */}
        <div
          className="
            absolute h-2 w-2 animate-pulse rounded-full
            bg-emerald-700
            dark:bg-white
            shadow-[0_0_6px_rgba(16,185,129,0.6)]
            dark:shadow-[0_0_10px_rgba(255,255,255,0.8)]
          "
        />
      </div>

      {/* Animated Status Text */}
      <div className="flex h-8 flex-col items-center justify-center gap-1">
        <span
          key={loadingText}
          className="
            font-mono text-[10px] font-medium tracking-[0.3em] uppercase
            text-emerald-700
            dark:text-emerald-200/80
            animate-[loader-fade-up_0.45s_ease-out]
          "
        >
          {loadingText}
        </span>
      </div>
    </div>
  );
}
