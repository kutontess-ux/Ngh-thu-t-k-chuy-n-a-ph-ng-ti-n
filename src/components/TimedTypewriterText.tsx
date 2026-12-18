import { useEffect, useMemo, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';

export interface TimedCue {
  text: string;
  /** Start time relative to the active timeline step (seconds) */
  startSec: number;
  /** End time relative to the active timeline step (seconds) */
  endSec: number;
}

interface TimedTypewriterTextProps {
  cues: readonly TimedCue[];
  currentTimeSec: number;
  isComplete?: boolean;
  as?: 'p' | 'blockquote' | 'h1' | 'h2' | 'span';
  className?: string;
}

const graphemeSegmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter('vi', { granularity: 'grapheme' })
    : null;

function splitGraphemes(text: string): string[] {
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(text), (seg) => seg.segment);
  }
  return Array.from(text);
}

export function TimedTypewriterText({
  cues,
  currentTimeSec,
  isComplete = false,
  as = 'p',
  className,
}: TimedTypewriterTextProps) {
  const { textMode } = useAudioSettings();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const prepared = useMemo(() => {
    const cueGraphemes = cues.map((cue, idx) => {
      const prefix = idx > 0 ? ' ' : '';
      return {
        graphemes: splitGraphemes(prefix + cue.text),
        startSec: cue.startSec,
        endSec: cue.endSec,
      };
    });
    const allGraphemes = cueGraphemes.flatMap((c) => c.graphemes);
    const fullText = allGraphemes.join('');
    return { cueGraphemes, allGraphemes, fullText };
  }, [cues]);

  const Tag = as;

  if (prefersReducedMotion || isComplete) {
    return <Tag className={className}>{prepared.fullText}</Tag>;
  }

  // Chế độ "Hiện ngay": mỗi câu hiện trọn vẹn khi tới lượt (vẫn theo nhịp giọng đọc),
  // thay vì chạy từng ký tự. Câu chưa tới lượt vẫn giữ chỗ (trong suốt) để bố cục không nhảy.
  if (textMode === 'instant') {
    return (
      <Tag className={className} aria-label={prepared.fullText}>
        {prepared.cueGraphemes.map((cue, idx) => {
          const text = cue.graphemes.join('');
          const isRevealed = currentTimeSec > cue.startSec;
          return isRevealed ? (
            <span key={`${idx}-shown`} className="tw-shown tw-instant" aria-hidden="true">
              {text}
            </span>
          ) : (
            <span key={`${idx}-pending`} className="tw-pending" aria-hidden="true">
              {text}
            </span>
          );
        })}
      </Tag>
    );
  }

  let revealedCount = 0;
  for (const cue of prepared.cueGraphemes) {
    const count = cue.graphemes.length;
    if (currentTimeSec >= cue.endSec) {
      revealedCount += count;
    } else if (currentTimeSec > cue.startSec) {
      const span = Math.max(0.05, cue.endSec - cue.startSec);
      const ratio = Math.min(1, Math.max(0, (currentTimeSec - cue.startSec) / span));
      revealedCount += Math.floor(ratio * count);
    }
  }

  const total = prepared.allGraphemes.length;
  const clamped = Math.min(total, Math.max(0, revealedCount));
  const tailSize = clamped > 0 && clamped < total ? Math.min(2, clamped) : 0;
  const solidEnd = clamped - tailSize;

  const shownText = prepared.allGraphemes.slice(0, solidEnd).join('');
  const tailText = prepared.allGraphemes.slice(solidEnd, clamped).join('');
  const pendingText = prepared.allGraphemes.slice(clamped).join('');

  return (
    <Tag className={className} aria-label={prepared.fullText}>
      <span className="tw-shown" aria-hidden="true">
        {shownText}
      </span>
      {tailText ? (
        <span className="tw-tail" aria-hidden="true">
          {tailText}
        </span>
      ) : null}
      {pendingText ? (
        <span className="tw-pending" aria-hidden="true">
          {pendingText}
        </span>
      ) : null}
    </Tag>
  );
}
