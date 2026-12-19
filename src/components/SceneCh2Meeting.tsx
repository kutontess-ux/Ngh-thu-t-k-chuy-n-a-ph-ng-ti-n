import { useCallback, useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import {
  CH2_2_2B_CUES,
  CH2_2_2B_STEPS,
  CH2_2_3_AN_AUDIO_SRC,
  CH2_2_3_AN_BUBBLE_CUES,
  CH2_2_3_AN_DURATION_SEC,
  CH2_2_3_MINH_AUDIO_SRC,
  CH2_2_3_MINH_BUBBLE_CUES,
  CH2_2_3_MINH_DURATION_SEC,
  CH2_2_3_NARRATE_CUES,
  CH2_2_4_AN_CUES,
  CH2_2_4_MINH_1_CUES,
  CH2_2_4_MINH_2_CUES,
  CH2_2_5_2_STEPS,
} from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/* ==================== Scene 6: 2.5 -> 2.5.4 5-Beat Smooth Scroll Comic ==================== */
interface SceneCh2TruckComicProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2TruckComic({ scrollRef, isActive }: SceneCh2TruckComicProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const {
    isMuted,
    isAutoplayBlocked,
    reportAutoplayBlocked,
    registerVoiceoverActive,
  } = useAudioSettings();

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;
  const isAutoplayBlockedRef = useRef(isAutoplayBlocked);
  isAutoplayBlockedRef.current = isAutoplayBlocked;

  // Scroll-controlled continuous visuals (never blocked by audio)
  const frame0Scale = 1 + clamp01(progress / 0.25) * 0.035;
  const frame1Opacity = clamp01((progress - 0.18) / 0.1);
  const narrativeOpacity = clamp01(1 - (progress - 0.38) / 0.08);
  const closeStageOpacity = clamp01((progress - 0.4) / 0.1);
  const minhEnterP = easeOut(clamp01((progress - 0.56) / 0.1));
  const minhBubbleShown = progress >= 0.6;
  const anEnterP = easeOut(clamp01((progress - 0.76) / 0.1));
  const anBubbleShown = progress >= 0.8;
  const beat = progress < 0.2 ? 0 : progress < 0.42 ? 1 : progress < 0.6 ? 2 : progress < 0.8 ? 3 : 4;

  // Narration stops permanently once user crosses into the close-up dialogue zone
  const [narrationEndedByScroll, setNarrationEndedByScroll] = useState(false);
  useEffect(() => {
    if (!isActive) {
      setNarrationEndedByScroll(false);
    } else if (progress >= 0.56) {
      setNarrationEndedByScroll(true);
    }
  }, [isActive, progress]);

  const {
    stepTimeSec: narrateTimeSec,
    isDone: narrateDone,
  } = useSyncedTimeline(CH2_2_2B_STEPS, {
    isActive: isActive && !narrationEndedByScroll && progress < 0.56,
  });

  // Milestone-triggered sequential dialogue audio controller (Minh -> An, zero overlap, once per entry)
  const [minhTimeSec, setMinhTimeSec] = useState(0);
  const [minhDone, setMinhDone] = useState(false);
  const [anTimeSec, setAnTimeSec] = useState(0);
  const [anDone, setAnDone] = useState(false);
  const [isDialogueAudioPlaying, setIsDialogueAudioPlaying] = useState(false);

  const triggeredMinhRef = useRef(false);
  const triggeredAnRef = useRef(false);
  const pendingAnRef = useRef(false);
  const playingVoiceRef = useRef<'none' | 'minh' | 'an'>('none');
  const currentElapsedRef = useRef(0);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef(0);
  const fallbackAnchorRef = useRef(0);
  const isMountedActiveRef = useRef(isActive);
  isMountedActiveRef.current = isActive;

  const stopDialoguePlayback = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const audio = activeAudioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      activeAudioRef.current = null;
    }
    playingVoiceRef.current = 'none';
    setIsDialogueAudioPlaying(false);
  }, []);

  const playDialogueVoice = useCallback(
    (who: 'minh' | 'an') => {
      if (!isMountedActiveRef.current) return;
      stopDialoguePlayback();

      const src = who === 'minh' ? CH2_2_3_MINH_AUDIO_SRC : CH2_2_3_AN_AUDIO_SRC;
      const durationSec = who === 'minh' ? CH2_2_3_MINH_DURATION_SEC : CH2_2_3_AN_DURATION_SEC;
      const setTime = who === 'minh' ? setMinhTimeSec : setAnTimeSec;
      const setDone = who === 'minh' ? setMinhDone : setAnDone;

      playingVoiceRef.current = who;
      currentElapsedRef.current = 0;
      setTime(0);

      const finishVoice = () => {
        if (!isMountedActiveRef.current) return;
        stopDialoguePlayback();
        setTime(durationSec);
        setDone(true);
        if (who === 'minh' && pendingAnRef.current) {
          pendingAnRef.current = false;
          playDialogueVoice('an');
        }
      };

      const startFallbackFrom = (offsetSec: number) => {
        if (!isMountedActiveRef.current || playingVoiceRef.current !== who) return;
        setIsDialogueAudioPlaying(false);
        fallbackAnchorRef.current = performance.now() - offsetSec * 1000;
        const tick = () => {
          if (!isMountedActiveRef.current || playingVoiceRef.current !== who) return;
          const elapsed = Math.max(0, (performance.now() - fallbackAnchorRef.current) / 1000);
          currentElapsedRef.current = elapsed;
          if (elapsed >= durationSec) {
            finishVoice();
            return;
          }
          setTime(elapsed);
          rafRef.current = window.requestAnimationFrame(tick);
        };
        rafRef.current = window.requestAnimationFrame(tick);
      };

      if (src && !isMutedRef.current && !isAutoplayBlockedRef.current) {
        const audio = new Audio(assetUrl(src));
        audio.preload = 'auto';
        activeAudioRef.current = audio;

        const tickAudio = () => {
          if (
            !isMountedActiveRef.current ||
            playingVoiceRef.current !== who ||
            activeAudioRef.current !== audio
          ) {
            return;
          }
          const t = Math.max(0, audio.currentTime);
          currentElapsedRef.current = t;
          if (audio.ended) {
            finishVoice();
            return;
          }
          setTime(t);
          rafRef.current = window.requestAnimationFrame(tickAudio);
        };

        audio.addEventListener('ended', finishVoice, { once: true });
        audio.addEventListener(
          'error',
          () => {
            if (activeAudioRef.current === audio) {
              activeAudioRef.current = null;
            }
            startFallbackFrom(currentElapsedRef.current);
          },
          { once: true },
        );

        void audio
          .play()
          .then(() => {
            if (!isMountedActiveRef.current || activeAudioRef.current !== audio) {
              audio.pause();
              return;
            }
            setIsDialogueAudioPlaying(true);
            rafRef.current = window.requestAnimationFrame(tickAudio);
          })
          .catch(() => {
            if (activeAudioRef.current === audio) {
              activeAudioRef.current = null;
            }
            reportAutoplayBlocked();
            startFallbackFrom(currentElapsedRef.current);
          });
      } else {
        startFallbackFrom(0);
      }
    },
    [reportAutoplayBlocked, stopDialoguePlayback],
  );

  // Reset dialogue state on scene exit / unmount
  useEffect(() => {
    if (!isActive) {
      stopDialoguePlayback();
      triggeredMinhRef.current = false;
      triggeredAnRef.current = false;
      pendingAnRef.current = false;
      currentElapsedRef.current = 0;
      setMinhTimeSec(0);
      setMinhDone(false);
      setAnTimeSec(0);
      setAnDone(false);
    }
    return () => {
      stopDialoguePlayback();
    };
  }, [isActive, stopDialoguePlayback]);

  // If muted mid-speech, stop audio smoothly and continue typewriter timer
  useEffect(() => {
    if (!isMuted || !activeAudioRef.current) return;
    const who = playingVoiceRef.current;
    if (who === 'none') return;

    const elapsedSoFar = currentElapsedRef.current;
    const audio = activeAudioRef.current;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    activeAudioRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setIsDialogueAudioPlaying(false);

    const durationSec = who === 'minh' ? CH2_2_3_MINH_DURATION_SEC : CH2_2_3_AN_DURATION_SEC;
    const setTime = who === 'minh' ? setMinhTimeSec : setAnTimeSec;
    const setDone = who === 'minh' ? setMinhDone : setAnDone;
    fallbackAnchorRef.current = performance.now() - elapsedSoFar * 1000;

    const tickMutedFallback = () => {
      if (!isMountedActiveRef.current || playingVoiceRef.current !== who) return;
      const elapsed = Math.max(0, (performance.now() - fallbackAnchorRef.current) / 1000);
      currentElapsedRef.current = elapsed;
      if (elapsed >= durationSec) {
        stopDialoguePlayback();
        setTime(durationSec);
        setDone(true);
        if (who === 'minh' && pendingAnRef.current) {
          pendingAnRef.current = false;
          playDialogueVoice('an');
        }
        return;
      }
      setTime(elapsed);
      rafRef.current = window.requestAnimationFrame(tickMutedFallback);
    };
    rafRef.current = window.requestAnimationFrame(tickMutedFallback);
  }, [isMuted, playDialogueVoice, stopDialoguePlayback]);

  // Trigger voice milestones once each when crossing scroll thresholds
  useEffect(() => {
    if (!isActive) return;

    if (minhBubbleShown && !triggeredMinhRef.current) {
      triggeredMinhRef.current = true;
      playDialogueVoice('minh');
    }

    if (anBubbleShown && !triggeredAnRef.current) {
      triggeredAnRef.current = true;
      if (playingVoiceRef.current === 'minh') {
        pendingAnRef.current = true;
      } else {
        playDialogueVoice('an');
      }
    }
  }, [isActive, minhBubbleShown, anBubbleShown, playDialogueVoice]);

  // Register active dialogue voice for BGM ducking
  useEffect(() => {
    if (!isDialogueAudioPlaying) return;
    return registerVoiceoverActive();
  }, [isDialogueAudioPlaying, registerVoiceoverActive]);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-comic-track">
        <section
          className={`ch2-comic-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-5"
        >
          <h2 id="heading-ch2-2-5" className="sr-only">
            Chiếc xe tải quân sự sa lầy và lời kêu gọi hợp sức đẩy xe
          </h2>

          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />

          {/* Beat 0 (2.5): Truck approaching */}
          <img
            src={assetUrl('assets/images/ch2-comic-2-5-0.png')}
            alt="Chiếc xe tải quân sự phủ lá ngụy trang trờ tới từ dốc cao"
            className="ch2-comic-frame"
            style={{
              opacity: 1,
              transform: `scale(${frame0Scale.toFixed(4)})`,
            }}
          />

          {/* Beat 1 (2.5.1): Wheel stuck in mud */}
          <img
            src={assetUrl('assets/images/ch2-comic-2-5-1.png')}
            alt="Bánh sau xe tải sa sụp xuống vũng đất mềm lầy lội"
            className="ch2-comic-frame"
            style={{
              opacity: frame1Opacity,
            }}
          />

          {/* Beat 2..4 (2.5.2 -> 2.5.4): Close-up scene + characters + bubbles */}
          <div
            className="ch2-comic-frame ch2-comic-close-stage"
            style={{
              opacity: closeStageOpacity,
            }}
          >
            <img
              src={assetUrl('assets/images/ch2-comic-2-5-2-bg.png')}
              alt="Gần đầu xe tải quân sự trong đêm mưa"
              className="ch2-comic-close-bg"
            />
            <img
              src={assetUrl('assets/images/ch2-comic-2-5-2-char.png')}
              alt="Thanh niên xung phong tiến lại gần chiếc xe tải"
              className="ch2-comic-close-right-char"
            />

            <img
              src={assetUrl('assets/images/ch2-comic-2-5-3-minh.png')}
              alt="Cậu lái xe Minh thò đầu qua cửa kính"
              className="ch2-comic-cutout-minh"
              style={{
                opacity: minhEnterP,
                transform: `translate3d(${((1 - minhEnterP) * -40).toFixed(1)}px, 0, 0)`,
              }}
            />

            <img
              src={assetUrl('assets/images/ch2-comic-2-5-4-an.png')}
              alt="O An gọi đồng đội tới giúp đẩy xe"
              className="ch2-comic-cutout-an"
              style={{
                opacity: anEnterP,
                transform: `translate3d(${((1 - anEnterP) * 40).toFixed(1)}px, 0, 0)`,
              }}
            />

            <div className={`ch2-comic-bubble ch2-comic-bubble--minh ${minhBubbleShown ? 'is-shown' : ''}`}>
              <TimedTypewriterText
                cues={CH2_2_3_MINH_BUBBLE_CUES}
                currentTimeSec={minhBubbleShown ? minhTimeSec : 0}
                isComplete={minhDone}
                className="ch2-bubble-text ch2-bubble-text--comic"
              />
            </div>

            <div className={`ch2-comic-bubble ch2-comic-bubble--an ${anBubbleShown ? 'is-shown' : ''}`}>
              <TimedTypewriterText
                cues={CH2_2_3_AN_BUBBLE_CUES}
                currentTimeSec={anBubbleShown ? anTimeSec : 0}
                isComplete={anDone}
                className="ch2-bubble-text ch2-bubble-text--comic"
              />
            </div>
          </div>

          {/* Top-right narrative box visible during Beats 0..1 */}
          <div
            className="ch2-comic-narrative-card"
            style={{
              opacity: narrativeOpacity,
            }}
          >
            <TimedTypewriterText
              cues={CH2_2_2B_CUES}
              currentTimeSec={narrateTimeSec}
              isComplete={narrateDone || progress >= 0.36}
              className="ch2-comic-narrative"
            />
          </div>

          <p className="ch3-scroll-cue ch2-comic-cue" aria-hidden="true">
            Cuộn để xem từng khung truyện ({beat + 1} / 5) ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 7: 2.6. -> 2.6.1 Meet Minh & An (Sequential Scroll + Queued Dialogue Audio) ==================== */
type MeetVoiceKey = 'minh1' | 'an' | 'minh2';

const MEET_VOICES: Record<
  MeetVoiceKey,
  { src: string; clipStart: number; durationSec: number }
> = {
  minh1: { src: 'assets/audio/ch2-2-4-minh-intro.m4a', clipStart: 0, durationSec: 5.0 },
  an: { src: 'assets/audio/ch2-2-4-an-name.m4a', clipStart: 0.8, durationSec: 5.7 },
  minh2: { src: 'assets/audio/ch2-2-4-minh-promise.m4a', clipStart: 0, durationSec: 2.35 },
};

interface SceneCh2MeetCharactersProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2MeetCharacters({ scrollRef, isActive }: SceneCh2MeetCharactersProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const {
    isMuted,
    isAutoplayBlocked,
    reportAutoplayBlocked,
    registerVoiceoverActive,
  } = useAudioSettings();

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  // 5 sequential scroll-controlled stages (smooth & reversible on scroll up)
  const narrativeP = easeOut(clamp01((p + 0.06) / 0.22));
  const enterP = easeOut(clamp01((p - 0.14) / 0.22));
  const charOpacity = clamp01(enterP * 1.4);
  const showMinhBubble = p >= 0.38;
  const showAnBubble = p >= 0.6;
  const showPromiseBeat = p >= 0.8;

  // Narrator plays until user scrolls into Minh's first dialogue milestone
  const [narrationEndedByScroll, setNarrationEndedByScroll] = useState(false);
  useEffect(() => {
    if (!isActive) {
      setNarrationEndedByScroll(false);
    } else if (progress >= 0.38) {
      setNarrationEndedByScroll(true);
    }
  }, [isActive, progress]);

  const { stepTimeSec: narrateTimeSec, isDone: narrateDone } = useSyncedTimeline(CH2_2_5_2_STEPS, {
    isActive: isActive && !narrationEndedByScroll && progress < 0.38,
  });

  // Non-overlapping sequential dialogue audio queue: minh1 -> an -> minh2
  const [voiceTimes, setVoiceTimes] = useState<Record<MeetVoiceKey, number>>({
    minh1: 0,
    an: 0,
    minh2: 0,
  });
  const [voiceDone, setVoiceDone] = useState<Record<MeetVoiceKey, boolean>>({
    minh1: false,
    an: false,
    minh2: false,
  });
  const [isDialogueAudioPlaying, setIsDialogueAudioPlaying] = useState(false);

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;
  const isAutoplayBlockedRef = useRef(isAutoplayBlocked);
  isAutoplayBlockedRef.current = isAutoplayBlocked;
  const isActiveRef = useRef(isActive);
  isActiveRef.current = isActive;

  const triggeredRef = useRef<Record<MeetVoiceKey, boolean>>({
    minh1: false,
    an: false,
    minh2: false,
  });
  const queueRef = useRef<MeetVoiceKey[]>([]);
  const playingRef = useRef<'none' | MeetVoiceKey>('none');
  const elapsedRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef(0);
  const fallbackAnchorRef = useRef(0);

  const stopDialogueAudio = useCallback(() => {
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
    playingRef.current = 'none';
    setIsDialogueAudioPlaying(false);
  }, []);

  const playVoice = useCallback(
    (key: MeetVoiceKey) => {
      if (!isActiveRef.current) return;
      stopDialogueAudio();

      const spec = MEET_VOICES[key];
      playingRef.current = key;
      elapsedRef.current = 0;
      setVoiceTimes((prev) => ({ ...prev, [key]: 0 }));

      const finishVoice = () => {
        if (!isActiveRef.current) return;
        stopDialogueAudio();
        setVoiceTimes((prev) => ({ ...prev, [key]: spec.durationSec }));
        setVoiceDone((prev) => ({ ...prev, [key]: true }));
        const nextKey = queueRef.current.shift();
        if (nextKey) {
          playVoice(nextKey);
        }
      };

      const startFallbackFrom = (offsetSec: number) => {
        if (!isActiveRef.current || playingRef.current !== key) return;
        setIsDialogueAudioPlaying(false);
        fallbackAnchorRef.current = performance.now() - offsetSec * 1000;
        const tick = () => {
          if (!isActiveRef.current || playingRef.current !== key) return;
          const elapsed = Math.max(0, (performance.now() - fallbackAnchorRef.current) / 1000);
          elapsedRef.current = elapsed;
          if (elapsed >= spec.durationSec) {
            finishVoice();
            return;
          }
          setVoiceTimes((prev) => ({ ...prev, [key]: elapsed }));
          rafRef.current = window.requestAnimationFrame(tick);
        };
        rafRef.current = window.requestAnimationFrame(tick);
      };

      if (!isMutedRef.current && !isAutoplayBlockedRef.current) {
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
          const relTime = Math.max(0, audio.currentTime - spec.clipStart);
          elapsedRef.current = relTime;
          if (audio.ended) {
            finishVoice();
            return;
          }
          setVoiceTimes((prev) => ({ ...prev, [key]: relTime }));
          rafRef.current = window.requestAnimationFrame(tickAudio);
        };

        const beginPlayback = () => {
          if (!isActiveRef.current || audioRef.current !== audio) return;
          if (spec.clipStart > 0) {
            try {
              audio.currentTime = spec.clipStart;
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
              setIsDialogueAudioPlaying(true);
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

        audio.addEventListener('ended', finishVoice, { once: true });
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
    [reportAutoplayBlocked, stopDialogueAudio],
  );

  // Reset all dialogue state when leaving the scene / unmounting
  useEffect(() => {
    if (!isActive) {
      stopDialogueAudio();
      triggeredRef.current = { minh1: false, an: false, minh2: false };
      queueRef.current = [];
      elapsedRef.current = 0;
      setVoiceTimes({ minh1: 0, an: 0, minh2: 0 });
      setVoiceDone({ minh1: false, an: false, minh2: false });
    }
    return () => {
      stopDialogueAudio();
    };
  }, [isActive, stopDialogueAudio]);

  // If muted mid-speech, stop audio smoothly and continue fallback timer from current offset
  useEffect(() => {
    if (!isMuted || !audioRef.current) return;
    const key = playingRef.current;
    if (key === 'none') return;

    const offsetSoFar = elapsedRef.current;
    const spec = MEET_VOICES[key];
    const audio = audioRef.current;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    audioRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setIsDialogueAudioPlaying(false);
    fallbackAnchorRef.current = performance.now() - offsetSoFar * 1000;

    const tickMutedFallback = () => {
      if (!isActiveRef.current || playingRef.current !== key) return;
      const elapsed = Math.max(0, (performance.now() - fallbackAnchorRef.current) / 1000);
      elapsedRef.current = elapsed;
      if (elapsed >= spec.durationSec) {
        stopDialogueAudio();
        setVoiceTimes((prev) => ({ ...prev, [key]: spec.durationSec }));
        setVoiceDone((prev) => ({ ...prev, [key]: true }));
        const nextKey = queueRef.current.shift();
        if (nextKey) {
          playVoice(nextKey);
        }
        return;
      }
      setVoiceTimes((prev) => ({ ...prev, [key]: elapsed }));
      rafRef.current = window.requestAnimationFrame(tickMutedFallback);
    };
    rafRef.current = window.requestAnimationFrame(tickMutedFallback);
  }, [isMuted, playVoice, stopDialogueAudio]);

  // Queue each character voice once when its scroll milestone is reached
  useEffect(() => {
    if (!isActive) return;

    const enqueue = (key: MeetVoiceKey) => {
      if (triggeredRef.current[key]) return;
      triggeredRef.current[key] = true;
      if (playingRef.current === 'none') {
        playVoice(key);
      } else {
        queueRef.current.push(key);
      }
    };

    if (showMinhBubble) enqueue('minh1');
    if (showAnBubble) enqueue('an');
    if (showPromiseBeat) enqueue('minh2');
  }, [isActive, showMinhBubble, showAnBubble, showPromiseBeat, playVoice]);

  // Duck BGM while dialogue voice is playing
  useEffect(() => {
    if (!isDialogueAudioPlaying) return;
    return registerVoiceoverActive();
  }, [isDialogueAudioPlaying, registerVoiceoverActive]);

  const cueStep = showPromiseBeat ? 3 : showAnBubble ? 2 : showMinhBubble ? 1 : 0;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-meet-track">
        <section
          className={`ch2-meet-parallax-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-6"
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-bg-wash-warm.png')}
            alt=""
            aria-hidden="true"
            className="ch2-wash-layer ch2-wash-layer--warm"
          />

          <h2 id="heading-ch2-2-6" className="sr-only">
            Hợp sức cứu xe và cuộc làm quen giữa Minh và An
          </h2>

          <div
            className="ch2-meet-top-narrative"
            style={{
              opacity: narrativeP,
              transform: `translate3d(0, ${((1 - narrativeP) * 14).toFixed(1)}px, 0)`,
            }}
          >
            <TimedTypewriterText
              cues={CH2_2_3_NARRATE_CUES}
              currentTimeSec={narrateTimeSec}
              isComplete={narrateDone || p >= 0.3}
              className="ch2-editorial-copy ch2-editorial-copy--wide"
            />
          </div>

          <div className="ch2-meet-duet-stage">
            <div
              className="ch2-meet-side ch2-meet-side--left"
              style={{
                opacity: charOpacity,
                transform: `translate3d(${((1 - enterP) * -140).toFixed(1)}px, 0, 0)`,
              }}
            >
              <div className={`ch2-bubble-card ch2-meet-speech ${showMinhBubble ? 'is-shown' : ''}`}>
                {showPromiseBeat ? (
                  <TimedTypewriterText
                    cues={CH2_2_4_MINH_2_CUES}
                    currentTimeSec={voiceTimes.minh2}
                    isComplete={voiceDone.minh2}
                    className="ch2-bubble-text ch2-bubble-text--comic"
                  />
                ) : (
                  <TimedTypewriterText
                    cues={CH2_2_4_MINH_1_CUES}
                    currentTimeSec={showMinhBubble ? voiceTimes.minh1 : 0}
                    isComplete={voiceDone.minh1}
                    className="ch2-bubble-text ch2-bubble-text--comic"
                  />
                )}
              </div>
              <img
                src={assetUrl('assets/images/ch2-char-minh.png')}
                alt="Minh - anh bộ đội lái xe"
                className="ch2-duet-char-img ch2-duet-char-img--minh"
              />
            </div>

            <div
              className="ch2-meet-side ch2-meet-side--right"
              style={{
                opacity: charOpacity,
                transform: `translate3d(${((1 - enterP) * 140).toFixed(1)}px, 0, 0)`,
              }}
            >
              <div className={`ch2-bubble-card ch2-meet-speech ${showAnBubble ? 'is-shown' : ''}`}>
                <TimedTypewriterText
                  cues={CH2_2_4_AN_CUES}
                  currentTimeSec={showAnBubble ? voiceTimes.an : 0}
                  isComplete={voiceDone.an}
                  className="ch2-bubble-text ch2-bubble-text--comic"
                />
              </div>
              <img
                src={assetUrl('assets/images/ch2-char-an.png')}
                alt="O An - nữ thanh niên xung phong"
                className="ch2-duet-char-img ch2-duet-char-img--an"
              />
            </div>
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để xem lần lượt lời thoại ({cueStep} / 3) ↓
          </p>
        </section>
      </div>
    </div>
  );
}
