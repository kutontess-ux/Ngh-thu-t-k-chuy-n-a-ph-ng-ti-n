import { useEffect, useRef, useState } from 'react';
import {
  CH2_2_10_POSTBOX_STEPS,
  CH2_2_11_CLOSING_STEPS,
  CH2_2_5_AN_CUES,
  CH2_2_5_INTRO_CUES,
  CH2_2_5_MINH_CUES,
  CH2_2_5_OUTRO_CUES,
  CH2_2_6_AN_CUES,
  CH2_2_6_INTRO_CUES,
  CH2_2_6_MINH_CUES,
  CH2_2_6_NO_STAMP_CUES,
  CH2_2_7_CUES,
  CH2_2_8_COMB_STEPS,
} from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 9: 2.8 -> 2.8.1 Aluminum Comb Exchange (Side-Inward Parallax) ==================== */
interface SceneCh2CombExchangeProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2CombExchange({ scrollRef, isActive }: SceneCh2CombExchangeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [hasScrolledDown, setHasScrolledDown] = useState(false);
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_8_COMB_STEPS, {
    isActive,
  });

  useEffect(() => {
    if (!isActive) {
      setHasScrolledDown(false);
      return;
    }
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      if (el.scrollTop > 20) {
        setHasScrolledDown(true);
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [isActive, scrollRef]);

  // Hiện lần lượt: lời dẫn → bóng thoại Minh → bóng thoại An → đoạn kết
  const showMinhBubble = isDone || stepIndex >= 1 || hasScrolledDown;
  const showAnBubble = isDone || stepIndex >= 2 || hasScrolledDown;
  const showOutro = isDone || stepIndex >= 3 || hasScrolledDown;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-comb-track">
        <section
          className={`ch2-comb-parallax-sticky ${isActive ? 'is-scene-entered' : ''} ${
            showOutro ? 'is-outro-shown' : ''
          }`}
          aria-labelledby="heading-ch2-2-8"
          onClick={skipToEnd}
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

          <div className="ch2-comb-top-narrative">
            <TimedTypewriterText
              cues={CH2_2_5_INTRO_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-editorial-copy ch2-editorial-copy--wide"
            />
          </div>

          <div className="ch2-comb-hands-stage">
            <div className="ch2-comb-col ch2-comb-col--left">
              <div className={`ch2-bubble-card ch2-comb-speech ${showMinhBubble ? 'is-shown' : ''}`}>
                <TimedTypewriterText
                  cues={CH2_2_5_MINH_CUES}
                  currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
                  isComplete={isDone || stepIndex > 1 || hasScrolledDown}
                  className="ch2-bubble-text ch2-bubble-text--comic"
                />
              </div>
              <img
                src={assetUrl('assets/images/ch2-comb-hand-left.png')}
                alt="Bàn tay Minh trao chiếc lược nhôm nhỏ"
                className="ch2-comb-hand-img"
              />
            </div>

            <div className="ch2-comb-col ch2-comb-col--right">
              <div className={`ch2-bubble-card ch2-comb-speech ${showAnBubble ? 'is-shown' : ''}`}>
                <TimedTypewriterText
                  cues={CH2_2_5_AN_CUES}
                  currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
                  isComplete={isDone || stepIndex > 2 || hasScrolledDown}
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
              currentTimeSec={stepIndex === 3 ? stepTimeSec : showOutro ? 999 : 0}
              isComplete={isDone || showOutro}
              className="ch2-editorial-copy ch2-editorial-copy--center"
            />
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để tiếp tục ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 11: 2.10 -> 2.10.1 Rock Postbox Meet (3 Sequential Bubbles) ==================== */
interface SceneCh2PostboxMeetProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2PostboxMeet({ scrollRef, isActive }: SceneCh2PostboxMeetProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(
    CH2_2_10_POSTBOX_STEPS,
    { isActive },
  );

  const showBubble1 = isDone || stepIndex >= 1 || progress >= 0.14;
  const showBubble2 = isDone || stepIndex >= 2 || progress >= 0.36;
  const showBubble3 = isDone || stepIndex >= 3 || progress >= 0.64;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-postbox-meet-track">
        <section
          className={`ch2-postbox-meet-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-10"
          onClick={skipToEnd}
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

          <div className="ch2-postbox-top-narrative">
            <TimedTypewriterText
              cues={CH2_2_6_INTRO_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-editorial-copy ch2-editorial-copy--wide"
            />
          </div>

          <div className="ch2-postbox-bubbles-row">
            <div className={`ch2-bubble-card ch2-postbox-slot-left ${showBubble1 ? 'is-shown' : ''}`}>
              {showBubble3 ? (
                <TimedTypewriterText
                  cues={CH2_2_6_NO_STAMP_CUES}
                  currentTimeSec={stepIndex === 3 ? stepTimeSec : 999}
                  isComplete={isDone || progress >= 0.64}
                  className="ch2-bubble-text ch2-bubble-text--comic"
                />
              ) : (
                <TimedTypewriterText
                  cues={CH2_2_6_AN_CUES}
                  currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
                  isComplete={isDone || stepIndex > 1 || progress >= 0.25}
                  className="ch2-bubble-text ch2-bubble-text--comic"
                />
              )}
            </div>

            <div className={`ch2-bubble-card ch2-postbox-slot-right ${showBubble2 ? 'is-shown' : ''}`}>
              <TimedTypewriterText
                cues={CH2_2_6_MINH_CUES}
                currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
                isComplete={isDone || stepIndex > 2 || progress >= 0.48}
                className="ch2-bubble-text ch2-bubble-text--comic"
              />
            </div>
          </div>

          <div
            className="ch2-postbox-visual-row"
            style={{ transform: `translate3d(0, ${(0.5 - progress) * -22}px, 0)` }}
          >
            <img
              src={assetUrl('assets/images/ch2-rock-crevice.png')}
              alt="Hốc đá nhỏ bên bụi mua ven đường"
              className="ch2-postbox-crevice-img"
            />
            <img
              src={assetUrl('assets/images/ch2-char-an.png')}
              alt="An chỉ về phía hốc đá"
              className="ch2-postbox-an-flipped"
            />
            <img
              src={assetUrl('assets/images/ch2-char-minh.png')}
              alt="Minh nhìn hốc đá và bật cười"
              className="ch2-postbox-minh-flipped"
            />
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để nghe hết cuộc trò chuyện ({showBubble3 ? '3 / 3' : showBubble2 ? '2 / 3' : '1 / 3'}) ↓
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
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_11_CLOSING_STEPS, {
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
          onClick={skipToEnd}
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
                isComplete={isDone}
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
