import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import { assetUrl } from '../utils/assetUrl';

export interface QueuedVoiceClip {
  src?: string;
  clipStart?: number;
  clipEnd?: number;
  durationSec: number;
}

function buildInitialRecord<K extends string, V>(keys: readonly K[], value: V): Record<K, V> {
  const out = {} as Record<K, V>;
  for (const key of keys) {
    out[key] = value;
  }
  return out;
}

/**
 * Sequential non-overlapping dialogue audio queue triggered by scroll milestones.
 * Each clip key plays at most once per scene visit; clips triggered while another
 * is playing are queued and played strictly one after another with zero overlap.
 */
export function useQueuedDialogueAudio<K extends string>(
  clips: Record<K, QueuedVoiceClip>,
  isActive: boolean,
) {
  const {
    isMuted,
    isAutoplayBlocked,
    reportAutoplayBlocked,
    registerVoiceoverActive,
  } = useAudioSettings();

  const keys = useMemo(() => Object.keys(clips) as K[], [clips]);

  const [times, setTimes] = useState<Record<K, number>>(() => buildInitialRecord(keys, 0));
  const [done, setDone] = useState<Record<K, boolean>>(() => buildInitialRecord(keys, false));
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const clipsRef = useRef(clips);
  clipsRef.current = clips;
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;
  const isAutoplayBlockedRef = useRef(isAutoplayBlocked);
  isAutoplayBlockedRef.current = isAutoplayBlocked;
  const isActiveRef = useRef(isActive);
  isActiveRef.current = isActive;

  const triggeredRef = useRef<Partial<Record<K, boolean>>>({});
  const queueRef = useRef<K[]>([]);
  const playingRef = useRef<K | null>(null);
  const elapsedRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef(0);
  const fallbackAnchorRef = useRef(0);

  const stopAudio = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    }
    playingRef.current = null;
    setIsPlayingAudio(false);
  }, []);

  const playClip = useCallback(
    (key: K) => {
      if (!isActiveRef.current) return;
      stopAudio();

      const spec = clipsRef.current[key];
      const clipStart = spec.clipStart ?? 0;
      playingRef.current = key;
      elapsedRef.current = 0;
      setTimes((prev) => ({ ...prev, [key]: 0 }));

      const finishClip = () => {
        if (!isActiveRef.current) return;
        stopAudio();
        setTimes((prev) => ({ ...prev, [key]: spec.durationSec }));
        setDone((prev) => ({ ...prev, [key]: true }));
        const nextKey = queueRef.current.shift();
        if (nextKey !== undefined) {
          playClip(nextKey);
        }
      };

      const startFallbackFrom = (offsetSec: number) => {
        if (!isActiveRef.current || playingRef.current !== key) return;
        setIsPlayingAudio(false);
        fallbackAnchorRef.current = performance.now() - offsetSec * 1000;
        const tick = () => {
          if (!isActiveRef.current || playingRef.current !== key) return;
          const elapsed = Math.max(0, (performance.now() - fallbackAnchorRef.current) / 1000);
          elapsedRef.current = elapsed;
          if (elapsed >= spec.durationSec) {
            finishClip();
            return;
          }
          setTimes((prev) => ({ ...prev, [key]: elapsed }));
          rafRef.current = window.requestAnimationFrame(tick);
        };
        rafRef.current = window.requestAnimationFrame(tick);
      };

      if (spec.src && !isMutedRef.current && !isAutoplayBlockedRef.current) {
        const audio = new Audio(assetUrl(spec.src));
        audio.preload = 'auto';
        audioRef.current = audio;

        const tickAudio = () => {
          if (
            !isActiveRef.current ||
            playingRef.current !== key ||
            audioRef.current !== audio
          ) {
            return;
          }
          const relTime = Math.max(0, audio.currentTime - clipStart);
          elapsedRef.current = relTime;
          const reachedEnd =
            audio.ended || (spec.clipEnd !== undefined && audio.currentTime >= spec.clipEnd);
          if (reachedEnd) {
            finishClip();
            return;
          }
          setTimes((prev) => ({ ...prev, [key]: relTime }));
          rafRef.current = window.requestAnimationFrame(tickAudio);
        };

        const beginPlayback = () => {
          if (!isActiveRef.current || audioRef.current !== audio) return;
          if (clipStart > 0) {
            try {
              audio.currentTime = clipStart;
            } catch {
              // Ignore seek errors before metadata completes
            }
          }
          void audio
            .play()
            .then(() => {
              if (!isActiveRef.current || audioRef.current !== audio) {
                audio.pause();
                return;
              }
              setIsPlayingAudio(true);
              rafRef.current = window.requestAnimationFrame(tickAudio);
            })
            .catch(() => {
              if (audioRef.current === audio) {
                audioRef.current = null;
              }
              reportAutoplayBlocked();
              startFallbackFrom(elapsedRef.current);
            });
        };

        audio.addEventListener('ended', finishClip, { once: true });
        audio.addEventListener(
          'error',
          () => {
            if (audioRef.current === audio) {
              audioRef.current = null;
            }
            startFallbackFrom(elapsedRef.current);
          },
          { once: true },
        );

        if (audio.readyState >= 1) {
          beginPlayback();
        } else {
          audio.addEventListener('loadedmetadata', beginPlayback, { once: true });
        }
      } else {
        startFallbackFrom(0);
      }
    },
    [reportAutoplayBlocked, stopAudio],
  );

  const enqueue = useCallback(
    (key: K) => {
      if (!isActiveRef.current || triggeredRef.current[key]) return;
      triggeredRef.current[key] = true;
      if (playingRef.current === null) {
        playClip(key);
      } else {
        queueRef.current.push(key);
      }
    },
    [playClip],
  );

  // Reset all state on scene exit / unmount
  useEffect(() => {
    if (!isActive) {
      stopAudio();
      triggeredRef.current = {};
      queueRef.current = [];
      elapsedRef.current = 0;
      setTimes(buildInitialRecord(keys, 0));
      setDone(buildInitialRecord(keys, false));
    }
    return () => {
      stopAudio();
    };
  }, [isActive, keys, stopAudio]);

  // If muted mid-speech, stop audio smoothly and continue fallback timer from current offset
  useEffect(() => {
    if (!isMuted || !audioRef.current) return;
    const key = playingRef.current;
    if (key === null) return;

    const offsetSoFar = elapsedRef.current;
    const spec = clipsRef.current[key];
    const audio = audioRef.current;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    audioRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setIsPlayingAudio(false);
    fallbackAnchorRef.current = performance.now() - offsetSoFar * 1000;

    const tickMutedFallback = () => {
      if (!isActiveRef.current || playingRef.current !== key) return;
      const elapsed = Math.max(0, (performance.now() - fallbackAnchorRef.current) / 1000);
      elapsedRef.current = elapsed;
      if (elapsed >= spec.durationSec) {
        stopAudio();
        setTimes((prev) => ({ ...prev, [key]: spec.durationSec }));
        setDone((prev) => ({ ...prev, [key]: true }));
        const nextKey = queueRef.current.shift();
        if (nextKey !== undefined) {
          playClip(nextKey);
        }
        return;
      }
      setTimes((prev) => ({ ...prev, [key]: elapsed }));
      rafRef.current = window.requestAnimationFrame(tickMutedFallback);
    };
    rafRef.current = window.requestAnimationFrame(tickMutedFallback);
  }, [isMuted, playClip, stopAudio]);

  // Register active voice playback for BGM ducking
  useEffect(() => {
    if (!isPlayingAudio) return;
    return registerVoiceoverActive();
  }, [isPlayingAudio, registerVoiceoverActive]);

  return { times, done, enqueue, isPlayingAudio };
}
