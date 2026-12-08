import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useScrollToTop } from '@/hooks/useScrollToTop';

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ScrollProgressAndTop({ threshold = 320 }: Readonly<{ threshold?: number }>) {
  const { isVisible, progress, scrollToTop } = useScrollToTop({ threshold });
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <>
      {/* Barre de progression de lecture fixée en haut de l'écran */}
      <div
        role="progressbar"
        aria-label="Progression de lecture de la page"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] bg-white/[0.04]"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-green-300 shadow-[0_0_12px_rgba(74,222,128,0.65)] transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Bouton flottant Retour en haut avec anneau de progression */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={scrollToTop}
            aria-label="Retour en haut de la page"
            title="Retour en haut"
            className="group fixed right-4 bottom-4 z-50 grid size-12 cursor-pointer place-items-center rounded-full bg-[#101316]/90 text-emerald-400 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md transition-colors hover:bg-emerald-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090a] sm:right-6 sm:bottom-6"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="pointer-events-none absolute inset-0 size-full -rotate-90"
            >
              <circle
                cx="24"
                cy="24"
                r={RING_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-white/12 group-hover:text-zinc-950/20"
              />
              <circle
                cx="24"
                cy="24"
                r={RING_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={strokeDashoffset}
                className="text-emerald-400 transition-[stroke-dashoffset] duration-75 ease-out group-hover:text-zinc-950"
              />
            </svg>
            <ArrowUp
              className="relative z-10 size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              strokeWidth={2.2}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
