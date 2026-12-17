import {
  CH2_2_5_AN_CUES,
  CH2_2_5_INTRO_CUES,
  CH2_2_5_MINH_CUES,
  CH2_2_5_OUTRO_CUES,
  CH2_2_6_0_STEPS,
  CH2_2_6_2_STEPS,
  CH2_2_6_AN_CUES,
  CH2_2_6_INTRO_CUES,
  CH2_2_6_MINH_CUES,
  CH2_2_6_NO_STAMP_CUES,
  CH2_2_7_0_STEPS,
  CH2_2_7_1_STEPS,
  CH2_2_7_CUES,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 13: 2.6 Aluminum Comb Intro (Sticky 595:384) ==================== */
interface SceneCh2CombIntroProps {
  isActive: boolean;
}

export function SceneCh2CombIntro({ isActive }: SceneCh2CombIntroProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_6_0_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ch2-comb-intro-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-6"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-6" className="sr-only">
        Minh dúi vào tay An chiếc lược nhôm làm từ mảnh xác máy bay
      </h2>

      <img
        src={assetUrl('assets/images/ch2-comb-scene.png')}
        alt="Minh đưa tay trao cho An chiếc lược nhôm nhỏ làm từ mảnh xác máy bay"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="ch2-left-scrim" aria-hidden="true" />

      <div className="ch2-left-narrative-wrap">
        <TimedTypewriterText
          cues={CH2_2_5_INTRO_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-overlay-narrative"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 14: 2.6.1 Aluminum Comb Close-Up (Sticky 595:384) ==================== */
interface SceneCh2CombCloseupProps {
  isActive: boolean;
}

export function SceneCh2CombCloseup({ isActive }: SceneCh2CombCloseupProps) {
  return (
    <section
      className={`cinema-illustrated-scene ch2-comb-closeup-scene ${
        isActive ? 'is-scene-entered' : ''
      }`}
      aria-labelledby="heading-ch2-2-6-1"
    >
      <h2 id="heading-ch2-2-6-1" className="sr-only">
        Cận cảnh chiếc lược nhôm giữa hai bàn tay
      </h2>
      <div className="ch2-comb-closeup-crop">
        <img
          src={assetUrl('assets/images/ch2-comb-scene.png')}
          alt="Cận cảnh chiếc lược nhôm nhỏ giũa bằng tay từ mảnh xác máy bay"
          className="ch2-comb-closeup-img"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 15: 2.6.2 Comb Dialogue & Pocket Outro ==================== */
interface SceneCh2CombDialogueProps {
  isActive: boolean;
}

export function SceneCh2CombDialogue({ isActive }: SceneCh2CombDialogueProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_6_2_STEPS, {
    isActive,
  });

  const minhShown = isDone || stepIndex >= 0;
  const anShown = isDone || stepIndex >= 1;
  const outroShown = isDone || stepIndex >= 2;

  return (
    <section
      className={`ch2-comb-dialogue-scene parchment-ch3 ${minhShown ? 'is-minh-shown' : ''} ${
        anShown ? 'is-an-shown' : ''
      } ${outroShown ? 'is-outro-shown' : ''}`}
      aria-labelledby="heading-ch2-2-6-2"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-6-2" className="sr-only">
        Lời trêu đùa khi An nhận chiếc lược nhôm và cất vào túi áo
      </h2>

      <div className="ch2-comb-dialogue-stage">
        <div className="ch2-comb-dialogue-row">
          <div className="ch2-comb-bubble ch2-comb-bubble--minh">
            <TimedTypewriterText
              cues={CH2_2_5_MINH_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-comb-bubble ch2-comb-bubble--an">
            <TimedTypewriterText
              cues={CH2_2_5_AN_CUES}
              currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
              isComplete={isDone || stepIndex > 1}
              className="ch2-bubble-text"
            />
          </div>
        </div>

        <TimedTypewriterText
          cues={CH2_2_5_OUTRO_CUES}
          currentTimeSec={stepIndex === 2 ? stepTimeSec : 0}
          isComplete={isDone}
          className="ch2-comb-pocket-narrative"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 17: 2.7 Rock Postbox Intro (Sticky 595:385) ==================== */
interface SceneCh2RockPostboxProps {
  isActive: boolean;
}

export function SceneCh2RockPostbox({ isActive }: SceneCh2RockPostboxProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_7_0_STEPS, { isActive });

  const rockClear = isDone || stepTimeSec >= 7.5;
  const letterSlideIn = isDone || stepTimeSec >= 12.5;

  return (
    <section
      className={`cinema-illustrated-scene ch2-postbox-scene ${isActive ? 'is-scene-entered' : ''} ${
        rockClear ? 'is-rock-clear' : ''
      } ${letterSlideIn ? 'is-letter-slid' : ''}`}
      aria-labelledby="heading-ch2-2-7"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-7" className="sr-only">
        Hốc đá nhỏ nằm bên bụi mua ven đường Truông Bồn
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

      <div className="ch2-left-narrative-wrap">
        <TimedTypewriterText
          cues={CH2_2_6_INTRO_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-overlay-narrative"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 18: 2.7.1 Rock Postbox Dialogue & "BƯU ĐIỆN RIÊNG" (Sticky 595:385) ==================== */
interface SceneCh2PostboxDialogueClosingProps {
  isActive: boolean;
}

export function SceneCh2PostboxDialogueClosing({ isActive }: SceneCh2PostboxDialogueClosingProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_7_1_STEPS, {
    isActive,
  });

  const b1Shown = isDone || stepIndex >= 0;
  const b2Shown = isDone || stepIndex >= 1;
  const b3Shown = isDone || stepIndex >= 2;
  const closingShown = isDone || stepIndex >= 3;

  return (
    <section
      className={`ch2-postbox-final-scene parchment-ch3 ${b1Shown ? 'is-b1-shown' : ''} ${
        b2Shown ? 'is-b2-shown' : ''
      } ${b3Shown ? 'is-b3-shown' : ''} ${closingShown ? 'is-closing-shown' : ''}`}
      aria-labelledby="heading-ch2-2-7-1"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch2-2-7-1" className="sr-only">
        Hốc đá trở thành Bưu điện riêng của tuổi hai mươi giữa khói bom Truông Bồn
      </h2>

      <div className="ch2-postbox-final-inner">
        <div className="ch2-postbox-final-bubbles">
          <div className="ch2-postbox-bubble ch2-postbox-bubble--1 ch2-postbox-bubble--left">
            <TimedTypewriterText
              cues={CH2_2_6_AN_CUES}
              currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
              isComplete={isDone || stepIndex > 0}
              className="ch2-bubble-text"
            />
          </div>

          <div className="ch2-postbox-right-group">
            <p className="ch2-speaker-note">— Minh nhìn gốc đá rồi cười</p>
            <div className="ch2-postbox-bubble ch2-postbox-bubble--2">
              <TimedTypewriterText
                cues={CH2_2_6_MINH_CUES}
                currentTimeSec={stepIndex === 1 ? stepTimeSec : stepIndex > 1 ? 999 : 0}
                isComplete={isDone || stepIndex > 1}
                className="ch2-bubble-text"
              />
            </div>
          </div>

          <div className="ch2-postbox-bubble ch2-postbox-bubble--3 ch2-postbox-bubble--left">
            <TimedTypewriterText
              cues={CH2_2_6_NO_STAMP_CUES}
              currentTimeSec={stepIndex === 2 ? stepTimeSec : stepIndex > 2 ? 999 : 0}
              isComplete={isDone || stepIndex > 2}
              className="ch2-bubble-text"
            />
          </div>
        </div>

        <div className="ch2-closing-card ch2-closing-card--compact">
          <img
            src={assetUrl('assets/images/ch2-text-scroll-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-closing-paper-bg"
          />
          <TimedTypewriterText
            cues={CH2_2_7_CUES}
            currentTimeSec={stepIndex === 3 ? stepTimeSec : 0}
            isComplete={isDone}
            className="ch2-closing-quote ch2-closing-quote--compact"
          />
        </div>

        <p className={`ch2-private-post-badge ch2-private-post-badge--center ${isDone ? 'is-visible' : ''}`}>
          BƯU ĐIỆN RIÊNG
        </p>
      </div>
    </section>
  );
}
