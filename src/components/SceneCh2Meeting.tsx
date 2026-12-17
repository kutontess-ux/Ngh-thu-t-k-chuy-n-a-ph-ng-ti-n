import {
  CH2_2_2A_CUES,
  CH2_2_2A_STEPS,
  CH2_2_2B_CUES,
  CH2_2_2B_STEPS,
  CH2_2_3_AN_BUBBLE_CUES,
  CH2_2_3_MINH_BUBBLE_CUES,
  CH2_2_3_NARRATE_CUES,
  CH2_2_4_AN_CUES,
  CH2_2_4_MINH_1_CUES,
  CH2_2_4_MINH_2_CUES,
  CH2_2_5_1_STEPS,
  CH2_2_5_2_STEPS,
  CH2_2_5_3_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 6: 2.4 Night Road Repair (Dissolve) ==================== */
interface SceneCh2NightRoadProps {
  isActive: boolean;
}

export function SceneCh2NightRoad({ isActive }: SceneCh2NightRoadProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_2A_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ch2-night-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-4"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-4" className="sr-only">
        Một đêm tháng Bảy sửa đường tại Truông Bồn
      </h2>

      <img
        src={assetUrl('assets/images/ch2-night-road.png')}
        alt="Tiểu đội thanh niên xung phong của An hối hả sửa đường trong đêm tháng Bảy"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="ch2-left-scrim" aria-hidden="true" />

      <div className="ch2-left-narrative-wrap">
        <TimedTypewriterText
          cues={CH2_2_2A_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-overlay-narrative"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 8: 2.5 Truck Slides In & Wheel Mud Zoom (Sticky 595:382) ==================== */
interface SceneCh2TruckStuckProps {
  isActive: boolean;
}

export function SceneCh2TruckStuck({ isActive }: SceneCh2TruckStuckProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_2B_STEPS, { isActive });

  const truckArrived = isDone || stepTimeSec >= 0.4;
  const wheelZoomed = isDone || stepTimeSec >= 5.5;

  return (
    <section
      className={`cinema-illustrated-scene ch2-truck-scene ${isActive ? 'is-scene-entered' : ''} ${
        truckArrived ? 'is-truck-arrived' : ''
      } ${wheelZoomed ? 'is-wheel-zoomed' : ''}`}
      aria-labelledby="heading-ch2-2-5"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-5" className="sr-only">
        Chiếc xe tải quân sự sa lầy trong đêm mưa
      </h2>

      <img
        src={assetUrl('assets/images/ch2-truck-bg.png')}
        alt="Chiếc xe tải quân sự phủ lá ngụy trang chạy trong đêm mưa"
        className="cinema-artwork-bg ch2-truck-bg-art"
      />

      <div className="ch2-truck-slide-group" aria-hidden="true">
        <img src={assetUrl('assets/images/ch2-truck-obj1.png')} alt="" className="ch2-truck-layer-1" />
      </div>

      <div className="ch2-wheel-zoom-inset" aria-hidden={!wheelZoomed}>
        <img
          src={assetUrl('assets/images/ch2-wheel-mud.png')}
          alt="Bánh sau xe tải lún xuống vũng bùn"
          className="ch2-wheel-mud-img"
        />
        <img
          src={assetUrl('assets/images/ch2-wheel-zoom.png')}
          alt=""
          aria-hidden="true"
          className="ch2-wheel-mud-overlay"
        />
      </div>

      <div className="ch2-left-scrim" aria-hidden="true" />

      <div className="ch2-left-narrative-wrap">
        <TimedTypewriterText
          cues={CH2_2_2B_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-overlay-narrative"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 9: 2.5.1 Callout Bubbles ==================== */
interface SceneCh2PushDialogueProps {
  isActive: boolean;
}

export function SceneCh2PushDialogue({ isActive }: SceneCh2PushDialogueProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_5_1_STEPS, {
    isActive,
  });

  const minhShown = isDone || stepIndex >= 0;
  const anShown = isDone || stepIndex >= 1;

  return (
    <section
      className={`ch2-push-dialogue-scene parchment-ch3 ${minhShown ? 'is-minh-shown' : ''} ${
        anShown ? 'is-an-shown' : ''
      }`}
      aria-labelledby="heading-ch2-2-5-1"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-5-1" className="sr-only">
        Lời kêu gọi của anh lái xe Minh và o An
      </h2>

      <div className="ch2-push-dialogue-stage">
        <div className="ch2-dialogue-card ch2-push-minh ch2-push-minh--staggered">
          <div className="ch2-bubble-wrap">
            <TimedTypewriterText
              cues={CH2_2_3_MINH_BUBBLE_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-bubble-text"
            />
          </div>
          <p className="ch2-speaker-note">— Cậu lái xe thò đầu qua cửa kính, giọng Nghệ đặc sệt, trẻ măng.</p>
        </div>

        <div className="ch2-dialogue-card ch2-push-an ch2-push-an--staggered">
          <div className="ch2-bubble-wrap">
            <TimedTypewriterText
              cues={CH2_2_3_AN_BUBBLE_CUES}
              currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
              isComplete={isDone || stepIndex > 1}
              className="ch2-bubble-text"
            />
          </div>
          <p className="ch2-speaker-note">— An gọi lớn rồi cùng đồng đội xúm lại, ghé đôi vai vào thành xe.</p>
        </div>
      </div>
    </section>
  );
}

/* ==================== Scene 10: 2.5.2 Illustrated Pushing + "MỘT – HAI – BA – DÔ!" (Sticky 595:383) ==================== */
interface SceneCh2PushActionProps {
  isActive: boolean;
}

export function SceneCh2PushAction({ isActive }: SceneCh2PushActionProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_5_2_STEPS, { isActive });

  const squadShown = isDone || stepTimeSec >= 0.2;
  const isShaking = !isDone && stepTimeSec >= 0.4 && stepTimeSec < 5.2;
  const isMovingForward = isDone || stepTimeSec >= 5.2;
  const chantCount = isDone
    ? 4
    : stepTimeSec >= 3.2
      ? 4
      : stepTimeSec >= 2.2
        ? 3
        : stepTimeSec >= 1.2
          ? 2
          : stepTimeSec >= 0.3
            ? 1
            : 0;

  return (
    <section
      className={`cinema-illustrated-scene ch2-push-action-scene ${
        isActive ? 'is-scene-entered' : ''
      } ${squadShown ? 'is-squad-shown' : ''} ${isShaking ? 'is-truck-shaking' : ''} ${
        isMovingForward ? 'is-moving-forward' : ''
      }`}
      aria-labelledby="heading-ch2-2-5-2"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-5-2" className="sr-only">
        An và đồng đội đẩy xe thoát khỏi vũng lầy trong đêm
      </h2>

      <img
        src={assetUrl('assets/images/ch2-truck-bg.png')}
        alt="Đoạn đường Truông Bồn lầy lội trong đêm mưa"
        className="cinema-artwork-bg ch2-truck-bg-art"
      />

      <div className="ch2-push-rig" aria-hidden="true">
        <img
          src={assetUrl('assets/images/ch2-truck-obj1.png')}
          alt=""
          className="ch2-push-truck-art"
        />
        <img
          src={assetUrl('assets/images/ch2-truck-obj2.png')}
          alt=""
          className="ch2-push-squad-art"
        />
      </div>

      <div className="ch2-push-action-scrim" aria-hidden="true" />

      <div className="ch2-push-action-overlay">
        <TimedTypewriterText
          cues={CH2_2_3_NARRATE_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-overlay-narrative ch2-push-action-narrative"
        />

        <div className="ch2-chant-banner ch2-chant-banner--overlay" aria-hidden={chantCount === 0}>
          {['MỘT', '–', 'HAI', '–', 'BA', '–', 'DÔ!'].map((token, idx) => {
            const threshold = Math.floor(idx / 2) + 1;
            const isLit = chantCount >= threshold;
            const isDash = token === '–';
            return (
              <span
                key={`${token}-${idx}`}
                className={`ch2-chant-word ${isDash ? 'ch2-chant-dash' : ''} ${
                  isLit ? 'is-lit' : ''
                }`}
              >
                {token}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==================== Scene 11: 2.5.3 Meeting Minh 3-Bubble Dialogue ==================== */
interface SceneCh2MeetDialogueProps {
  isActive: boolean;
}

export function SceneCh2MeetDialogue({ isActive }: SceneCh2MeetDialogueProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_5_3_STEPS, {
    isActive,
  });

  const showB2 = isDone || stepIndex >= 1;
  const showB3 = isDone || stepIndex >= 2;

  return (
    <section
      className={`ch2-meet-scene parchment-ch3 ${showB2 ? 'is-b2-shown' : ''} ${
        showB3 ? 'is-b3-shown' : ''
      }`}
      aria-labelledby="heading-ch2-2-5-3"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-5-3" className="sr-only">
        Cuộc trò chuyện làm quen giữa Minh và An bên đường Truông Bồn
      </h2>

      <div className="ch2-meet-staggered-stage">
        <div className="ch2-meet-bubble ch2-meet-bubble--1 ch2-meet-bubble--pos1">
          <div className="ch2-bubble-card">
            <TimedTypewriterText
              cues={CH2_2_4_MINH_1_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-bubble-text"
            />
          </div>
        </div>

        <div className="ch2-meet-bubble ch2-meet-bubble--2 ch2-meet-bubble--pos2">
          <div className="ch2-bubble-card">
            <TimedTypewriterText
              cues={CH2_2_4_AN_CUES}
              currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
              isComplete={isDone || stepIndex > 1}
              className="ch2-bubble-text"
            />
          </div>
        </div>

        <div className="ch2-meet-bubble ch2-meet-bubble--3 ch2-meet-bubble--pos3">
          <div className="ch2-bubble-card">
            <TimedTypewriterText
              cues={CH2_2_4_MINH_2_CUES}
              currentTimeSec={stepIndex === 2 ? stepTimeSec : 0}
              isComplete={isDone}
              className="ch2-bubble-text"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
