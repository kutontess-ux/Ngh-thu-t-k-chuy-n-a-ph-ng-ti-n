import { useCallback, useEffect, useRef, useState } from 'react';

// Global navigation indices (0..48) used internally by this hook:
//   0..3 Chương 1, 4..16 Chương 2, 17..30 Chương 3, 31..44 Chương 4, 45..48 Chương 5.
// App.tsx works with "story" indices = global - SCENE_INDEX_OFFSET, so Ch2–Ch4
// indices stay 0..40; Chương 1 is -4..-1 and Chương 5 is 41..44.
export const SCENE_INDEX_OFFSET = 5;
export const TOTAL_SCENES = 50;
export const COVER_SCENE_INDEX = -5;
export const CHAPTER_1_START_INDEX = -4;
export const CHAPTER_2_START_INDEX = 0;
export const CHAPTER_3_START_INDEX = 13;
export const CHAPTER_4_START_INDEX = 27;
export const CHAPTER_5_START_INDEX = 41;

interface UseCinemaNavigationOptions {
  isBlocked: boolean;
  scrollRefs: Partial<Record<number, React.RefObject<HTMLDivElement | null>>>;
}

export type NavDirection = 'forward' | 'backward' | 'jump';

export function useCinemaNavigation({ isBlocked, scrollRefs }: UseCinemaNavigationOptions) {
  const [navState, setNavState] = useState<{
    activeIndex: number;
    prevIndex: number;
    lastDirection: NavDirection;
  }>({ activeIndex: 0, prevIndex: 0, lastDirection: 'jump' });
  const { activeIndex, prevIndex, lastDirection } = navState;

  const scrollRefsRef = useRef(scrollRefs);
  scrollRefsRef.current = scrollRefs;

  const activeIndexRef = useRef(0);
  const lockUntilRef = useRef(0);
  const wheelAccRef = useRef(0);
  const wheelResetTimerRef = useRef(0);
  const boundaryHitTimeRef = useRef(0);
  const touchStateRef = useRef<{
    startY: number;
    atTop: boolean;
    atBottom: boolean;
  } | null>(null);

  const getActiveScrollContainer = useCallback((idx: number): HTMLDivElement | null => {
    return scrollRefsRef.current[idx]?.current ?? null;
  }, []);

  const commitIndex = useCallback(
    (nextIndex: number, direction: 'forward' | 'backward' | 'jump') => {
      const clamped = Math.max(0, Math.min(TOTAL_SCENES - 1, nextIndex));
      if (clamped === activeIndexRef.current) return;

      const now = performance.now();
      lockUntilRef.current = now + 950;
      wheelAccRef.current = 0;
      boundaryHitTimeRef.current = now;

      // Sync scroll position on scrollable frames
      const targetScrollEl = getActiveScrollContainer(clamped);
      if (targetScrollEl) {
        targetScrollEl.scrollTop =
          direction === 'backward'
            ? Math.max(0, targetScrollEl.scrollHeight - targetScrollEl.clientHeight)
            : 0;
      }

      activeIndexRef.current = clamped;
      setNavState((prev) => ({
        activeIndex: clamped,
        prevIndex: prev.activeIndex,
        lastDirection: direction,
      }));
    },
    [getActiveScrollContainer],
  );

  const goTo = useCallback(
    (targetIndex: number) => {
      const current = activeIndexRef.current;
      if (targetIndex === current) return;
      commitIndex(targetIndex, 'jump');
    },
    [commitIndex],
  );

  const goNext = useCallback(() => {
    const current = activeIndexRef.current;
    if (current >= TOTAL_SCENES - 1) return;
    commitIndex(current + 1, 'forward');
  }, [commitIndex]);

  const goPrev = useCallback(() => {
    const current = activeIndexRef.current;
    if (current <= 0) return;
    // Skip auto-advancing bombing/smoke/black scenes when stepping backward from S10 (38)
    const s10 = 38 + SCENE_INDEX_OFFSET;
    const target = current === s10 ? 34 + SCENE_INDEX_OFFSET : current - 1;
    commitIndex(target, 'backward');
  }, [commitIndex]);

  // Track when scrollable frames reach top/bottom boundaries to prevent inertia bleed-through
  useEffect(() => {
    const el = getActiveScrollContainer(activeIndex);
    boundaryHitTimeRef.current = performance.now();
    if (!el) return;

    let wasAtTop = el.scrollTop <= 2;
    let wasAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

    const onScroll = () => {
      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      if ((atTop && !wasAtTop) || (atBottom && !wasAtBottom)) {
        boundaryHitTimeRef.current = performance.now();
        wheelAccRef.current = 0;
      }
      wasAtTop = atTop;
      wasAtBottom = atBottom;
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [activeIndex, getActiveScrollContainer]);

  // Main Wheel + Touch + Keyboard controller
  useEffect(() => {
    const resetWheelAccSoon = () => {
      if (wheelResetTimerRef.current) window.clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccRef.current = 0;
      }, 180);
    };

    const onWheel = (event: WheelEvent) => {
      if (isBlocked) return;

      const idx = activeIndexRef.current;
      const scrollEl = getActiveScrollContainer(idx);
      const now = performance.now();

      // Scrollable frames (0: Ch3 Hero, 2: Ch3 Doc Parallax, 13: Ch4 Opening, 26: Ch4 Memorial)
      if (scrollEl) {
        const atTop = scrollEl.scrollTop <= 2;
        const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;

        if (event.deltaY > 0 && atBottom && idx < TOTAL_SCENES - 1) {
          event.preventDefault();
          if (now < lockUntilRef.current) return;
          if (now - boundaryHitTimeRef.current < 260) return;
          wheelAccRef.current += event.deltaY;
          resetWheelAccSoon();
          if (wheelAccRef.current >= 48) {
            goNext();
          }
          return;
        }

        if (event.deltaY < 0 && atTop && idx > 0) {
          event.preventDefault();
          if (now < lockUntilRef.current) return;
          if (now - boundaryHitTimeRef.current < 260) return;
          wheelAccRef.current += event.deltaY;
          resetWheelAccSoon();
          if (wheelAccRef.current <= -48) {
            goPrev();
          }
          return;
        }

        wheelAccRef.current = 0;
        return;
      }

      // Fixed fullscreen cinema scenes: wheel triggers scene transitions only
      event.preventDefault();
      if (now < lockUntilRef.current) return;
      if (Math.abs(event.deltaY) < 2) return;

      if (
        (wheelAccRef.current > 0 && event.deltaY < 0) ||
        (wheelAccRef.current < 0 && event.deltaY > 0)
      ) {
        wheelAccRef.current = 0;
      }

      wheelAccRef.current += event.deltaY;
      resetWheelAccSoon();

      if (wheelAccRef.current >= 48) {
        goNext();
      } else if (wheelAccRef.current <= -48) {
        goPrev();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (isBlocked || event.touches.length !== 1) {
        touchStateRef.current = null;
        return;
      }
      const idx = activeIndexRef.current;
      const scrollEl = getActiveScrollContainer(idx);
      const atTop = scrollEl ? scrollEl.scrollTop <= 2 : true;
      const atBottom = scrollEl
        ? scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2
        : true;

      touchStateRef.current = {
        startY: event.touches[0].clientY,
        atTop,
        atBottom,
      };
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (isBlocked || !touchStateRef.current || event.changedTouches.length !== 1) return;
      const now = performance.now();
      if (now < lockUntilRef.current) return;

      const { startY, atTop, atBottom } = touchStateRef.current;
      touchStateRef.current = null;

      const dy = startY - event.changedTouches[0].clientY;
      const idx = activeIndexRef.current;
      const scrollEl = getActiveScrollContainer(idx);

      if (scrollEl) {
        if (atBottom && dy > 48 && idx < TOTAL_SCENES - 1) {
          goNext();
        } else if (atTop && dy < -48 && idx > 0) {
          goPrev();
        }
        return;
      }

      if (dy > 42) {
        goNext();
      } else if (dy < -42) {
        goPrev();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isBlocked) return;
      if (performance.now() < lockUntilRef.current) return;

      const idx = activeIndexRef.current;
      const scrollEl = getActiveScrollContainer(idx);

      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        if (scrollEl) {
          const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;
          event.preventDefault();
          if (atBottom && idx < TOTAL_SCENES - 1) {
            goNext();
          } else {
            scrollEl.scrollBy({
              top: Math.round(scrollEl.clientHeight * 0.9),
              behavior: 'smooth',
            });
          }
          return;
        }
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        if (scrollEl) {
          const atTop = scrollEl.scrollTop <= 2;
          event.preventDefault();
          if (atTop && idx > 0) {
            goPrev();
          } else {
            scrollEl.scrollBy({
              top: -Math.round(scrollEl.clientHeight * 0.9),
              behavior: 'smooth',
            });
          }
          return;
        }
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (wheelResetTimerRef.current) window.clearTimeout(wheelResetTimerRef.current);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isBlocked, getActiveScrollContainer, goNext, goPrev]);

  return {
    activeIndex,
    prevIndex,
    lastDirection,
    goNext,
    goPrev,
    goTo,
  };
}
