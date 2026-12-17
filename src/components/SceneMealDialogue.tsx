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

  const rightShown = beat === 2 || (beat === 3 && (isDone || stepIndex >= 1));
  const rightTime =
    beat === 2 ? stepTimeSec : beat === 3 && stepIndex === 1 ? stepTimeSec : 0;

  return (
    <section
      className="cinema-centered-parchment parchment-ch3"
      aria-labelledby="heading-meal-dialogue"
      onClick={skipToEnd}
    >
      <h2 id="heading-meal-dialogue" className="sr-only">
        Cuộc trò chuyện trong bữa cơm ngày 30 tháng 10 năm 1968
      </h2>

      <div
        className="meal-stage"
        role="group"
        aria-label="Phân cảnh đối thoại bữa cơm giữa An và bạn đồng đội"
      >
        <div className={`meal-bubble-left ${beat === 3 ? 'is-wide' : ''}`}>
          <img src="./assets/images/bubble-left.png" alt="" />
        </div>
        <div className="meal-text-left" aria-live="polite">
          <TimedTypewriterText
            as="span"
            cues={leftCues}
            currentTimeSec={leftTime}
            isComplete={leftDone}
          />
        </div>

        <div className={`meal-bubble-right ${rightShown ? 'is-shown' : ''}`}>
          <img src="./assets/images/bubble-right.png" alt="" />
        </div>
        <div
          className={`meal-text-right ${rightShown ? 'is-shown' : ''} ${
            beat === 3 ? 'is-beat-3' : ''
          }`}
          aria-live="polite"
        >
          {beat >= 2 ? (
            <TimedTypewriterText
              as="span"
              cues={rightCues}
              currentTimeSec={rightTime}
              isComplete={isDone}
            />
          ) : null}
        </div>

        <div className="meal-char-friend">
          <img
            src="./assets/images/char-ban-cua-an.png"
            alt="Bạn đồng đội của An đang ngồi ăn cơm trong lán nghỉ"
          />
        </div>

        <div className="meal-prop-kitchen">
          <img src="./assets/images/prop-bep-an.png" alt="Mâm cơm đơn sơ của tiểu đội" />
        </div>

        <div className="meal-char-an">
          <img src="./assets/images/char-an.png" alt="An đang ngồi ăn cơm và trò chuyện" />
        </div>
      </div>
    </section>
  );
}
