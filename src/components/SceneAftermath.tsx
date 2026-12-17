import {
  CH4_S10_EM_DOI_ANH_CUES,
  CH4_S10_LEAD_CUES,
  CH4_S10_STEPS,
  CH4_S11_LINE1_CUES,
  CH4_S11_LINE2_CUES,
  CH4_S11_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneMinhReturnsProps {
  isActive: boolean;
}

export function SceneMinhReturns({ isActive }: SceneMinhReturnsProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH4_S10_STEPS, { isActive });
  const showEmDoiAnh = isDone || stepTimeSec >= 30.8;

  return (
    <section
      className={`cinema-illustrated-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-minh-returns"
      onClick={skipToEnd}
    >
      <h2 id="heading-minh-returns" className="sr-only">
        Chiều 31 tháng 10 năm 1968: Minh quay lại bên gốc cây mua già
      </h2>

      <img
        src={assetUrl('assets/images/scene-4-4-minh-returns.jpg?v=watercolor2')}
        alt="Chiều 31 tháng 10 năm 1968, Minh quỳ bên gốc cây mua già và hốc đá trên con đường Truông Bồn tan hoang, run rẩy cầm tờ giấy gấp tư"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="cinema-bottom-scrim cinema-bottom-scrim-tall" aria-hidden="true" />

      <div className={`aftermath-center-layer ${showEmDoiAnh ? 'is-shown' : ''}`}>
        <TimedTypewriterText
          cues={CH4_S10_EM_DOI_ANH_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="aftermath-center-quote"
        />
      </div>

      <div className="cinema-caption-overlay">
        <TimedTypewriterText
          cues={CH4_S10_LEAD_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="cinema-caption-text"
        />
      </div>
    </section>
  );
}

interface SceneCombInSoilProps {
  isActive: boolean;
}

export function SceneCombInSoil({ isActive }: SceneCombInSoilProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH4_S11_STEPS, { isActive });
  const showSecondLine = isDone || stepTimeSec >= 14.8;

  return (
    <section
      className={`cinema-illustrated-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-comb-soil"
      onClick={skipToEnd}
    >
      <h2 id="heading-comb-soil" className="sr-only">
        Chiếc lược bạc nằm yên dưới lớp đất đỏ
      </h2>

      <img
        src={assetUrl('assets/images/scene-4-5-comb-soil.jpg?v=watercolor2')}
        alt="Góc nhìn từ trên cao xuống lớp đất đỏ cày xới Truông Bồn, nơi chiếc lược nhôm có một chiếc răng hơi cong nằm yên bên vài cánh hoa mua tím"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="comb-silver-glint" aria-hidden="true" />
      <div className="cinema-bottom-scrim cinema-bottom-scrim-tall" aria-hidden="true" />

      <div className={`aftermath-center-layer ${showSecondLine ? 'is-shown' : ''}`}>
        <TimedTypewriterText
          cues={CH4_S11_LINE2_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="aftermath-center-narrative"
        />
      </div>

      <div className="cinema-caption-overlay">
        <TimedTypewriterText
          cues={CH4_S11_LINE1_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="cinema-caption-text"
        />
      </div>
    </section>
  );
}
