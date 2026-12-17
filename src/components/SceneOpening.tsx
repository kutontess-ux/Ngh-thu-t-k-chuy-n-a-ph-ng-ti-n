import { useEffect, useRef } from 'react';
import { CH4_4_0_CUES, CH4_4_0_STEPS } from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneOpeningProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
  isPaused?: boolean;
}

export function SceneOpening({ scrollRef, isActive, isPaused = false }: SceneOpeningProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH4_4_0_STEPS, {
    isActive,
    isPaused,
  });

  const isDoneRef = useRef(isDone);
  isDoneRef.current = isDone;

  const scrollProgress = useElementScrollProgress(sectionRef, scrollRef, isActive);

  // If the viewer scrolls down before text finishes, immediately reveal all text first
  useEffect(() => {
    const el = scrollRef.current;
    if (!isActive || !el) return;

    const handleScroll = () => {
      if (el.scrollTop > 12 && !isDoneRef.current) {
        skipToEnd();
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [isActive, scrollRef, skipToEnd]);

  const photoProgress =
    scrollProgress <= 0.04 ? 0 : Math.min(1, Math.max(0, (scrollProgress - 0.06) / 0.72));

  return (
    <div ref={scrollRef} className="cinema-scroll-layer">
      <section
        ref={sectionRef}
        className="cinema-scroll-inner parchment-ch3 scene-opening-section"
        aria-labelledby="heading-oct-30"
        onClick={skipToEnd}
      >
        <div className="scene-opening-inner">
          <div className="scene-opening-hero">
            <h1 id="heading-oct-30" className="scene-title-display">
              Ngày 30/10/1968
            </h1>

            <TimedTypewriterText
              cues={CH4_4_0_CUES}
              currentTimeSec={stepTimeSec}
              isComplete={isDone}
              className="scene-body-narrative"
            />

            <p className={`scene-opening-scroll-cue ${isDone ? 'is-visible' : ''}`}>
              Cuộn xuống để xem ảnh tư liệu ↓
            </p>
          </div>

          <div className="scene-opening-photo-stage">
            <figure
              className="scene-opening-photo-wrap"
              style={{ '--opening-photo-p': photoProgress } as React.CSSProperties}
            >
              <img
                src={assetUrl('assets/images/scene-4-0-tnxp.png')}
                alt="Ảnh tư liệu lực lượng thanh niên xung phong thời chiến quây quần viết thư và trò chuyện trong lán nghỉ"
                className="scene-opening-photo"
                width={953}
                height={625}
                loading="eager"
              />
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
