import { useCallback, useEffect, useRef, useState } from 'react';

export const TOTAL_SCENES = 14;

interface UseCinemaNavigationOptions {
  isBlocked: boolean;
  openingScrollRef: React.RefObject<HTMLDivElement | null>;
  memorialScrollRef: React.RefObject<HTMLDivElement | null>;
}

export function useCinemaNavigation({
  isBlocked,
  openingScrollRef,
  memorialScrollRef,
}: UseCinemaNavigationOptions) {
  const [navState, setNavState] = useState({ activeIndex: 0, prevIndex: 0 });
  const { activeIndex, prevIndex } = navState;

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

  const getActiveScrollContainer = useCallback(
    (idx: number): HTMLDivElement | null => {
      if (idx === 0) return openingScrollRef.current;
      if (idx === 13) return memorialScrollRef.current;
      return null;
    },
    [openingScrollRef, memorialScrollRef],
  );

  const commitIndex = useCallback(
    (nextIndex: number, direction: 'forward' | 'backward' | 'jump') => {
      const clamped = Math.max(0, Math.min(TOTAL_SCENES - 1, nextIndex));
      if (clamped === activeIndexRef.current) return;

      const now = performance.now();
      lockUntilRef.current = now + 950;
      wheelAccRef.current = 0;
      boundaryHitTimeRef.current = now;

      // Sync scroll position on scrollable frames
      if (clamped === 0) {
        const el = openingScrollRef.current;
        if (el) {
          el.scrollTop =
            direction === 'backward' ? Math.max(0, el.scrollHeight - el.clientHeight) : 0;
        }
      } else if (clamped === 13) {
        const el = memorialScrollRef.current;
        if (el) {
          el.scrollTop = 0;
        }
      }

      activeIndexRef.current = clamped;
      setNavState((prev) => ({
        activeIndex: clamped,
        prevIndex: prev.activeIndex,
      }));
    },
    [openingScrollRef, memorialScrollRef],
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
    // Skip auto-advancing smoke/black scenes when stepping backward from S10 (11)
    const target = current === 11 ? 7 : current - 1;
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

      // Scrollable frames (0: Opening, 13: Memorial)
      if (scrollEl) {
        const atTop = scrollEl.scrollTop <= 2;
        const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;

        if (idx === 0 && event.deltaY > 0 && atBottom) {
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

        if (idx === 13 && event.deltaY < 0 && atTop) {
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

      // Fixed fullscreen cinema scenes (1..12): wheel triggers scene transitions only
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
        if (idx === 0 && atBottom && dy > 48) {
          goNext();
        } else if (idx === 13 && atTop && dy < -48) {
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
          if (idx === 0 && atBottom) {
            event.preventDefault();
            goNext();
          }
          return;
        }
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        if (scrollEl) {
          const atTop = scrollEl.scrollTop <= 2;
          if (idx === 13 && atTop) {
            event.preventDefault();
            goPrev();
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
    goNext,
    goPrev,
    goTo,
  };
}
