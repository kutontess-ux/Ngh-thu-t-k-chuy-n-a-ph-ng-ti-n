import { CH4_4_2_2_CUES, CH4_4_2_2_STEPS } from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneRockPostboxProps {
  isActive: boolean;
}

export function SceneRockPostbox({ isActive }: SceneRockPostboxProps) {
  const { stepTimeSec, isDone } = useSyncedTimeline(CH4_4_2_2_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-rock-postbox"
    >
      <h2 id="heading-rock-postbox" className="sr-only">
        Gửi lá thư cuối vào hốc đá
      </h2>

      <img
        src={assetUrl('assets/images/scene-4-2-postbox.jpg?v=watercolor2')}
        alt="Bàn tay An đặt lá thư gấp tư vào hốc đá rêu phong dưới gốc cây mua già ven đường Truông Bồn trong đêm"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="cinema-bottom-scrim" aria-hidden="true" />

      <div className="cinema-caption-overlay">
        <TimedTypewriterText
          cues={CH4_4_2_2_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="cinema-caption-text"
        />
      </div>
    </section>
  );
}
