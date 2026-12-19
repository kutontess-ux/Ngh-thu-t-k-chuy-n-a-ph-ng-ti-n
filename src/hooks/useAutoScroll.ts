import { useEffect, useRef } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import { COVER_SCENE_INDEX } from './useCinemaNavigation';

interface UseAutoScrollOptions {
  isEnabled: boolean;
  onStop: () => void;
  storyIndex: number;
  globalIndex: number;
  isPaused: boolean;
  scrollRefs: Partial<Record<number, React.RefObject<HTMLDivElement | null>>>;
  goNext: () => void;
}

// Scenes that auto-advance on their own timer/video (including Oct31Black's 3s silence)
const SELF_ADVANCING_SCENES = new Set([34, 35, 36, 37]);

// Final tribute scene already runs its own after-credits scroll
const END_STORY_INDEX = 44;

// Scroll-triggered dialogue waypoints (fractions of maxScroll)
const DIALOGUE_WAYPOINTS: Partial<Record<number, readonly number[]>> = {
  6: [0.48, 0.64, 0.86, 1.0], // SceneCh2TruckComic
  7: [0.34, 0.44, 0.64, 0.84, 1.0], // SceneCh2MeetCharacters
  9: [0.32, 0.44, 0.64, 0.84, 1.0], // SceneCh2CombExchange
  11: [0.46, 0.56, 0.74, 0.9, 1.0], // SceneCh2PostboxMeet
  19: [0.22, 0.38, 0.62, 0.84, 1.0], // SceneCh3CombTease
  23: [0.38, 0.68, 1.0], // SceneCh3Promise
};

const SCROLL_SPEED_VH_PER_SEC = 0.17;
const WAYPOINT_SCROLL_SPEED_VH_PER_SEC = 0.36;
const ENTER_SETTLE_SEC = 0.9;
const VOICE_START_GRACE_SEC = 1.85;
const POST_VOICE_SILENCE_SEC = 1.65;
const WAYPOINT_POST_VOICE_SILENCE_SEC = 1.1;
const SILENT_FIXED_DWELL_SEC = 5.2;
const SILENT_WAYPOINT_DWELL_SEC = 2.8;
const BOTTOM_MIN_DWELL_SEC = 1.5;

const CANCEL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Escape', ' ']);

export function useAutoScroll({
  isEnabled,
  onStop,
  storyIndex,
  globalIndex,
  isPaused,
  scrollRefs,
  goNext,
}: UseAutoScrollOptions) {
  const { isVoiceoverActive, isMuted } = useAudioSettings();

  const isVoiceoverActiveRef = useRef(isVoiceoverActive);
  isVoiceoverActiveRef.current = isVoiceoverActive;

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  const onStopRef = useRef(onStop);
  onStopRef.current = onStop;

  const goNextRef = useRef(goNext);
  goNextRef.current = goNext;

  const scrollRefsRef = useRef(scrollRefs);
  scrollRefsRef.current = scrollRefs;

  // Cancel auto-scroll immediately on manual user interaction
  useEffect(() => {
    if (!isEnabled) return;

    const handleCancel = () => {
      onStopRef.current();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!CANCEL_KEYS.has(event.key)) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      onStopRef.current();
    };

    window.addEventListener('wheel', handleCancel, { passive: true });
    window.addEventListener('touchmove', handleCancel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleCancel);
      window.removeEventListener('touchmove', handleCancel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEnabled]);

  // Stop at the final tribute scene (which already has continuous after-credits scroll)
  useEffect(() => {
    if (isEnabled && storyIndex >= END_STORY_INDEX) {
      onStopRef.current();
    }
  }, [isEnabled, storyIndex]);

  // Per-scene auto-scroll & voiceover-aware advance loop
  useEffect(() => {
    if (!isEnabled) return;
    if (storyIndex >= END_STORY_INDEX) return;
    if (storyIndex === COVER_SCENE_INDEX || SELF_ADVANCING_SCENES.has(storyIndex)) {
      return;
    }

    let cancelled = false;
    let didAdvance = false;
    let rafId = 0;
    let lastTime = performance.now();
    let sceneElapsed = 0;

    // Mode B / C tracking
    let voiceHeard = false;
    let silenceSinceVoice = 0;
    let atBottomElapsed = 0;

    // Floating-point scroll position to avoid sub-pixel rounding stalls
    const initialEl = scrollRefsRef.current[globalIndex]?.current ?? null;
    let virtualTop = initialEl ? initialEl.scrollTop : 0;

    // Mode A (dialogue waypoint) tracking
    const waypoints = DIALOGUE_WAYPOINTS[storyIndex];
    let wpInitialized = false;
    let wpIdx = 0;
    let subPhase: 'scrolling' | 'waiting' = 'scrolling';
    let waitElapsed = 0;
    let voiceHeardAtWp = false;
    let silenceAtWp = 0;

    const tick = (now: number) => {
      if (cancelled || didAdvance) return;

      const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (isPausedRef.current || document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      sceneElapsed += dt;

      const scrollEl = scrollRefsRef.current[globalIndex]?.current ?? null;
      const maxScroll = scrollEl
        ? Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight)
        : 0;
      const hasScroll = Boolean(scrollEl && maxScroll > 2);
      const voiceActive = isVoiceoverActiveRef.current;

      // Mode A: Scrollable dialogue-waypoint scene
      if (hasScroll && scrollEl && waypoints && waypoints.length > 0) {
        if (!wpInitialized) {
          wpInitialized = true;
          virtualTop = scrollEl.scrollTop;
          const nextWp = waypoints.findIndex((frac) => frac * maxScroll > virtualTop + 4);
          wpIdx = nextWp >= 0 ? nextWp : waypoints.length - 1;
          // Pause at the opening beat first if near the top of the scene
          if (wpIdx === 0 && virtualTop <= 4) {
            subPhase = 'waiting';
            waitElapsed = 0;
          } else {
            subPhase = 'scrolling';
          }
        }

        if (voiceActive) {
          voiceHeardAtWp = true;
          silenceAtWp = 0;
        } else if (subPhase === 'waiting') {
          silenceAtWp += dt;
        }

        if (subPhase === 'scrolling') {
          const targetTop = Math.min(maxScroll, waypoints[wpIdx] * maxScroll);
          if (sceneElapsed >= ENTER_SETTLE_SEC) {
            const step = WAYPOINT_SCROLL_SPEED_VH_PER_SEC * scrollEl.clientHeight * dt;
            if (virtualTop + step >= targetTop) {
              virtualTop = targetTop;
              scrollEl.scrollTop = virtualTop;
              subPhase = 'waiting';
              waitElapsed = 0;
              silenceAtWp = 0;
            } else {
              virtualTop += step;
              scrollEl.scrollTop = virtualTop;
            }
          }
        } else {
          waitElapsed += dt;
          const minGrace = wpIdx === 0 ? VOICE_START_GRACE_SEC : 0.75;
          const ready = voiceHeardAtWp
            ? !voiceActive && silenceAtWp >= WAYPOINT_POST_VOICE_SILENCE_SEC
            : waitElapsed >= Math.max(minGrace, SILENT_WAYPOINT_DWELL_SEC) &&
              (wpIdx > 0 || sceneElapsed >= VOICE_START_GRACE_SEC);

          if (ready) {
            if (wpIdx < waypoints.length - 1) {
              wpIdx += 1;
              subPhase = 'scrolling';
              waitElapsed = 0;
              voiceHeardAtWp = false;
              silenceAtWp = 0;
            } else {
              didAdvance = true;
              goNextRef.current();
              return;
            }
          }
        }

        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Track voiceover state for Mode B / C
      if (voiceActive) {
        voiceHeard = true;
        silenceSinceVoice = 0;
      } else if (voiceHeard) {
        silenceSinceVoice += dt;
      }

      // Mode B: Regular scrollable scene
      if (hasScroll && scrollEl) {
        if (Math.abs(scrollEl.scrollTop - virtualTop) > 24) {
          virtualTop = scrollEl.scrollTop;
        }

        if (sceneElapsed >= ENTER_SETTLE_SEC && virtualTop < maxScroll) {
          virtualTop = Math.min(
            maxScroll,
            virtualTop + SCROLL_SPEED_VH_PER_SEC * scrollEl.clientHeight * dt,
          );
          scrollEl.scrollTop = virtualTop;
        }

        if (virtualTop >= maxScroll - 2) {
          atBottomElapsed += dt;
        }

        const effectiveMinScene = storyIndex === -1 ? 3.5 : VOICE_START_GRACE_SEC;
        const ready =
          sceneElapsed >= effectiveMinScene &&
          (voiceHeard
            ? !voiceActive &&
              silenceSinceVoice >= POST_VOICE_SILENCE_SEC &&
              atBottomElapsed >= 0.8
            : atBottomElapsed >= BOTTOM_MIN_DWELL_SEC);

        if (ready) {
          didAdvance = true;
          goNextRef.current();
          return;
        }

        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Mode C: Fixed non-scrollable scene
      const ready =
        sceneElapsed >= VOICE_START_GRACE_SEC &&
        (voiceHeard
          ? !voiceActive && silenceSinceVoice >= POST_VOICE_SILENCE_SEC
          : sceneElapsed >= SILENT_FIXED_DWELL_SEC);

      if (ready) {
        didAdvance = true;
        goNextRef.current();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [isEnabled, storyIndex, globalIndex]);
}
