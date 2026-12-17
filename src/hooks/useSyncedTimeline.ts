import { useCallback, useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import { assetUrl } from '../utils/assetUrl';

export interface TimelineStep {
  /** Optional relative audio asset path (e.g. 'assets/audio/ch3-3-1-1.m4a'). Omit for silent timed step. */
  src?: string;
  /** Audio clip start time in seconds (default 0) */
  clipStart?: number;
  /** Audio clip end time in seconds (optional; defaults to audio duration) */
  clipEnd?: number;
  /** Duration in seconds for silent/fallback playback when muted, autoplay-blocked, or no `src` */
  fallbackDuration: number;
}

const DEFAULT_START_DELAY_SEC = 1;
const DEFAULT_STEP_GAP_SEC = 0.5;

interface UseSyncedTimelineOptions {
  isActive: boolean;
  isPaused?: boolean;
  resetKey?: string | number;
  startDelaySec?: number;
  stepGapSec?: number;
}

interface TimelineState {
  stepIndex: number;
  stepTimeSec: number;
  isDone: boolean;
  isPlayingAudio: boolean;
}

export function useSyncedTimeline(
  steps: readonly TimelineStep[],
  {
    isActive,
    isPaused = false,
    resetKey,
    startDelaySec = DEFAULT_START_DELAY_SEC,
    stepGapSec = DEFAULT_STEP_GAP_SEC,
  }: UseSyncedTimelineOptions,
) {
  const {
    isMuted,
    isAutoplayBlocked,
    reportAutoplayBlocked,
    unlockRevision,
    registerVoiceoverActive,
  } = useAudioSettings();

  const [state, setState] = useState<TimelineState>({
    stepIndex: 0,
    stepTimeSec: 0,
    isDone: false,
    isPlayingAudio: false,
  });

  const stepIndexRef = useRef(0);
  const stepTimeRef = useRef(0);
  const isDoneRef = useRef(false);
  const hasCompletedStartDelayRef = useRef(false);
  const delayTimerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const clearDelayTimer = useCallback(() => {
    if (delayTimerRef.current !== null) {
      window.clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
  }, []);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    }
  }, []);

  // Reset timeline whenever scene becomes inactive or resetKey changes
  useEffect(() => {
    clearDelayTimer();
    stepIndexRef.current = 0;
    stepTimeRef.current = 0;
    isDoneRef.current = false;
    hasCompletedStartDelayRef.current = false;
    stopAudio();
    setState({
      stepIndex: 0,
      stepTimeSec: 0,
      isDone: false,
      isPlayingAudio: false,
    });
  }, [isActive, resetKey, clearDelayTimer, stopAudio]);

  const advanceStep = useCallback(() => {
    stopAudio();
    const nextIdx = stepIndexRef.current + 1;
    if (nextIdx >= steps.length) {
      isDoneRef.current = true;
      const lastDur = steps[steps.length - 1]?.fallbackDuration ?? 0;
      stepTimeRef.current = lastDur;
      setState({
        stepIndex: Math.max(0, steps.length - 1),
        stepTimeSec: lastDur,
        isDone: true,
        isPlayingAudio: false,
      });
    } else {
      stepIndexRef.current = nextIdx;
      stepTimeRef.current = 0;
      hasCompletedStartDelayRef.current = false;
      setState({
        stepIndex: nextIdx,
        stepTimeSec: 0,
        isDone: false,
        isPlayingAudio: false,
      });
    }
  }, [steps, stopAudio]);

  // Run current step (audio-synced or fallback clock)
  useEffect(() => {
    if (!isActive || isPaused || isDoneRef.current || steps.length === 0) {
      stopAudio();
      return;
    }

    const step = steps[state.stepIndex];
    if (!step) {
      isDoneRef.current = true;
      setState((prev) => ({ ...prev, isDone: true, isPlayingAudio: false }));
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let usingAudio = false;
    let fallbackAnchor = performance.now() - stepTimeRef.current * 1000;

    const clipStart = step.clipStart ?? 0;

    const tickFallback = () => {
      if (cancelled || usingAudio) return;
      const elapsed = Math.max(0, (performance.now() - fallbackAnchor) / 1000);
      stepTimeRef.current = elapsed;

      if (elapsed >= step.fallbackDuration) {
        advanceStep();
        return;
      }

      setState((prev) => ({
        ...prev,
        stepTimeSec: elapsed,
        isPlayingAudio: false,
      }));
      rafId = window.requestAnimationFrame(tickFallback);
    };

    const tickAudio = () => {
      if (cancelled || !usingAudio) return;
      const audio = audioRef.current;
      if (!audio) return;

      const relTime = Math.max(0, audio.currentTime - clipStart);
      stepTimeRef.current = relTime;

      const targetDuration =
        step.clipEnd !== undefined
          ? Math.max(0.1, step.clipEnd - clipStart)
          : Number.isFinite(audio.duration) && audio.duration > clipStart
            ? audio.duration - clipStart
            : step.fallbackDuration;

      if (audio.ended || relTime >= targetDuration) {
        advanceStep();
        return;
      }

      setState((prev) => ({
        ...prev,
        stepTimeSec: relTime,
        isPlayingAudio: !audio.paused,
      }));
      rafId = window.requestAnimationFrame(tickAudio);
    };

    const startStepPlayback = () => {
      if (cancelled) return;
      const shouldPlayAudio = Boolean(step.src) && !isMuted && !isAutoplayBlocked;

      if (shouldPlayAudio && step.src) {
        const audio = new Audio(assetUrl(step.src));
        audio.preload = 'auto';
        audioRef.current = audio;

        const startFromCurrentOffset = () => {
          if (cancelled) return;
          const seekTarget = clipStart + stepTimeRef.current;
          try {
            if (Math.abs(audio.currentTime - seekTarget) > 0.08) {
              audio.currentTime = seekTarget;
            }
          } catch {
            // Ignore seek errors before metadata completes
          }
          void audio
            .play()
            .then(() => {
              if (cancelled) {
                audio.pause();
                return;
              }
              usingAudio = true;
              if (rafId) window.cancelAnimationFrame(rafId);
              rafId = window.requestAnimationFrame(tickAudio);
            })
            .catch(() => {
              if (cancelled) return;
              usingAudio = false;
              reportAutoplayBlocked();
              fallbackAnchor = performance.now() - stepTimeRef.current * 1000;
              if (rafId) window.cancelAnimationFrame(rafId);
              rafId = window.requestAnimationFrame(tickFallback);
            });
        };

        const onError = () => {
          if (cancelled) return;
          usingAudio = false;
          fallbackAnchor = performance.now() - stepTimeRef.current * 1000;
          if (rafId) window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(tickFallback);
        };

        audio.addEventListener('error', onError, { once: true });

        if (audio.readyState >= 1) {
          startFromCurrentOffset();
        } else {
          audio.addEventListener('loadedmetadata', startFromCurrentOffset, { once: true });
        }
      } else {
        rafId = window.requestAnimationFrame(tickFallback);
      }
    };

    const activeDelaySec = state.stepIndex === 0 ? startDelaySec : stepGapSec;
    const shouldDelayStart =
      stepTimeRef.current === 0 &&
      activeDelaySec > 0 &&
      !hasCompletedStartDelayRef.current;

    if (shouldDelayStart) {
      delayTimerRef.current = window.setTimeout(() => {
        delayTimerRef.current = null;
        if (cancelled || isDoneRef.current) return;
        hasCompletedStartDelayRef.current = true;
        fallbackAnchor = performance.now();
        startStepPlayback();
      }, activeDelaySec * 1000);
    } else {
      hasCompletedStartDelayRef.current = true;
      startStepPlayback();
    }

    return () => {
      cancelled = true;
      clearDelayTimer();
      if (rafId) window.cancelAnimationFrame(rafId);
      stopAudio();
    };
  }, [
    isActive,
    isPaused,
    state.stepIndex,
    steps,
    startDelaySec,
    stepGapSec,
    isMuted,
    isAutoplayBlocked,
    unlockRevision,
    advanceStep,
    clearDelayTimer,
    stopAudio,
    reportAutoplayBlocked,
  ]);

  const skipToEnd = useCallback(() => {
    clearDelayTimer();
    stopAudio();
    isDoneRef.current = true;
    hasCompletedStartDelayRef.current = true;
    const lastIdx = Math.max(0, steps.length - 1);
    const lastDur = steps[lastIdx]?.fallbackDuration ?? 0;
    stepIndexRef.current = lastIdx;
    stepTimeRef.current = lastDur;
    setState({
      stepIndex: lastIdx,
      stepTimeSec: lastDur,
      isDone: true,
      isPlayingAudio: false,
    });
  }, [steps, clearDelayTimer, stopAudio]);

  useEffect(() => {
    if (!state.isPlayingAudio) return;
    return registerVoiceoverActive();
  }, [state.isPlayingAudio, registerVoiceoverActive]);

  let elapsedTotalSec = state.stepTimeSec;
  for (let i = 0; i < state.stepIndex; i++) {
    elapsedTotalSec += steps[i]?.fallbackDuration ?? 0;
  }

  return {
    stepIndex: state.stepIndex,
    stepTimeSec: state.stepTimeSec,
    elapsedTotalSec,
    isDone: state.isDone,
    isPlayingAudio: state.isPlayingAudio,
    skipToEnd,
  };
}
