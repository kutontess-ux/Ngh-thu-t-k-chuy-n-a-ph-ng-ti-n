import { useEffect, useRef, useState } from 'react';
import { CH2_2_4_NARRATE_CUES, CH2_2_5_4_STEPS } from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

interface ParallaxPolaroidItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tiltDeg: number;
  driftX: number;
}

interface SlideMetrics {
  offset: number;
  absOffset: number;
}

function useSequentialSlides(
  scrollRef: React.RefObject<HTMLDivElement | null>,
  isActive: boolean,
  count: number,
) {
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [metrics, setMetrics] = useState<SlideMetrics[]>(() =>
    Array.from({ length: count }, (_, i) => ({
      offset: i === 0 ? 0 : 1,
      absOffset: i === 0 ? 0 : 1,
    })),
  );

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setMetrics(Array.from({ length: count }, () => ({ offset: 0, absOffset: 0 })));
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const rootRect = root.getBoundingClientRect();
      if (!rootRect.height) return;
      const rootCenter = rootRect.top + rootRect.height / 2;

      const next = Array.from({ length: count }, (_, idx) => {
        const el = slideRefs.current[idx];
        if (!el) return { offset: idx === 0 ? 0 : 1, absOffset: idx === 0 ? 0 : 1 };
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const rawOffset = (center - rootCenter) / rootRect.height;
        const clamped = Math.max(-1, Math.min(1, rawOffset));
        return {
          offset: clamped,
          absOffset: Math.abs(clamped),
        };
      });

      setMetrics(next);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollRef, isActive, count]);

  return { slideRefs, metrics };
}

/* ==================== Scene 7: 2.4.1 Road & Bomb Crater Parallax Docs (Sticky 612:448) ==================== */
const ROAD_DOC_CARDS: readonly ParallaxPolaroidItem[] = [
  {
    id: 'a03-bomb-crater',
    src: 'assets/images/ch2-doc-a03-bomb-crater.png',
    alt: 'Tiểu đội 2, Đại đội 317 san lấp hố bom tại Truông Bồn tháng 8 năm 1968',
    caption: 'Tiểu đội 2, Đại đội 317 san lấp hố bom tại Truông Bồn tháng 8/1968 (Nguồn: VnExpress).',
    tiltDeg: 4,
    driftX: -46,
  },
  {
    id: 'a02-meeting',
    src: 'assets/images/ch2-doc-a02-meeting.png',
    alt: 'Bộ đội và thanh niên xung phong họp bàn bảo vệ tuyến đường Truông Bồn',
    caption: 'Bộ đội và thanh niên xung phong họp bàn bảo vệ tuyến đường Truông Bồn (Nguồn: VnExpress).',
    tiltDeg: -3.7,
    driftX: 46,
  },
];

interface SceneCh2RoadDocsParallaxProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2RoadDocsParallax({ scrollRef, isActive }: SceneCh2RoadDocsParallaxProps) {
  const { slideRefs, metrics } = useSequentialSlides(scrollRef, isActive, ROAD_DOC_CARDS.length);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-parallax-scroll-layer">
      <section
        className="ch2-parallax-sequence parchment-ch3"
        aria-labelledby="heading-ch2-2-4-1"
      >
        <h2 id="heading-ch2-2-4-1" className="sr-only">
          Tư liệu san lấp hố bom và bảo vệ tuyến đường Truông Bồn
        </h2>

        {ROAD_DOC_CARDS.map((card, idx) => {
          const m = metrics[idx] ?? { offset: 0, absOffset: 0 };
          return (
            <article
              key={card.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="ch2-parallax-slide"
            >
              <div className="ch2-parallax-badge-row">
                <span className="ch3-doc-badge">
                  TƯ LIỆU TUYẾN LỬA 1968 · 0{idx + 1} / 0{ROAD_DOC_CARDS.length}
                </span>
              </div>

              <figure
                className="ch2-parallax-polaroid"
                style={
                  {
                    '--offset': m.offset.toFixed(3),
                    '--abs-offset': m.absOffset.toFixed(3),
                    '--card-tilt': `${card.tiltDeg}deg`,
                    '--drift-x': `${card.driftX}px`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                  alt=""
                  aria-hidden="true"
                  className="ch2-polaroid-frame-bg"
                />
                <div className="ch2-polaroid-photo-wrap">
                  <img src={assetUrl(card.src)} alt={card.alt} loading="eager" />
                </div>
                <figcaption className="ch2-polaroid-caption">{card.caption}</figcaption>
              </figure>

              {idx < ROAD_DOC_CARDS.length - 1 ? (
                <p className="ch3-scroll-cue ch3-doc-cue" aria-hidden="true">
                  Cuộn để xem tư liệu tiếp theo ↓
                </p>
              ) : (
                <p className="ch3-scroll-cue ch3-doc-cue" aria-hidden="true">
                  Cuộn xuống để tiếp tục câu chuyện ↓
                </p>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}

/* ==================== Scene 12: 2.5.4 Convoy Docs Parallax + Sticky Narrative (Sticky 612:436) ==================== */
const CONVOY_DOC_CARDS: readonly ParallaxPolaroidItem[] = [
  {
    id: 'a09-convoy',
    src: 'assets/images/ch2-doc-a09-convoy.png',
    alt: 'Đoàn xe vận tải qua vùng đất bị đánh phá tại Hà Tĩnh năm 1968',
    caption: 'Đoàn xe vận tải qua vùng đất bị đánh phá tại Hà Tĩnh năm 1968 (Nguồn: VietnamPlus).',
    tiltDeg: 4,
    driftX: -34,
  },
  {
    id: 'a12-dongloc',
    src: 'assets/images/ch2-doc-a12-dongloc-truck.png',
    alt: 'Đoàn xe chở hàng ra tiền tuyến qua Ngã ba Đồng Lộc',
    caption: 'Đoàn xe chở hàng ra tiền tuyến qua Ngã ba Đồng Lộc (Nguồn: VietnamPlus).',
    tiltDeg: -6.5,
    driftX: 34,
  },
];

interface SceneCh2ConvoyDocsParallaxProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2ConvoyDocsParallax({ scrollRef, isActive }: SceneCh2ConvoyDocsParallaxProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_5_4_STEPS, { isActive });
  const { slideRefs, metrics } = useSequentialSlides(scrollRef, isActive, CONVOY_DOC_CARDS.length);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-parallax-scroll-layer">
      <section
        className="ch2-convoy-split-scene parchment-ch3"
        aria-labelledby="heading-ch2-2-5-4"
        onClick={skipToEnd}
      >
        <h2 id="heading-ch2-2-5-4" className="sr-only">
          Những chuyến xe sau đó của Minh và An qua tuyến lửa
        </h2>

        <div className="ch2-convoy-cards-col">
          {CONVOY_DOC_CARDS.map((card, idx) => {
            const m = metrics[idx] ?? { offset: 0, absOffset: 0 };
            return (
              <article
                key={card.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className="ch2-convoy-slide"
              >
                <figure
                  className="ch2-parallax-polaroid ch2-parallax-polaroid--compact"
                  style={
                    {
                      '--offset': m.offset.toFixed(3),
                      '--abs-offset': m.absOffset.toFixed(3),
                      '--card-tilt': `${card.tiltDeg}deg`,
                      '--drift-x': `${card.driftX}px`,
                    } as React.CSSProperties
                  }
                >
                  <img
                    src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                    alt=""
                    aria-hidden="true"
                    className="ch2-polaroid-frame-bg"
                  />
                  <div className="ch2-polaroid-photo-wrap">
                    <img src={assetUrl(card.src)} alt={card.alt} loading="eager" />
                  </div>
                  <figcaption className="ch2-polaroid-caption">{card.caption}</figcaption>
                </figure>
              </article>
            );
          })}
        </div>

        <aside className="ch2-convoy-sticky-col">
          <div className="ch2-convoy-narrative-box">
            <span className="ch3-doc-badge">NHỮNG CHUYẾN XE SAU ĐÓ · 1968</span>
            <TimedTypewriterText
              cues={CH2_2_4_NARRATE_CUES}
              currentTimeSec={stepTimeSec}
              isComplete={isDone}
              className="ch2-convoy-narrative"
            />
            <p className="ch2-clothesline-cue">Cuộn để xem tư liệu đoàn xe ↓</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
