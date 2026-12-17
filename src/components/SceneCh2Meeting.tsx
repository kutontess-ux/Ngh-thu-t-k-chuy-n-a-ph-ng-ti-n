import {
  CH2_2_2A_CUES,
  CH2_2_2A_STEPS,
  CH2_2_2B_CUES,
  CH2_2_2B_STEPS,
  CH2_2_3_AN_BUBBLE_CUES,
  CH2_2_3_MINH_BUBBLE_CUES,
  CH2_2_3_NARRATE_CUES,
  CH2_2_3_STEPS,
  CH2_2_4_AN_CUES,
  CH2_2_4_MINH_1_CUES,
  CH2_2_4_MINH_2_CUES,
  CH2_2_4_NARRATE_CUES,
  CH2_2_4_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 4: 2.2.1 Night Road Repair (Dissolve) ==================== */
interface SceneCh2NightRoadProps {
  isActive: boolean;
}

export function SceneCh2NightRoad({ isActive }: SceneCh2NightRoadProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_2A_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ch2-night-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-2a"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-2a" className="sr-only">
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

/* ==================== Scene 5: 2.2.2 Truck Slides In & Wheel Mud Zoom (Sticky 427:60) ==================== */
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
      aria-labelledby="heading-ch2-2-2b"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-2b" className="sr-only">
        Chiếc xe tải quân sự sa lầy trong đêm mưa
      </h2>

      <img
        src={assetUrl('assets/images/ch2-truck-bg.png')}
        alt="Chiếc xe tải quân sự phủ lá ngụy trang chạy trong đêm mưa"
        className="cinema-artwork-bg ch2-truck-bg-art"
      />

      <div className="ch2-truck-slide-group" aria-hidden="true">
        <img src={assetUrl('assets/images/ch2-truck-obj1.png')} alt="" className="ch2-truck-layer-1" />
        <img src={assetUrl('assets/images/ch2-truck-obj2.png')} alt="" className="ch2-truck-layer-2" />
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
          className="ch2-wheel-ring-img"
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

/* ==================== Scene 6: 2.3 Pushing the Truck ("MỘT - HAI - BA - DÔ") (Sticky 427:64) ==================== */
interface SceneCh2PushTruckProps {
  isActive: boolean;
}

export function SceneCh2PushTruck({ isActive }: SceneCh2PushTruckProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_3_STEPS, {
    isActive,
  });

  const minhShown = isDone || stepIndex >= 0;
  const anShown = isDone || stepIndex >= 1;
  const pushShown = isDone || stepIndex >= 2;
  const chantCount = isDone
    ? 4
    : stepIndex < 2
      ? 0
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
      className={`ch2-push-scene parchment-ch3 ${minhShown ? 'is-minh-shown' : ''} ${
        anShown ? 'is-an-shown' : ''
      } ${pushShown ? 'is-pushing' : ''}`}
      aria-labelledby="heading-ch2-2-3"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-3" className="sr-only">
        An và đồng đội hợp sức đẩy xe qua vũng lầy
      </h2>

      <div className="ch2-push-inner">
        <div className="ch2-push-bubbles">
          <div className="ch2-dialogue-card ch2-dialogue-card--left ch2-push-minh">
            <div className="ch2-bubble-wrap">
              <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
              <TimedTypewriterText
                cues={CH2_2_3_MINH_BUBBLE_CUES}
                currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
                isComplete={isDone || stepIndex > 0}
                className="ch2-bubble-text"
              />
            </div>
            <p className="ch2-speaker-note">— Cậu lái xe thò đầu qua cửa kính, giọng Nghệ đặc sệt, trẻ măng.</p>
          </div>

          <div className="ch2-dialogue-card ch2-dialogue-card--right ch2-push-an">
            <div className="ch2-bubble-wrap">
              <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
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

        <div className="ch2-chant-banner" aria-hidden={chantCount === 0}>
          {['MỘT', 'HAI', 'BA', 'DÔ!'].map((word, idx) => (
            <span
              key={word}
              className={`ch2-chant-word ${chantCount > idx ? 'is-lit' : ''}`}
            >
              {word}
            </span>
          ))}
        </div>

        <TimedTypewriterText
          cues={CH2_2_3_NARRATE_CUES}
          currentTimeSec={stepIndex === 2 ? stepTimeSec : 0}
          isComplete={isDone}
          className="ch2-push-narrative"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 7: 2.4 Meeting Minh & Subsequent Trips ==================== */
interface SceneCh2MeetMinhProps {
  isActive: boolean;
}

export function SceneCh2MeetMinh({ isActive }: SceneCh2MeetMinhProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_4_STEPS, {
    isActive,
  });

  const showB2 = isDone || stepIndex >= 1;
  const showB3 = isDone || stepIndex >= 2;
  const showOutro = isDone || stepIndex >= 3;

  return (
    <section
      className={`ch2-meet-scene parchment-ch3 ${showB2 ? 'is-b2-shown' : ''} ${
        showB3 ? 'is-b3-shown' : ''
      } ${showOutro ? 'is-outro-shown' : ''}`}
      aria-labelledby="heading-ch2-2-4"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-4" className="sr-only">
        Cuộc làm quen giữa Minh và An cùng những chuyến xe sau đó
      </h2>

      <div className="ch2-meet-inner">
        <div className="ch2-meet-bubbles">
          <div className="ch2-meet-bubble ch2-meet-bubble--1">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_4_MINH_1_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-meet-bubble ch2-meet-bubble--2">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_4_AN_CUES}
              currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
              isComplete={isDone || stepIndex > 1}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-meet-bubble ch2-meet-bubble--3">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_4_MINH_2_CUES}
              currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
              isComplete={isDone || stepIndex > 2}
              className="ch2-bubble-text"
            />
            <span className="ch2-speaker-note">— Minh bật cười</span>
          </div>
        </div>

        <TimedTypewriterText
          cues={CH2_2_4_NARRATE_CUES}
          currentTimeSec={stepIndex === 3 ? stepTimeSec : 0}
          isComplete={isDone}
          className="ch2-meet-narrative"
        />

        <div className="ch2-convoy-strip">
          <figure className="ch2-convoy-item">
            <img
              src={assetUrl('assets/images/ch2-doc-a09-convoy.png')}
              alt="Đoàn xe vận tải qua vùng đất bị đánh phá tại Hà Tĩnh năm 1968"
            />
            <figcaption>Đoàn xe vận tải qua vùng đất bị đánh phá tại Hà Tĩnh năm 1968 (Nguồn: VietnamPlus).</figcaption>
          </figure>
          <figure className="ch2-convoy-item">
            <img
              src={assetUrl('assets/images/ch2-doc-a12-dongloc-truck.png')}
              alt="Đoàn xe chở hàng ra tiền tuyến qua Ngã ba Đồng Lộc"
            />
            <figcaption>Đoàn xe chở hàng ra tiền tuyến qua Ngã ba Đồng Lộc (Nguồn: VietnamPlus).</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
