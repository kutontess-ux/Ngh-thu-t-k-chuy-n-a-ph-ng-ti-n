import { CH4_4_0_CUES, CH4_4_0_STEPS } from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneOpeningProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneOpening({ scrollRef, isActive }: SceneOpeningProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH4_4_0_STEPS, { isActive });

  return (
    <div ref={scrollRef} className="cinema-scroll-layer">
      <section
        className="cinema-scroll-inner parchment-dark"
        aria-labelledby="heading-oct-30"
        onClick={skipToEnd}
      >
        <div className="scene-opening-inner">
          <h1 id="heading-oct-30" className="scene-title-display">
            Ngày 30/10/1968
          </h1>

          <TimedTypewriterText
            cues={CH4_4_0_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
            className="scene-body-narrative"
          />

          <figure className="scene-opening-photo-wrap">
            <img
              src="./assets/images/scene-4-0-tnxp.png"
              alt="Ảnh tư liệu lực lượng thanh niên xung phong thời chiến quây quần viết thư và trò chuyện trong lán nghỉ"
              className="scene-opening-photo"
              width={953}
              height={625}
              loading="eager"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
