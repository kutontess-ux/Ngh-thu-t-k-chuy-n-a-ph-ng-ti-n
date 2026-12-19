import { useEffect, useRef } from 'react';
import {
  CH3_3_5_1_LEAD_CUES,
  CH3_3_5_1_REPLY_CUES,
  CH3_3_5_1_STEPS,
  CH3_3_5_2_CUES,
  CH3_3_5_2_STEPS,
  CH3_3_6_1_PARA1_CUES,
  CH3_3_6_1_PARA2_CUES,
  CH3_3_6_1_STEPS,
  CH3_3_6_2_CUES,
  CH3_3_6_2_STEPS,
} from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useQueuedDialogueAudio, type QueuedVoiceClip } from '../hooks/useQueuedDialogueAudio';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== 3.5.1: Promise Quote + Hoa Mua & Letter Artwork (Sequential Scroll + Queued Audio) ==================== */
const CH3_PROMISE_VOICES: Record<'lead' | 'reply', QueuedVoiceClip> = {
  lead: {
    src: CH3_3_5_1_STEPS[0].src,
    clipStart: CH3_3_5_1_STEPS[0].clipStart,
    clipEnd: CH3_3_5_1_STEPS[0].clipEnd,
    durationSec: CH3_3_5_1_STEPS[0].fallbackDuration,
  },
  reply: {
    src: CH3_3_5_1_STEPS[1].src,
    clipStart: CH3_3_5_1_STEPS[1].clipStart,
    clipEnd: CH3_3_5_1_STEPS[1].clipEnd,
    durationSec: CH3_3_5_1_STEPS[1].fallbackDuration,
  },
};

interface SceneCh3PromiseProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh3Promise({ scrollRef, isActive }: SceneCh3PromiseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = reducedMotion ? 1 : progress;

  const replyShown = p >= 0.48;

  const { times, done, enqueue } = useQueuedDialogueAudio(CH3_PROMISE_VOICES, isActive);

  useEffect(() => {
    if (!isActive) return;
    enqueue('lead');
    if (replyShown) enqueue('reply');
  }, [isActive, replyShown, enqueue]);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer">
      <div ref={trackRef} className="ch3-promise-track">
        <section
          className={`cinema-illustrated-scene ch3-quote-scene ch3-promise-sticky ${
            isActive ? 'is-scene-entered' : ''
          }`}
          aria-labelledby="heading-ch3-3-5-1"
        >
          <h2 id="heading-ch3-3-5-1" className="sr-only">
            Lời hẹn ngày hòa bình trên con đường Truông Bồn
          </h2>

          <img
            src={assetUrl('assets/images/ch3-3-5-1-letter-hoamua.jpg')}
            alt="Trang giấy vở gấp tư đặt cạnh nhành hoa mua tím, chiếc lược nhôm và cây bút máy trên mặt bàn gỗ"
            className="cinema-artwork-bg cinema-ken-burns ch3-promise-art"
          />

          <div className="ch3-promise-scrim" aria-hidden="true" />

          <div className="ch3-promise-layout">
            <TimedTypewriterText
              as="blockquote"
              cues={CH3_3_5_1_LEAD_CUES}
              currentTimeSec={times.lead}
              isComplete={done.lead}
              className="ch3-promise-quote ch3-quote-lead"
            />

            <TimedTypewriterText
              cues={CH3_3_5_1_REPLY_CUES}
              currentTimeSec={replyShown ? times.reply : 0}
              isComplete={done.reply}
              className={`ch3-promise-quote ch3-quote-reply ${replyShown ? 'is-shown' : ''}`}
            />
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để xem lời đáp ({replyShown ? '2 / 2' : '1 / 2'}) ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== 3.5.2: Pressed Flower Narrative (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3PressedFlowerProps {
  isActive: boolean;
}

export function SceneCh3PressedFlower({ isActive }: SceneCh3PressedFlowerProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_5_2_STEPS, { isActive });

  return (
    <section
      className="scene-single-copy-wrap parchment-ch3"
      aria-labelledby="heading-ch3-3-5-2"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-5-2" className="sr-only">
        Cánh hoa mua ép vào trang vở
      </h2>

      <TimedTypewriterText
        cues={CH3_3_5_2_CUES}
        currentTimeSec={stepTimeSec}
        isComplete={isDone}
        className="ch3-narrative-copy"
      />
    </section>
  );
}

/* ==================== 3.6.1: Rainy Weeks & Empty Postbox Wait (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3RainWaitProps {
  isActive: boolean;
}

export function SceneCh3RainWait({ isActive }: SceneCh3RainWaitProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_6_1_STEPS, {
    isActive,
  });

  const para1Done = isDone || stepIndex > 0;
  const para2Time = isDone ? 999 : stepIndex === 1 ? stepTimeSec : 0;

  return (
    <section
      className="scene-single-copy-wrap parchment-ch3"
      aria-labelledby="heading-ch3-3-6-1"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-6-1" className="sr-only">
        Những tuần mưa lũ và hốc đá trống không
      </h2>

      <div className="ch3-narrative-stack">
        <TimedTypewriterText
          cues={CH3_3_6_1_PARA1_CUES}
          currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
          isComplete={para1Done}
          className="ch3-narrative-copy"
        />
        <TimedTypewriterText
          cues={CH3_3_6_1_PARA2_CUES}
          currentTimeSec={para2Time}
          isComplete={isDone}
          className="ch3-narrative-copy"
        />
      </div>
    </section>
  );
}

/* ==================== 3.6.2: Empty Postbox in Rain + Quote (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3EmptyPostboxProps {
  isActive: boolean;
}

export function SceneCh3EmptyPostbox({ isActive }: SceneCh3EmptyPostboxProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_6_2_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ch3-quote-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch3-3-6-2"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-6-2" className="sr-only">
        Hốc đá trống giữa mưa chiều và lời nhắn gửi của An
      </h2>

      <img
        src={assetUrl('assets/images/ch3-3-6-2-empty-postbox.jpg')}
        alt="Hốc đá rêu phong trống không dưới gốc cây mua già ven đường Truông Bồn giữa cơn mưa chiều"
        className="cinema-artwork-bg cinema-ken-burns ch3-empty-art"
      />

      <div className="ch3-rain-veil" aria-hidden="true" />
      <div className="ch3-empty-scrim" aria-hidden="true" />

      <div className="ch3-empty-layout">
        <TimedTypewriterText
          as="blockquote"
          cues={CH3_3_6_2_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch3-empty-quote"
        />
      </div>
    </section>
  );
}
