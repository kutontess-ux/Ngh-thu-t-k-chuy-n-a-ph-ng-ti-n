import { useRef } from 'react';
import {
  CH2_2_2A_CUES,
  CH2_2_2A_STEPS,
  CH2_2_4_NARRATE_CUES,
  CH2_2_5_4_STEPS,
} from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 5: 2.4 Night Road Editorial + Counter-Parallax Polaroids ==================== */
interface SceneCh2NightRoadDocsProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2NightRoadDocs({ scrollRef, isActive }: SceneCh2NightRoadDocsProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_2A_STEPS, { isActive });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const easeOut = (t: number) => 1 - (1 - t) ** 3;

  const bgWashY = (0.5 - p) * -28;
  const paperP = easeOut(clamp01((p + 0.08) / 0.34));
  const textP = easeOut(clamp01((p + 0.04) / 0.28));
  const photo1P = easeOut(clamp01((p - 0.18) / 0.34));
  const photo2P = easeOut(clamp01((p - 0.44) / 0.36));

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-editorial-track ch2-editorial-track--paper-reveal">
        <section
          className={`ch2-editorial-sticky ch2-kept-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-4"
          onClick={skipToEnd}
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-bg-wash-soft.png')}
            alt=""
            aria-hidden="true"
            className="ch2-wash-layer ch2-wash-layer--soft"
            style={{
              transform: `translate3d(0, ${bgWashY.toFixed(1)}px, 0) scale(1.04)`,
            }}
          />

          <h2 id="heading-ch2-2-4" className="sr-only">
            Một đêm tháng Bảy sửa đường tại Truông Bồn
          </h2>

          <div className="ch2-kept-collage">
            <div
              className="ch2-kept-narrative-group"
              style={{
                opacity: 0.2 + textP * 0.8,
              }}
            >
              <div className="ch2-kept-strip-wrap" aria-hidden="true">
                <img
                  src={assetUrl('assets/images/ch2-paper-strip.png')}
                  alt=""
                  className="ch2-editorial-strip"
                  style={{
                    opacity: 0.25 + paperP * 0.75,
                    clipPath: `inset(0 ${((1 - paperP) * 100).toFixed(1)}% 0 0)`,
                  }}
                />
              </div>
              <TimedTypewriterText
                cues={CH2_2_2A_CUES}
                currentTimeSec={stepTimeSec}
                isComplete={isDone || p >= 0.45}
                className="ch2-kept-copy ch2-kept-copy--short"
              />
            </div>

            <figure
              className="ch2-kept-polaroid ch2-kept-polaroid--tr"
              style={{
                opacity: photo1P,
                transform: `scale(${(0.9 + photo1P * 0.1).toFixed(4)}) rotate(-7.6deg)`,
              }}
            >
              <img
                src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                alt=""
                aria-hidden="true"
                className="ch2-polaroid-frame-bg"
              />
              <div className="ch2-kept-photo-wrap ch2-kept-photo-wrap--classic">
                <img
                  src={assetUrl('assets/images/ch2-doc-a02-meeting.png')}
                  alt="Bộ đội và thanh niên xung phong họp bàn bảo vệ tuyến đường Truông Bồn"
                />
              </div>
              <figcaption className="ch2-kept-caption ch2-kept-caption--classic">
                Bộ đội và thanh niên xung phong họp bàn bảo vệ tuyến đường Truông Bồn (Nguồn: VnExpress).
              </figcaption>
            </figure>

            <figure
              className="ch2-kept-polaroid ch2-kept-polaroid--bl"
              style={{
                opacity: photo2P,
                transform: `scale(${(0.9 + photo2P * 0.1).toFixed(4)}) rotate(4deg)`,
              }}
            >
              <img
                src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                alt=""
                aria-hidden="true"
                className="ch2-polaroid-frame-bg"
              />
              <div className="ch2-kept-photo-wrap ch2-kept-photo-wrap--classic">
                <img
                  src={assetUrl('assets/images/ch2-doc-a03-bomb-crater.png')}
                  alt="Tiểu đội 2, Đại đội 317 san lấp hố bom tại Truông Bồn tháng 8/1968"
                />
              </div>
              <figcaption className="ch2-kept-caption ch2-kept-caption--classic">
                Tiểu đội 2, Đại đội 317 san lấp hố bom tại Truông Bồn tháng 8/1968 (Nguồn: VnExpress).
              </figcaption>
            </figure>
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn xuống để hé lộ tư liệu ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 8: 2.7 Minh Kept Word + Convoy Polaroids (Parallax) ==================== */
interface SceneCh2MinhKeptWordProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2MinhKeptWord({ scrollRef, isActive }: SceneCh2MinhKeptWordProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepTimeSec, isDone } = useSyncedTimeline(CH2_2_5_4_STEPS, { isActive });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const easeOut = (t: number) => 1 - (1 - t) ** 3;

  const copyP = easeOut(clamp01(p / 0.22));
  const p1 = easeOut(clamp01((p - 0.06) / 0.44));
  const p2 = easeOut(clamp01((p - 0.32) / 0.46));

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-editorial-track ch2-editorial-track--vertical">
        <section
          className={`ch2-editorial-sticky ch2-kept-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-7-editorial"
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-bg-wash-soft.png')}
            alt=""
            aria-hidden="true"
            className="ch2-wash-layer ch2-wash-layer--soft"
          />

          <h2 id="heading-ch2-2-7-editorial" className="sr-only">
            Minh giữ lời trong những chuyến xe sau đó qua tuyến lửa
          </h2>

          <div className="ch2-kept-collage">
            <div
              className="ch2-kept-narrative-group"
              style={{
                opacity: 0.94 + copyP * 0.06,
                transform: `translate3d(0, ${(1 - copyP) * 20 - p * 8}px, 0)`,
              }}
            >
              <div className="ch2-kept-strip-wrap" aria-hidden="true">
                <img
                  src={assetUrl('assets/images/ch2-paper-strip.png')}
                  alt=""
                  className="ch2-editorial-strip"
                />
              </div>
              <TimedTypewriterText
                cues={CH2_2_4_NARRATE_CUES}
                currentTimeSec={stepTimeSec}
                isComplete={isDone || p >= 0.72}
                className="ch2-kept-copy"
              />
            </div>

            <figure
              className="ch2-kept-polaroid ch2-kept-polaroid--tr"
              style={{
                opacity: clamp01(0.12 + p1 * 1.15),
                transform: `translate3d(0, ${(1 - p1) * 140 - p * 12}px, 0) rotate(-6.86deg)`,
              }}
            >
              <img
                src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                alt=""
                aria-hidden="true"
                className="ch2-polaroid-frame-bg"
              />
              <div className="ch2-kept-photo-wrap ch2-kept-photo-wrap--tr">
                <img
                  src={assetUrl('assets/images/ch2-doc-a12-dongloc-truck.png')}
                  alt="Đoàn xe chở hàng ra tiền tuyến qua Ngã ba Đồng Lộc"
                />
              </div>
              <figcaption className="ch2-kept-caption ch2-kept-caption--tr">
                Đoàn xe chở hàng ra tiền tuyến qua Ngã ba Đồng Lộc (Nguồn: VietnamPlus)
              </figcaption>
            </figure>

            <figure
              className="ch2-kept-polaroid ch2-kept-polaroid--bl"
              style={{
                opacity: clamp01(p2 * 1.3),
                transform: `translate3d(0, ${(1 - p2) * 165 - p * 14}px, 0) rotate(5.49deg)`,
              }}
            >
              <img
                src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                alt=""
                aria-hidden="true"
                className="ch2-polaroid-frame-bg"
              />
              <div className="ch2-kept-photo-wrap ch2-kept-photo-wrap--bl">
                <img
                  src={assetUrl('assets/images/ch2-doc-a09-convoy.png')}
                  alt="Đoàn xe vận tải qua vùng đất bị đánh phá tại Hà Tĩnh năm 1968"
                />
              </div>
              <figcaption className="ch2-kept-caption ch2-kept-caption--bl">
                Đoàn xe vận tải qua vùng đất bị đánh phá tại Hà Tĩnh năm 1968 (Nguồn: VietnamPlus).
              </figcaption>
            </figure>
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn xuống để ảnh hiện dọc lên dần ↓
          </p>
        </section>
      </div>
    </div>
  );
}
