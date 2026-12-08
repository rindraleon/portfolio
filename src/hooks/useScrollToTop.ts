import { useCallback, useEffect, useState } from 'react';

export interface UseScrollToTopOptions {
  /** Seuil en pixels à partir duquel le bouton retour en haut s'affiche (défaut : 320) */
  threshold?: number;
}

export interface UseScrollToTopResult {
  isVisible: boolean;
  progress: number;
  scrollToTop: () => void;
}

export function useScrollToTop(options: UseScrollToTopOptions = {}): UseScrollToTopResult {
  const { threshold = 320 } = options;
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      setProgress(pct);
      setIsVisible(scrollY >= threshold);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeScrollState);
    };

    computeScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [threshold]);

  const scrollToTop = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  return { isVisible, progress, scrollToTop };
}
