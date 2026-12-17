import { useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import { BGM_CONFIG } from '../data/bgmConfig';
import { assetUrl } from '../utils/assetUrl';

function resolveTrackUrl(path: string, version: number): string {
  if (path.startsWith('blob:') || path.startsWith('data:')) {
    return path;
  }
  const separator = path.includes('?') ? '&' : '?';
  return `${assetUrl(path)}${separator}v=${version}`;
}

export function useBackgroundMusic(activeIndex: number) {
  const {
    isMuted,
    isAutoplayBlocked,
    reportAutoplayBlocked,
    unlockRevision,
    isVoiceoverActive,
    previewBgmUrl,
  } = useAudioSettings();

  const [isTabHidden, setIsTabHidden] = useState(
    () => typeof document !== 'undefined' && document.visibilityState === 'hidden',
  );
  const [memorialFailed, setMemorialFailed] = useState(false);
  const [mainFailed, setMainFailed] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedTrackRef = useRef<string | null>(null);
  const fadeRafRef = useRef(0);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const isBgmActive = BGM_CONFIG.enabled || Boolean(previewBgmUrl);
  const isSilentScene = BGM_CONFIG.silentSceneIndices.includes(activeIndex);
  const wantsMemorial =
    activeIndex >= BGM_CONFIG.memorialStartIndex &&
    Boolean(BGM_CONFIG.memorialTrack) &&
    !memorialFailed;

  const desiredTrack = !isBgmActive
    ? null
    : isSilentScene
      ? null
      : previewBgmUrl
        ? previewBgmUrl
        : wantsMemorial && BGM_CONFIG.memorialTrack
          ? BGM_CONFIG.memorialTrack
          : mainFailed
            ? null
            : BGM_CONFIG.mainTrack;

  const targetVolume =
    !isBgmActive ||
    isMuted ||
    isTabHidden ||
    isAutoplayBlocked ||
    desiredTrack === null
      ? 0
      : isVoiceoverActive
        ? BGM_CONFIG.duckedVolume
        : BGM_CONFIG.normalVolume;

  useEffect(() => {
    if (!isBgmActive) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
        audioRef.current = null;
        loadedTrackRef.current = null;
      }
      return;
    }

    let cancelled = false;
    let audio = audioRef.current;

    const animateVolume = (el: HTMLAudioElement, toVol: number, pauseAtZero: boolean) => {
      if (fadeRafRef.current) window.cancelAnimationFrame(fadeRafRef.current);
      const fromVol = el.volume;
      const start = performance.now();
      const duration = Math.max(120, BGM_CONFIG.fadeMs);

      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / duration);
        el.volume = Math.min(1, Math.max(0, fromVol + (toVol - fromVol) * t));
        if (t < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = 0;
          if (pauseAtZero && toVol === 0 && !el.paused) {
            el.pause();
          }
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    };

    if (desiredTrack && (!audio || loadedTrackRef.current !== desiredTrack)) {
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
      audio = new Audio(resolveTrackUrl(desiredTrack, BGM_CONFIG.version));
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audioRef.current = audio;
      loadedTrackRef.current = desiredTrack;

      audio.addEventListener(
        'error',
        () => {
          if (desiredTrack.startsWith('blob:')) return;
          if (desiredTrack === BGM_CONFIG.memorialTrack) {
            setMemorialFailed(true);
          } else {
            setMainFailed(true);
          }
        },
        { once: true },
      );
    }

    if (!audio) return;

    if (targetVolume > 0 && desiredTrack) {
      if (audio.paused) {
        void audio
          .play()
          .then(() => {
            if (cancelled) return;
            animateVolume(audio, targetVolume, false);
          })
          .catch(() => {
            if (cancelled) return;
            reportAutoplayBlocked();
          });
      } else {
        animateVolume(audio, targetVolume, false);
      }
    } else {
      animateVolume(audio, 0, true);
    }

    return () => {
      cancelled = true;
      if (fadeRafRef.current) {
        window.cancelAnimationFrame(fadeRafRef.current);
        fadeRafRef.current = 0;
      }
    };
  }, [isBgmActive, desiredTrack, targetVolume, unlockRevision, reportAutoplayBlocked]);

  useEffect(() => {
    return () => {
      if (fadeRafRef.current) window.cancelAnimationFrame(fadeRafRef.current);
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        audioRef.current = null;
      }
      loadedTrackRef.current = null;
    };
  }, []);
}
