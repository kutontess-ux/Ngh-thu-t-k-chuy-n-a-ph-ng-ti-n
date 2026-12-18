import {
  CH4_MEAL_BEAT1_STEPS,
  CH4_MEAL_BEAT2_STEPS,
  CH4_MEAL_BEAT3_STEPS,
  CH4_MEAL_LEFT_1_2_CUES,
  CH4_MEAL_LEFT_3_CUES,
  CH4_MEAL_RIGHT_2_CUES,
  CH4_MEAL_RIGHT_3_CUES,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

export type DialogueBeat = 1 | 2 | 3;

interface SceneMealDialogueProps {
  beat: DialogueBeat;
  isActive: boolean;
}

export function SceneMealDialogue({ beat, isActive }: SceneMealDialogueProps) {
  const steps =
    beat === 1
      ? CH4_MEAL_BEAT1_STEPS
      : beat === 2
        ? CH4_MEAL_BEAT2_STEPS
        : CH4_MEAL_BEAT3_STEPS;

  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(steps, {
    isActive,
    resetKey: beat,
    startDelaySec: beat === 1 ? 1 : 0.5,
  });

  const leftCues = beat === 3 ? CH4_MEAL_LEFT_3_CUES : CH4_MEAL_LEFT_1_2_CUES;
  const rightCues = beat === 3 ? CH4_MEAL_RIGHT_3_CUES : CH4_MEAL_RIGHT_2_CUES;

  const leftTime = beat === 2 ? 999 : stepIndex === 0 ? stepTimeSec : 999;
  const leftDone = beat === 2 || isDone || (beat === 3 && stepIndex > 0);
  // Nhịp 1: chỉ hiện bóng thoại khi lời thoại bắt đầu chạy (tránh khung trống ~1s)
  const leftShown = beat >= 2 || isDone || stepIndex > 0 || stepTimeSec > 0;

  const rightShown = beat === 2 || (beat === 3 && (isDone || stepIndex >= 1));
  const rightTime =
    beat === 2 ? stepTimeSec : beat === 3 && stepIndex === 1 ? stepTimeSec : 0;

  return (
    <section
      className="meal-hut-scene parchment-ch3"
      aria-labelledby="heading-meal-dialogue"
      onClick={skipToEnd}
    >
      <h2 id="heading-meal-dialogue" className="sr-only">
        Cuộc trò chuyện trong bữa cơm ngày 30 tháng 10 năm 1968
      </h2>

      <img
        src={assetUrl('assets/images/ch4-meal-hut.jpg')}
        alt="Ba nữ thanh niên xung phong ngồi quây quần bên ngọn đèn dầu và nồi khoai trong lán nghỉ"
        className="meal-hut-bg"
      />

      <div
        className="meal-bubbles-layer"
        role="group"
        aria-label="Phân cảnh đối thoại bữa cơm giữa An và bạn đồng đội"
      >
        <div
          className={`ch2-bubble-card meal-card-left ${leftShown ? 'is-shown' : ''}`}
          aria-live="polite"
        >
          <TimedTypewriterText
            as="span"
            cues={leftCues}
            currentTimeSec={leftTime}
            isComplete={leftDone}
            className="ch2-bubble-text ch2-bubble-text--comic meal-card-text"
          />
        </div>

        <div
          className={`ch2-bubble-card meal-card-right ${rightShown ? 'is-shown' : ''}`}
          aria-live="polite"
        >
          {beat >= 2 ? (
            <TimedTypewriterText
              as="span"
              cues={rightCues}
              currentTimeSec={rightTime}
              isComplete={isDone}
              className="ch2-bubble-text ch2-bubble-text--comic meal-card-text"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
