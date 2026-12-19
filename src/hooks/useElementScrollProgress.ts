import { useLayoutEffect, useState } from 'react';

/**
 * Measures scroll progress [0..1] of `targetRef` inside a custom `.cinema-scroll-layer`
 * container (`scrollRootRef`). Immediately resolves to `1` when reduced motion is enabled.
 */
export function useElementScrollProgress(
  targetRef: React.RefObject<HTMLElement | null>,
  scrollRootRef: React.RefObject<HTMLElement | null>,
  refreshKey?: unknown,
): number {
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    const root = scrollRootRef.current;
    const target = targetRef.current;
    if (!root || !target) return;

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const rootRect = root.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const totalTravel = targetRect.height - rootRect.height;

      if (totalTravel <= 1) {
        const entered = rootRect.bottom - targetRect.top;
        const span = rootRect.height + targetRect.height;
        const raw = span > 0 ? entered / span : 1;
        setProgress(Math.min(1, Math.max(0, raw)));
        return;
      }

      const scrolledPastTop = rootRect.top - targetRect.top;
      const raw = scrolledPastTop / totalTravel;
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef, scrollRootRef, refreshKey]);

  return progress;
}
