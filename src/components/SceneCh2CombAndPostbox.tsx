import { useEffect, useRef } from 'react';
import {
  CH2_2_11_CLOSING_STEPS,
  CH2_2_5_AN_CUES,
  CH2_2_5_INTRO_CUES,
  CH2_2_5_MINH_CUES,
  CH2_2_5_OUTRO_CUES,
  CH2_2_6_0_STEPS,
  CH2_2_6_AN_CUES,
  CH2_2_6_INTRO_CUES,
  CH2_2_6_MINH_CUES,
  CH2_2_6_NO_STAMP_CUES,
  CH2_2_7_0_STEPS,
  CH2_2_7_CUES,
} from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import {
  useQueuedDialogueAudio,
  type QueuedVoiceClip,
} from '../hooks/useQueuedDialogueAudio';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

type CombVoiceKey = 'minh' | 'an' | 'outro';
const COMB_VOICES: Record<CombVoiceKey, QueuedVoiceClip> = {
  minh: { src: 'assets/audio/ch2-2-5-minh-comb.m4a', durationSec: 2.25 },
  an: { src: 'assets/audio/ch2-2-5-an-tease.m4a', clipStart: 0.7, durationSec: 2.4 },
  outro: {
    src: 'assets/audio/ch2-2-5-comb-pocket.m4a',
    clipStart: 1.0,
    clipEnd: 11.4,
    durationSec: 10.4,
  },
};

type PostboxVoiceKey = 'an1' | 'minh' | 'an2';
const POSTBOX_VOICES: Record<PostboxVoiceKey, QueuedVoiceClip> = {
  an1: { src: 'assets/audio/ch2-2-6-an-postbox.m4a', clipStart: 0.5, durationSec: 5.0 },
  minh: { src: 'assets/audio/ch2-2-6-minh-postbox.m4a', durationSec: 2.1 },
  an2: { src: 'assets/audio/ch2-2-6-no-stamp.m4a', clipStart: 0.5, durationSec: 4.2 },
};

/* ==================== Scene 9: 2.8 -> 2.8.1 Aluminum Comb Exchange (Sequential Scroll + Queued Audio) ==================== */
interface SceneCh2CombExchangeProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2CombExchange({ scrollRef, isActive }: SceneCh2CombExchangeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  // 5 sequential scroll-controlled stages (reversible on scroll up)
  const narrativeP = easeOut(clamp01((p + 0.06) / 0.22));
  const handsP = easeOut(clamp01((p - 0.12) / 0.22));
  const handsOpacity = clamp01(handsP * 1.45);
  const showMinhBubble = p >= 0.36;
  const showAnBubble = p >= 0.58;
  const showOutro = p >= 0.78;

  // Narrator plays until user scrolls into Minh's dialogue milestone
  const { stepTimeSec: narrateTimeSec, isDone: narrateDone } = useSyncedTimeline(
    CH2_2_6_0_STEPS,
    { isActive: isActive && progress < 0.36 },
  );

  // Queued sequential dialogue audio: minh -> an -> outro
  const { times, done, enqueue } = useQueuedDialogueAudio(COMB_VOICES, isActive);

  useEffect(() => {
    if (!isActive) return;
    if (showMinhBubble) enqueue('minh');
    if (showAnBubble) enqueue('an');
    if (showOutro) enqueue('outro');
  }, [isActive, showMinhBubble, showAnBubble, showOutro, enqueue]);

  const cueStep = showOutro ? 3 : showAnBubble ? 2 : showMinhBubble ? 1 : 0;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-comb-track">
        <section
          className={`ch2-comb-parallax-sticky ${isActive ? 'is-scene-entered' : ''} ${
            showOutro ? 'is-outro-shown' : ''
          }`}
          aria-labelledby="heading-ch2-2-8"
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

          <h2 id="heading-ch2-2-8" className="sr-only">
            Minh tặng An chiếc lược nhôm làm từ mảnh xác máy bay
          </h2>

          <div
            className="ch2-comb-top-narrative"
            style={{
              opacity: narrativeP,
              transform: `translate3d(0, ${((1 - narrativeP) * 14).toFixed(1)}px, 0)`,
            }}
          >
            <TimedTypewriterText
              cues={CH2_2_5_INTRO_CUES}
              currentTimeSec={narrateTimeSec}
              isComplete={narrateDone || p >= 0.3}
              className="ch2-editorial-copy ch2-editorial-copy--wide"
            />
          </div>

          <div className="ch2-comb-hands-stage">
            <div
              className="ch2-comb-col ch2-comb-col--left"
              style={{
                opacity: handsOpacity,
                transform: `translate3d(${((1 - handsP) * -120).toFixed(1)}px, 0, 0)`,
              }}
            >
              <div className={`ch2-bubble-card ch2-comb-speech ${showMinhBubble ? 'is-shown' : ''}`}>
                <TimedTypewriterText
                  cues={CH2_2_5_MINH_CUES}
                  currentTimeSec={showMinhBubble ? times.minh : 0}
                  isComplete={done.minh}
                  className="ch2-bubble-text ch2-bubble-text--comic"
                />
              </div>
              <img
                src={assetUrl('assets/images/ch2-comb-hand-left.png')}
                alt="Bàn tay Minh trao chiếc lược nhôm nhỏ"
                className="ch2-comb-hand-img"
              />
            </div>

            <div
              className="ch2-comb-col ch2-comb-col--right"
              style={{
                opacity: handsOpacity,
                transform: `translate3d(${((1 - handsP) * 120).toFixed(1)}px, 0, 0)`,
              }}
            >
              <div className={`ch2-bubble-card ch2-comb-speech ${showAnBubble ? 'is-shown' : ''}`}>
                <TimedTypewriterText
                  cues={CH2_2_5_AN_CUES}
                  currentTimeSec={showAnBubble ? times.an : 0}
                  isComplete={done.an}
                  className="ch2-bubble-text ch2-bubble-text--comic"
                />
              </div>
              <img
                src={assetUrl('assets/images/ch2-comb-hand-right.png')}
                alt="An đón nhận chiếc lược và cất vào túi áo"
                className="ch2-comb-hand-img"
              />
            </div>
          </div>

          <div className="ch2-comb-outro-box">
            <TimedTypewriterText
              cues={CH2_2_5_OUTRO_CUES}
              currentTimeSec={showOutro ? times.outro : 0}
              isComplete={done.outro}
              className="ch2-editorial-copy ch2-editorial-copy--center"
            />
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để xem lần lượt ({cueStep} / 3) ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 11: 2.10 -> 2.10.1 Rock Postbox Meet (3 Sequential Bubbles + Queued Audio) ==================== */
interface SceneCh2PostboxMeetProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2PostboxMeet({ scrollRef, isActive }: SceneCh2PostboxMeetProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  // Stage 1: Lời dẫn phía trên Fade In
  const narrativeP = easeOut(clamp01((p + 0.05) / 0.25));
  // Stage 2: An từ mép trái & Minh từ mép phải trượt đồng thời vào trung tâm
  const charEnterP = easeOut(clamp01((p - 0.16) / 0.32));
  const charOpacity = clamp01(charEnterP * 1.45);
  // Stage 3: Bong bóng thoại thuần theo cuộn chuột (đảo ngược mượt khi cuộn lên)
  const showBubble1 = p >= 0.5;
  const showBubble2 = p >= 0.68;
  const showBubble3 = p >= 0.84;

  // Narrator plays until user scrolls into An's first dialogue milestone
  const { stepTimeSec: narrateTimeSec, isDone: narrateDone } = useSyncedTimeline(
    CH2_2_7_0_STEPS,
    { isActive: isActive && progress < 0.5 },
  );

  // Queued sequential dialogue audio: an1 -> minh -> an2
  const { times, done, enqueue } = useQueuedDialogueAudio(POSTBOX_VOICES, isActive);

  useEffect(() => {
    if (!isActive) return;
    if (showBubble1) enqueue('an1');
    if (showBubble2) enqueue('minh');
    if (showBubble3) enqueue('an2');
  }, [isActive, showBubble1, showBubble2, showBubble3, enqueue]);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-postbox-meet-track">
        <section
          className={`ch2-postbox-meet-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-10"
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

          <h2 id="heading-ch2-2-10" className="sr-only">
            An chỉ cho Minh hốc đá bên bụi mua và đặt tên bưu điện riêng
          </h2>

          <div
            className="ch2-postbox-top-narrative"
            style={{
              opacity: narrativeP,
              transform: `translate3d(0, ${((1 - narrativeP) * 14).toFixed(1)}px, 0)`,
            }}
          >
            <TimedTypewriterText
              cues={CH2_2_6_INTRO_CUES}
              currentTimeSec={narrateTimeSec}
              isComplete={narrateDone || p >= 0.4}
              className="ch2-editorial-copy ch2-editorial-copy--wide"
            />
          </div>

          <img
            src={assetUrl('assets/images/ch2-rock-crevice.png')}
            alt="Hốc đá nhỏ bên bụi mua ven đường"
            className="ch2-postbox-crevice-img"
          />

          <div className="ch2-postbox-duet-stage">
            <div
              className="ch2-postbox-char-col ch2-postbox-char-col--an"
              style={{
                opacity: charOpacity,
                transform: `translate3d(${((1 - charEnterP) * -42).toFixed(2)}vw, 0, 0)`,
              }}
            >
              <div className={`ch2-postbox-bubble ch2-postbox-bubble--an ${showBubble1 ? 'is-shown' : ''}`}>
                <div className="ch2-postbox-bubble-art" aria-hidden="true">
                  <img src={assetUrl('assets/images/bubble-right.png')} alt="" />
                </div>
                {showBubble3 ? (
                  <TimedTypewriterText
                    cues={CH2_2_6_NO_STAMP_CUES}
                    currentTimeSec={times.an2}
                    isComplete={done.an2}
                    className="ch2-postbox-bubble-text"
                  />
                ) : (
                  <TimedTypewriterText
                    cues={CH2_2_6_AN_CUES}
                    currentTimeSec={showBubble1 ? times.an1 : 0}
                    isComplete={done.an1}
                    className="ch2-postbox-bubble-text"
                  />
                )}
              </div>
              <img
                src={assetUrl('assets/images/ch2-char-an.png')}
                alt="An chỉ về phía hốc đá"
                className="ch2-postbox-an-flipped"
              />
            </div>

            <div
              className="ch2-postbox-char-col ch2-postbox-char-col--minh"
              style={{
                opacity: charOpacity,
                transform: `translate3d(${((1 - charEnterP) * 42).toFixed(2)}vw, 0, 0)`,
              }}
            >
              <div className={`ch2-postbox-bubble ch2-postbox-bubble--minh ${showBubble2 ? 'is-shown' : ''}`}>
                <div className="ch2-postbox-bubble-art ch2-postbox-bubble-art--flipped" aria-hidden="true">
                  <img src={assetUrl('assets/images/bubble-right.png')} alt="" />
                </div>
                <TimedTypewriterText
                  cues={CH2_2_6_MINH_CUES}
                  currentTimeSec={showBubble2 ? times.minh : 0}
                  isComplete={done.minh}
                  className="ch2-postbox-bubble-text"
                />
              </div>
              <img
                src={assetUrl('assets/images/ch2-char-minh.png')}
                alt="Minh nhìn hốc đá và bật cười"
                className="ch2-postbox-minh-flipped"
              />
            </div>
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để xem cuộc trò chuyện ({showBubble3 ? '3 / 3' : showBubble2 ? '2 / 3' : showBubble1 ? '1 / 3' : '0 / 3'}) ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 12: 2.11 Two-Sided Inward Closing (-> Dip to Black to Ch3) ==================== */
interface SceneCh2ClosingSplitProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2ClosingSplit({ scrollRef, isActive }: SceneCh2ClosingSplitProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepTimeSec, isDone } = useSyncedTimeline(CH2_2_11_CLOSING_STEPS, {
    isActive,
  });

  const rawEase = Math.min(1, Math.max(0, progress / 0.55));
  const easeP = 1 - (1 - rawEase) ** 2;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-closing-track">
        <section
          className={`ch2-closing-split-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-11"
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-map-base.png')}
            alt=""
            aria-hidden="true"
            className="ch2-closing-map-wash"
          />

          <h2 id="heading-ch2-2-11" className="sr-only">
            Lời kết Chương 2 — Bưu điện kỳ lạ của tuổi hai mươi
          </h2>

          <div
            className="ch2-closing-left-rock"
            style={{
              opacity: 0.35 + easeP * 0.65,
              transform: `translate3d(${(1 - easeP) * -110}px, 0, 0)`,
            }}
          >
            <img
              src={assetUrl('assets/images/ch2-rock-crevice.png')}
              alt="Hốc đá bên bụi mua — Bưu điện riêng giữa tuyến lửa Truông Bồn"
              className="ch2-closing-rock-img"
            />
          </div>

          <div
            className="ch2-closing-right-card"
            style={{
              opacity: 0.35 + easeP * 0.65,
              transform: `translate3d(${(1 - easeP) * 110}px, 0, 0)`,
            }}
          >
            <img
              src={assetUrl('assets/images/ch2-paper-strip.png')}
              alt=""
              aria-hidden="true"
              className="ch2-closing-strip-bg"
            />
            <div className="ch2-closing-right-inner">
              <TimedTypewriterText
                cues={CH2_2_7_CUES}
                currentTimeSec={stepTimeSec}
                isComplete={isDone || progress >= 0.72}
                className="ch2-closing-quote ch2-closing-quote--split"
              />
            </div>
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn xuống để tiếp tục ↓
          </p>
        </section>
      </div>
    </div>
  );
}
