import { useRef } from 'react';
import {
  CH2_2_2B_CUES,
  CH2_2_3_AN_BUBBLE_CUES,
  CH2_2_3_MINH_BUBBLE_CUES,
  CH2_2_3_NARRATE_CUES,
  CH2_2_4_AN_CUES,
  CH2_2_4_MINH_1_CUES,
  CH2_2_4_MINH_2_CUES,
  CH2_2_5_COMIC_STEPS,
  CH2_2_6_MEET_STEPS,
} from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 6: 2.5 -> 2.5.4 5-Beat Smooth Scroll Comic ==================== */
interface SceneCh2TruckComicProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2TruckComic({ scrollRef, isActive }: SceneCh2TruckComicProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_5_COMIC_STEPS, {
    isActive,
  });

  const beat = Math.min(4, Math.floor(progress * 5));

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-comic-track">
        <section
          className={`ch2-comic-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-5"
          onClick={skipToEnd}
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
            className={`ch2-comic-frame ${beat === 0 ? 'is-shown' : ''}`}
          />

          {/* Beat 1 (2.5.1): Wheel stuck in mud */}
          <img
            src={assetUrl('assets/images/ch2-comic-2-5-1.png')}
            alt="Bánh sau xe tải sa sụp xuống vũng đất mềm lầy lội"
            className={`ch2-comic-frame ${beat === 1 ? 'is-shown' : ''}`}
          />

          {/* Beat 2..4 (2.5.2 -> 2.5.4): Close-up scene + characters + bubbles */}
          <div className={`ch2-comic-frame ch2-comic-close-stage ${beat >= 2 ? 'is-shown' : ''}`}>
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
              className={`ch2-comic-cutout-minh ${beat >= 3 ? 'is-shown' : ''}`}
            />

            <img
              src={assetUrl('assets/images/ch2-comic-2-5-4-an.png')}
              alt="O An gọi đồng đội tới giúp đẩy xe"
              className={`ch2-comic-cutout-an ${beat >= 4 ? 'is-shown' : ''}`}
            />

            <div className={`ch2-comic-bubble ch2-comic-bubble--minh ${beat >= 3 ? 'is-shown' : ''}`}>
              <TimedTypewriterText
                cues={CH2_2_3_MINH_BUBBLE_CUES}
                currentTimeSec={beat >= 3 ? (stepIndex === 1 ? stepTimeSec : 999) : 0}
                isComplete={isDone || beat >= 3}
                className="ch2-bubble-text ch2-bubble-text--comic"
              />
            </div>

            <div className={`ch2-comic-bubble ch2-comic-bubble--an ${beat >= 4 ? 'is-shown' : ''}`}>
              <TimedTypewriterText
                cues={CH2_2_3_AN_BUBBLE_CUES}
                currentTimeSec={beat >= 4 ? (stepIndex === 2 ? stepTimeSec : 999) : 0}
                isComplete={isDone || beat >= 4}
                className="ch2-bubble-text ch2-bubble-text--comic"
              />
            </div>
          </div>

          {/* Top-right narrative box visible during Beats 0..1 */}
          <div className={`ch2-comic-narrative-card ${beat <= 1 ? 'is-shown' : ''}`}>
            <TimedTypewriterText
              cues={CH2_2_2B_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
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

/* ==================== Scene 7: 2.6. -> 2.6.1 Meet Minh & An (Side-Inward Parallax) ==================== */
interface SceneCh2MeetCharactersProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2MeetCharacters({ scrollRef, isActive }: SceneCh2MeetCharactersProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_6_MEET_STEPS, {
    isActive,
  });

  const enterP = Math.min(1, Math.max(0, (progress - 0.08) / 0.36));
  const narrativeDone = isDone || stepIndex >= 1;
  const charsEntered = narrativeDone || enterP > 0.15;
  const effectiveEnter = charsEntered ? Math.max(enterP, narrativeDone ? 1 : 0) : 0;
  const showMinhBubble = narrativeDone;
  const showAnBubble = isDone || stepIndex >= 2;
  const showPromiseBeat = isDone || stepIndex >= 3 || (narrativeDone && progress >= 0.62);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-meet-track">
        <section
          className={`ch2-meet-parallax-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-6"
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

          <h2 id="heading-ch2-2-6" className="sr-only">
            Hợp sức cứu xe và cuộc làm quen giữa Minh và An
          </h2>

          <div className="ch2-meet-top-narrative">
            <TimedTypewriterText
              cues={CH2_2_3_NARRATE_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-editorial-copy ch2-editorial-copy--wide"
            />
          </div>

          <div className="ch2-meet-duet-stage">
            <div
              className="ch2-meet-side ch2-meet-side--left"
              style={{
                opacity: 0.85 + effectiveEnter * 0.15,
                transform: `translate3d(${(1 - effectiveEnter) * -90}px, 0, 0)`,
              }}
            >
              <div className={`ch2-bubble-card ch2-meet-speech ${showMinhBubble ? 'is-shown' : ''}`}>
                {showPromiseBeat ? (
                  <TimedTypewriterText
                    cues={CH2_2_4_MINH_2_CUES}
                    currentTimeSec={
                      stepIndex === 3
                        ? stepTimeSec
                        : isDone || (narrativeDone && progress >= 0.62)
                          ? 999
                          : 0
                    }
                    isComplete={isDone || (narrativeDone && progress >= 0.62)}
                    className="ch2-bubble-text ch2-bubble-text--comic"
                  />
                ) : (
                  <TimedTypewriterText
                    cues={CH2_2_4_MINH_1_CUES}
                    currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
                    isComplete={isDone || stepIndex > 1}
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
                opacity: 0.85 + effectiveEnter * 0.15,
                transform: `translate3d(${(1 - effectiveEnter) * 90}px, 0, 0)`,
              }}
            >
              <div className={`ch2-bubble-card ch2-meet-speech ${showAnBubble ? 'is-shown' : ''}`}>
                <TimedTypewriterText
                  cues={CH2_2_4_AN_CUES}
                  currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
                  isComplete={isDone || stepIndex > 2}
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
            {narrativeDone
              ? `Cuộn để xem lời hẹn của Minh (${showPromiseBeat ? '2 / 2' : '1 / 2'}) ↓`
              : 'Đang chạy lời dẫn — chạm màn hình nếu muốn xem nhanh tin nhắn'}
          </p>
        </section>
      </div>
    </div>
  );
}
