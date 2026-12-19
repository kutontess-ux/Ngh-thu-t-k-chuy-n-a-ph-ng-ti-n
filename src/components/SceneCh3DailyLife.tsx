import { useEffect, useRef, useState } from 'react';
import {
  CH3_3_1_1_CUES,
  CH3_3_1_1_STEPS,
  CH3_3_2_1_PARA1_CUES,
  CH3_3_2_1_PARA2_CUES,
  CH3_3_2_1_STEPS,
  CH3_3_2_2_CUES,
  CH3_3_2_2_STEPS,
  CH3_3_2_3_LEAD_CUES,
  CH3_3_2_3_LEFT_BUBBLE_CUES,
  CH3_3_2_3_OUTRO_CUES,
  CH3_3_2_3_RIGHT_BUBBLE_CUES,
  CH3_3_2_3_STEPS,
  CH3_3_3_CUES,
  CH3_3_3_STEPS,
} from '../data/voiceoverCues';
import { useQueuedDialogueAudio, type QueuedVoiceClip } from '../hooks/useQueuedDialogueAudio';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== 3.1.1: Narrative 1 (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3Narrative1Props {
  isActive: boolean;
}

export function SceneCh3Narrative1({ isActive }: SceneCh3Narrative1Props) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_1_1_STEPS, { isActive });

  return (
    <section
      className="scene-single-copy-wrap parchment-ch3"
      aria-labelledby="heading-ch3-3-1-1"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-1-1" className="sr-only">
        Bưu điện trong hốc đá suốt ba tháng
      </h2>

      <TimedTypewriterText
        cues={CH3_3_1_1_CUES}
        currentTimeSec={stepTimeSec}
        isComplete={isDone}
        className="ch3-narrative-copy"
      />
    </section>
  );
}

/* ==================== 3.1.2: Sequential One-by-One TNXP Photo Cards with Parallax ==================== */
interface SceneCh3DocParallaxProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

const ARCHIVAL_CARDS = [
  {
    id: 'hoc-van-hoa',
    src: 'assets/images/ch3-doc-hoc-van-hoa.png',
    alt: 'Ảnh tư liệu thanh niên xung phong quây quần học văn hóa lúc rảnh rỗi tại Truông Bồn',
    caption: 'Thanh niên xung phong quây quần học văn hóa lúc rảnh rỗi tại Truông Bồn (Nguồn: VnExpress 2018)',
  },
  {
    id: 'gat-lua',
    src: 'assets/images/ch3-doc-gat-lua.png',
    alt: 'Ảnh tư liệu thanh niên xung phong giúp người dân gặt lúa tại Truông Bồn',
    caption: 'Thanh niên xung phong giúp người dân gặt lúa tại Truông Bồn (Nguồn: VnExpress 2018)',
  },
  {
    id: 'coc-tieu',
    src: 'assets/images/ch3-doc-coc-tieu.png',
    alt: 'Ảnh tư liệu nữ thanh niên xung phong vót cọc tiêu làm vật dẫn đường cho xe chạy tại Truông Bồn',
    caption: 'Nữ thanh niên xung phong vót cọc tiêu làm vật dẫn đường cho xe chạy tại Truông Bồn (Nguồn: VnExpress 2018)',
  },
  {
    id: 'mo-duong-551',
    src: 'assets/images/ch3-doc-mo-duong-551.png',
    alt: 'Nữ thanh niên xung phong Tiểu đội 2, Đại đội 551 mở đường mới tại Hà Tĩnh',
    caption:
      'Nữ thanh niên xung phong Tiểu đội 2, Đại đội 551 mở đường mới tại Hà Tĩnh (Nguồn: Văn Sắc / TTXVN, Vietnamplus 2013)',
  },
] as const;

interface SlideParallaxMetrics {
  offset: number;
  absOffset: number;
}

export function SceneCh3DocParallax({ scrollRef, isActive }: SceneCh3DocParallaxProps) {
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [metrics, setMetrics] = useState<SlideParallaxMetrics[]>(() =>
    ARCHIVAL_CARDS.map((_, i) => ({
      offset: i === 0 ? 0 : 1,
      absOffset: i === 0 ? 0 : 1,
    })),
  );

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setMetrics(ARCHIVAL_CARDS.map(() => ({ offset: 0, absOffset: 0 })));
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const rootRect = root.getBoundingClientRect();
      if (!rootRect.height) return;
      const rootCenter = rootRect.top + rootRect.height / 2;

      const next = ARCHIVAL_CARDS.map((_, idx) => {
        const el = slideRefs.current[idx];
        if (!el) return { offset: idx === 0 ? 0 : 1, absOffset: idx === 0 ? 0 : 1 };
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const rawOffset = (center - rootCenter) / rootRect.height;
        const offset = Math.max(-1, Math.min(1, rawOffset));
        return { offset, absOffset: Math.abs(offset) };
      });

      setMetrics(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollRef, isActive]);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch3-doc-scroll-layer">
      <div className="parchment-ch3 ch3-doc-sequence" aria-labelledby="heading-ch3-3-1-2">
        <h2 id="heading-ch3-3-1-2" className="sr-only">
          Đời sống thanh niên xung phong tại Truông Bồn (4 ảnh tư liệu lần lượt)
        </h2>

        {ARCHIVAL_CARDS.map((card, idx) => {
          const { offset, absOffset } = metrics[idx] ?? { offset: 0, absOffset: 0 };
          return (
            <section
              key={card.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`ch3-doc-slide ch3-doc-slide--${idx + 1}`}
              aria-label={`Tư liệu ${idx + 1} trên ${ARCHIVAL_CARDS.length}`}
            >
              <div className="ch3-doc-slide-top">
                <span className="ch3-editorial-badge">
                  Tư liệu lịch sử · Khu di tích Truông Bồn ({idx + 1}/{ARCHIVAL_CARDS.length})
                </span>
              </div>

              <figure
                className={`ch3-doc-card ch3-doc-card--${idx + 1}`}
                style={
                  {
                    '--offset': offset,
                    '--abs-offset': absOffset,
                  } as React.CSSProperties
                }
              >
                <div className="ch3-doc-card-img-wrap">
                  <img src={assetUrl(card.src)} alt={card.alt} loading="eager" />
                </div>
                <figcaption className="ch3-doc-card-caption">{card.caption}</figcaption>
              </figure>

              {idx < ARCHIVAL_CARDS.length - 1 ? (
                <p className="ch3-doc-next-cue" aria-hidden="true">
                  Cuộn để xem tư liệu tiếp theo
                </p>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 3.2.1: Narrative 2 (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3Narrative2Props {
  isActive: boolean;
}

export function SceneCh3Narrative2({ isActive }: SceneCh3Narrative2Props) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_2_1_STEPS, { isActive });

  return (
    <section
      className="scene-single-copy-wrap parchment-ch3"
      aria-labelledby="heading-ch3-3-2-1"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-2-1" className="sr-only">
        Những buổi tối quây quần trong lán nghỉ
      </h2>

      <div className="ch3-narrative-stack">
        <TimedTypewriterText
          cues={CH3_3_2_1_PARA1_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch3-narrative-copy"
        />
        <TimedTypewriterText
          cues={CH3_3_2_1_PARA2_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch3-narrative-copy"
        />
      </div>
    </section>
  );
}

/* ==================== 3.2.2: Horizontal Artifacts Carousel (Figma 639:184) ==================== */
const CH3_2_2_ARTIFACTS = [
  {
    id: 'songbook',
    src: 'assets/images/ch3-3-2-2-songbook.png',
    alt: 'Sổ hát, học bạ của chị Trần Thị Hường trưng bày tại Bảo tàng Ngã ba Đồng Lộc',
    caption: 'Sổ hát, học bạ của chị Trần Thị Hường (Nguồn: Bảo tàng Ngã ba Đồng Lộc)',
  },
  {
    id: 'uniform',
    src: 'assets/images/ch3-3-2-2-uniform.png',
    alt: 'Áo và mũ cối của nữ thanh niên xung phong trưng bày tại Bảo tàng Ngã ba Đồng Lộc',
    caption: 'Áo và mũ cối của nữ TNXP (Nguồn: Bảo tàng Ngã ba Đồng Lộc)',
  },
  {
    id: 'bicycle',
    src: 'assets/images/ch3-3-2-2-bicycle.png',
    alt: 'Xe thồ của thanh niên xung phong tại Khu di tích lịch sử Truông Bồn',
    caption: 'Xe thồ của TNXP tại khu di tích Truông Bồn (Nguồn: VnExpress 2018)',
  },
  {
    id: 'items',
    src: 'assets/images/ch3-3-2-2-items.png',
    alt: 'Vật dụng sinh hoạt trưng bày tại Khu di tích Truông Bồn',
    caption: 'Vật dụng sinh hoạt trưng bày tại khu di tích Truông Bồn (Nguồn: VnExpress 2018)',
  },
] as const;

interface SceneCh3ArtifactsCarouselProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh3ArtifactsCarousel({ scrollRef, isActive }: SceneCh3ArtifactsCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const total = CH3_2_2_ARTIFACTS.length;
  const activeCardIdx = Math.min(total - 1, Math.max(0, Math.round(progress * (total - 1))));

  const scrollToCard = (targetIdx: number) => {
    const scroller = scrollRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    const maxScroll = Math.max(0, track.scrollHeight - scroller.clientHeight);
    scroller.scrollTo({
      top: total > 1 ? (clamped / (total - 1)) * maxScroll : 0,
      behavior: 'smooth',
    });
  };

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch3-carousel-scroll-layer">
      <div ref={trackRef} className="ch3-carousel-track">
        <section
          className={`ch3-carousel-sticky parchment-ch3 ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch3-3-2-2-carousel"
        >
          <header className="ch3-carousel-header">
            <h2 id="heading-ch3-3-2-2-carousel" className="ch3-carousel-pill">
              Tư liệu hiện vật thực tế về đời sống sinh hoạt của TNXP
            </h2>
          </header>

          <div className="ch3-carousel-viewport">
            <div
              className="ch3-carousel-rail"
              style={{ '--carousel-p': progress } as React.CSSProperties}
            >
              {CH3_2_2_ARTIFACTS.map((item, idx) => {
                const isFocused = idx === activeCardIdx;
                return (
                  <figure
                    key={item.id}
                    className={`ch3-carousel-card ${isFocused ? 'is-focused' : ''}`}
                    onClick={() => scrollToCard(idx)}
                  >
                    <div className="ch3-carousel-img-wrap">
                      <img src={assetUrl(item.src)} alt={item.alt} loading="eager" />
                    </div>
                    <figcaption className="ch3-carousel-caption">{item.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div className="ch3-carousel-controls">
            <button
              type="button"
              className="ch3-carousel-arrow"
              aria-label="Xem hiện vật trước"
              disabled={activeCardIdx === 0}
              onClick={() => scrollToCard(activeCardIdx - 1)}
            >
              ←
            </button>
            <div className="ch3-carousel-dots" role="tablist" aria-label="Chọn hiện vật TNXP">
              {CH3_2_2_ARTIFACTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeCardIdx}
                  aria-label={`Hiện vật ${idx + 1}: ${item.caption}`}
                  className={`ch3-carousel-dot ${idx === activeCardIdx ? 'is-active' : ''}`}
                  onClick={() => scrollToCard(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              className="ch3-carousel-arrow"
              aria-label="Xem hiện vật tiếp theo"
              disabled={activeCardIdx === total - 1}
              onClick={() => scrollToCard(activeCardIdx + 1)}
            >
              →
            </button>
          </div>

          <p className="ch3-scroll-cue ch3-carousel-cue" aria-hidden="true">
            Cuộn hoặc bấm mũi tên để lướt từng hiện vật ({activeCardIdx + 1} / {total}) ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== 3.2.2 -> 3.2.3: Barracks Scale In ==================== */
interface SceneCh3BarracksScaleInProps {
  isActive: boolean;
}

export function SceneCh3BarracksScaleIn({ isActive }: SceneCh3BarracksScaleInProps) {
  const { stepTimeSec, isDone } = useSyncedTimeline(CH3_3_2_2_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ch3-scale-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch3-3-2-2"
    >
      <h2 id="heading-ch3-3-2-2" className="sr-only">
        Sinh hoạt của tiểu đội trong lán nghỉ ban đêm
      </h2>

      <div className="ch3-scale-in-frame">
        <img
          src={assetUrl('assets/images/ch3-3-2-2-barracks.jpg')}
          alt="Các nữ thanh niên xung phong ngồi quây quần bên ánh đèn dầu, nồi khoai luộc và bát cháo nóng trong lán nghỉ ban đêm tại Truông Bồn"
          className="ch3-scale-in-img"
        />
      </div>

      <div className="cinema-bottom-scrim" aria-hidden="true" />

      <div className="cinema-caption-overlay">
        <TimedTypewriterText
          cues={CH3_3_2_2_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="cinema-caption-text"
        />
      </div>
    </section>
  );
}

/* ==================== 3.2.3: Comb Tease Dialogue (Sequential Scroll + Queued Audio) ==================== */
const CH3_TEASE_LEAD_STEPS = [CH3_3_2_3_STEPS[0]] as const;
type TeaseVoiceKey = 'friend' | 'an' | 'outro';
const CH3_TEASE_VOICES: Record<TeaseVoiceKey, QueuedVoiceClip> = {
  friend: { src: 'assets/audio/ch3-3-2-3-friend-tease.m4a', clipStart: 1.0, durationSec: 4.5 },
  an: { src: 'assets/audio/ch3-3-2-3-an-reply.m4a', clipStart: 0.4, durationSec: 2.5 },
  outro: { src: 'assets/audio/ch3-3-2-3-outro.m4a', clipStart: 0.6, durationSec: 12.0 },
};

interface SceneCh3CombTeaseProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh3CombTease({ scrollRef, isActive }: SceneCh3CombTeaseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  const leftShown = p >= 0.3;
  const rightShown = p >= 0.56;
  const outroShown = p >= 0.78;
  const cueStep = outroShown ? 3 : rightShown ? 2 : leftShown ? 1 : 0;

  const { stepTimeSec: narrateTimeSec, isDone: narrateDone } = useSyncedTimeline(
    CH3_TEASE_LEAD_STEPS,
    { isActive: isActive && progress < 0.3 },
  );

  const { times, done, enqueue } = useQueuedDialogueAudio(CH3_TEASE_VOICES, isActive);

  useEffect(() => {
    if (!isActive) return;
    if (leftShown) enqueue('friend');
    if (rightShown) enqueue('an');
    if (outroShown) enqueue('outro');
  }, [isActive, leftShown, rightShown, outroShown, enqueue]);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer">
      <div ref={trackRef} className="ch3-tease-track">
        <section
          className={`ch3-tease-scene ch3-tease-sticky parchment-ch3 ${leftShown ? 'is-left-shown' : ''} ${
            rightShown ? 'is-right-shown' : ''
          } ${outroShown ? 'is-outro-shown' : ''}`}
          aria-labelledby="heading-ch3-3-2-3"
        >
          <h2 id="heading-ch3-3-2-3" className="sr-only">
            Chiếc lược bạc và tiếng cười trong lán nghỉ
          </h2>

          <div className="ch3-tease-inner">
            <TimedTypewriterText
              cues={CH3_3_2_3_LEAD_CUES}
              currentTimeSec={narrateTimeSec}
              isComplete={narrateDone || p >= 0.25}
              className="ch3-tease-lead"
            />

            <div
              className="ch3-tease-stage"
              role="group"
              aria-label="Lời trêu đùa của bạn cùng lán và câu đáp lại của An"
            >
              <div className="ch3-tease-bubble-left">
                <div className="ch3-tease-bubble-art ch3-tease-bubble-art--left" aria-hidden="true">
                  <img src={assetUrl('assets/images/bubble-left.png')} alt="" />
                </div>
                <TimedTypewriterText
                  cues={CH3_3_2_3_LEFT_BUBBLE_CUES}
                  currentTimeSec={leftShown ? times.friend : 0}
                  isComplete={done.friend}
                  className="ch3-tease-text-left"
                />
              </div>

              <div className="ch3-tease-bubble-right">
                <div className="ch3-tease-bubble-art ch3-tease-bubble-art--right" aria-hidden="true">
                  <img src={assetUrl('assets/images/bubble-right.png')} alt="" />
                </div>
                <TimedTypewriterText
                  cues={CH3_3_2_3_RIGHT_BUBBLE_CUES}
                  currentTimeSec={rightShown ? times.an : 0}
                  isComplete={done.an}
                  className="ch3-tease-text-right"
                />
              </div>
            </div>

            <TimedTypewriterText
              cues={CH3_3_2_3_OUTRO_CUES}
              currentTimeSec={outroShown ? times.outro : 0}
              isComplete={done.outro}
              className="ch3-tease-outro"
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

/* ==================== 3.3: Historical Letter of Võ Thị Tần (Dissolve) ==================== */
interface SceneCh3HistoricalLetterProps {
  isActive: boolean;
}

export function SceneCh3HistoricalLetter({ isActive }: SceneCh3HistoricalLetterProps) {
  const { stepTimeSec, isDone } = useSyncedTimeline(CH3_3_3_STEPS, { isActive });

  return (
    <section
      className="ch3-artifact-scene parchment-ch3"
      aria-labelledby="heading-ch3-3-3"
    >
      <h2 id="heading-ch3-3-3" className="sr-only">
        Tư liệu lịch sử: Lá thư liệt sĩ Võ Thị Tần gửi mẹ
      </h2>

      <div className="ch3-artifact-layout">
        <figure className="ch3-artifact-figure">
          <span className="ch3-editorial-badge ch3-editorial-badge--inline">
            Tư liệu lịch sử xác thực
          </span>
          <img
            src={assetUrl('assets/images/ch3-letter-vo-thi-tan.png')}
            alt="Ảnh chụp hiện vật lá thư liệt sĩ Võ Thị Tần gửi mẹ ngày 19 tháng 7 năm 1968 tại Bảo tàng Ngã ba Đồng Lộc"
            className="ch3-artifact-img"
            width={1080}
            height={705}
            loading="lazy"
          />
          <figcaption className="ch3-artifact-caption">
            <em>Lá thư liệt sĩ Võ Thị Tần gửi mẹ, viết ngày 19/7/1968, Bảo tàng Ngã ba Đồng Lộc</em>{' '}
            (Nguồn: Tiền Phong)
          </figcaption>
        </figure>

        <TimedTypewriterText
          cues={CH3_3_3_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch3-artifact-copy"
        />
      </div>
    </section>
  );
}
