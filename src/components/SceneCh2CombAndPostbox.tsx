import {
  CH2_2_5_AN_CUES,
  CH2_2_5_INTRO_CUES,
  CH2_2_5_MINH_CUES,
  CH2_2_5_OUTRO_CUES,
  CH2_2_5_STEPS,
  CH2_2_6_AN_CUES,
  CH2_2_6_INTRO_CUES,
  CH2_2_6_MINH_CUES,
  CH2_2_6_NO_STAMP_CUES,
  CH2_2_6_STEPS,
  CH2_2_7_CUES,
  CH2_2_7_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 8: 2.5 Aluminum Comb Gift (Sticky 427:68) ==================== */
interface SceneCh2CombGiftProps {
  isActive: boolean;
}

export function SceneCh2CombGift({ isActive }: SceneCh2CombGiftProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_5_STEPS, {
    isActive,
  });

  const combZoomed = !isDone && (stepIndex === 1 || stepIndex === 2 || (stepIndex === 0 && stepTimeSec >= 4.5));
  const combTucked = isDone || (stepIndex === 3 && stepTimeSec >= 5.5);
  const minhShown = isDone || stepIndex >= 1;
  const anShown = isDone || stepIndex >= 2;
  const outroShown = isDone || stepIndex >= 3;

  return (
    <section
      className={`cinema-illustrated-scene ch2-comb-scene ${isActive ? 'is-scene-entered' : ''} ${
        combZoomed ? 'is-comb-zoomed' : ''
      } ${combTucked ? 'is-comb-tucked' : ''} ${minhShown ? 'is-minh-shown' : ''} ${
        anShown ? 'is-an-shown' : ''
      } ${outroShown ? 'is-outro-shown' : ''}`}
      aria-labelledby="heading-ch2-2-5"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-5" className="sr-only">
        Minh tặng An chiếc lược nhôm làm từ mảnh xác máy bay
      </h2>

      <img
        src={assetUrl('assets/images/ch2-comb-scene.png')}
        alt="Minh đưa tay trao cho An chiếc lược nhôm nhỏ làm từ mảnh xác máy bay"
        className="cinema-artwork-bg ch2-comb-bg"
      />

      <div className="ch2-comb-zoom-focus" aria-hidden="true">
        <img src={assetUrl('assets/images/ch2-comb-scene.png')} alt="" />
      </div>

      <div className="ch2-comb-scrim" aria-hidden="true" />

      <div className="ch2-comb-content">
        <TimedTypewriterText
          cues={CH2_2_5_INTRO_CUES}
          currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
          isComplete={isDone || stepIndex > 0}
          className="ch2-overlay-narrative"
        />

        <div className="ch2-comb-bubbles">
          <div className="ch2-comb-bubble ch2-comb-bubble--minh">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_5_MINH_CUES}
              currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
              isComplete={isDone || stepIndex > 1}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-comb-bubble ch2-comb-bubble--an">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_5_AN_CUES}
              currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
              isComplete={isDone || stepIndex > 2}
              className="ch2-bubble-text"
            />
          </div>
        </div>

        <TimedTypewriterText
          cues={CH2_2_5_OUTRO_CUES}
          currentTimeSec={stepIndex === 3 ? stepTimeSec : 0}
          isComplete={isDone}
          className="ch2-overlay-narrative ch2-comb-outro"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 10: 2.6 Rock Postbox & "BƯU ĐIỆN RIÊNG" (Sticky 427:77) ==================== */
interface SceneCh2RockPostboxProps {
  isActive: boolean;
}

export function SceneCh2RockPostbox({ isActive }: SceneCh2RockPostboxProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_6_STEPS, {
    isActive,
  });

  const rockClear = isDone || stepIndex > 0 || stepTimeSec >= 11.5;
  const letterSlideIn = isDone || stepIndex >= 1;
  const b1Shown = isDone || stepIndex >= 1;
  const b2Shown = isDone || stepIndex >= 2;
  const b3Shown = isDone || stepIndex >= 3;

  return (
    <section
      className={`cinema-illustrated-scene ch2-postbox-scene ${isActive ? 'is-scene-entered' : ''} ${
        rockClear ? 'is-rock-clear' : ''
      } ${letterSlideIn ? 'is-letter-slid' : ''} ${b1Shown ? 'is-b1-shown' : ''} ${
        b2Shown ? 'is-b2-shown' : ''
      } ${b3Shown ? 'is-b3-shown' : ''}`}
      aria-labelledby="heading-ch2-2-6"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-6" className="sr-only">
        Hốc đá bên bụi mua trở thành Bưu điện riêng của An và Minh
      </h2>

      <img
        src={assetUrl('assets/images/ch2-rock-postbox.png')}
        alt="Hốc đá nhỏ nằm bên bụi mua ven đường Truông Bồn"
        className="cinema-artwork-bg ch2-postbox-art"
      />

      <div className="ch2-sliding-letter" aria-hidden="true">
        <img src={assetUrl('assets/icons/open-envelope.svg')} alt="" width={42} height={38} />
      </div>

      <div className="ch2-left-scrim" aria-hidden="true" />

      <div className="ch2-postbox-content">
        <TimedTypewriterText
          cues={CH2_2_6_INTRO_CUES}
          currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
          isComplete={isDone || stepIndex > 0}
          className="ch2-overlay-narrative"
        />

        <div className="ch2-postbox-bubbles">
          <div className="ch2-postbox-bubble ch2-postbox-bubble--1">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_6_AN_CUES}
              currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
              isComplete={isDone || stepIndex > 1}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-postbox-bubble ch2-postbox-bubble--2">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_6_MINH_CUES}
              currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
              isComplete={isDone || stepIndex > 2}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-postbox-bubble ch2-postbox-bubble--3">
            <img src={assetUrl('assets/images/bubble-right.png')} alt="" aria-hidden="true" />
            <TimedTypewriterText
              cues={CH2_2_6_NO_STAMP_CUES}
              currentTimeSec={stepIndex === 3 ? stepTimeSec : 0}
              isComplete={isDone}
              className="ch2-bubble-text"
            />
          </div>
        </div>

        <p className={`ch2-private-post-badge ${isDone ? 'is-visible' : ''}`}>BƯU ĐIỆN RIÊNG</p>
      </div>
    </section>
  );
}

/* ==================== Scene 11: 2.7 Chapter 2 Closing Quote (Dissolve -> Dip to Black to Ch3) ==================== */
interface SceneCh2ClosingProps {
  isActive: boolean;
}

export function SceneCh2Closing({ isActive }: SceneCh2ClosingProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_7_STEPS, { isActive });

  return (
    <section
      className="ch2-closing-scene parchment-ch3"
      aria-labelledby="heading-ch2-2-7"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-7" className="sr-only">
        Lời kết Chương 2 — Bưu điện kỳ lạ của tuổi hai mươi
      </h2>

      <div className="ch2-closing-card">
        <img
          src={assetUrl('assets/images/ch2-text-scroll-bg.png')}
          alt=""
          aria-hidden="true"
          className="ch2-closing-paper-bg"
        />
        <TimedTypewriterText
          cues={CH2_2_7_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-closing-quote"
        />
      </div>
    </section>
  );
}
