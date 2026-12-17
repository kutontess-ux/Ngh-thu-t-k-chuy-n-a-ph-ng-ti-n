import { useEffect, useRef, useState } from 'react';
import {
  CH3_3_4_1_CUES,
  CH3_3_4_1_STEPS,
  CH3_3_4_2_CUES,
  CH3_3_4_2_STEPS,
  CH3_LETTER_AN_CUES,
  CH3_LETTER_AN_STEPS,
  CH3_LETTER_MINH_CUES,
  CH3_LETTER_MINH_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { closeTopLayer, installLightDismissFallback } from '../utils/dialogHelpers';
import { TimedTypewriterText } from './TimedTypewriterText';

export type Ch3LetterTab = 'an' | 'minh';

const LETTER_HEADINGS: Record<Ch3LetterTab, { label: string; heading: string; signature: string }> =
  {
    an: {
      label: 'Thư An gửi Minh',
      heading: 'Thư An gửi Minh (hốc đá Truông Bồn, tháng 8 – 10/1968)',
      signature: '— O An',
    },
    minh: {
      label: 'Thư Minh hồi đáp',
      heading: 'Thư Minh hồi đáp An (trên những chuyến xe vượt trọng điểm)',
      signature: '— Anh Minh',
    },
  };

function ReadLetterButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="ch3-read-letter-btn"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <img
        src={assetUrl('assets/icons/open-envelope.svg')}
        alt=""
        width={35}
        height={32}
        className="ch3-read-letter-icon"
      />
      <span>Đọc thư</span>
    </button>
  );
}

/* ==================== 3.4.1: An Writing in Bunker (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3BunkerWriteProps {
  isActive: boolean;
  isPaused: boolean;
  onOpenLetters: (tab: Ch3LetterTab) => void;
}

export function SceneCh3BunkerWrite({
  isActive,
  isPaused,
  onOpenLetters,
}: SceneCh3BunkerWriteProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_4_1_STEPS, {
    isActive,
    isPaused,
  });

  return (
    <section
      className={`cinema-illustrated-scene ch3-bunker-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch3-3-4-1"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-4-1" className="sr-only">
        An viết thư dưới ánh đèn pin trong căn hầm trú ẩn
      </h2>

      <img
        src={assetUrl('assets/images/ch3-3-4-1-bunker-writing.jpg')}
        alt="An ngồi bó gối trong căn hầm đất chữ A tối ẩm, nắn nót viết thư lên cuốn vở đặt trên đầu gối dưới ánh đèn pin che mũ tai bèo"
        className="cinema-artwork-bg cinema-ken-burns ch3-bunker-art"
      />

      <div className="ch3-bunker-scrim" aria-hidden="true" />

      <div className="ch3-bunker-content">
        <TimedTypewriterText
          cues={CH3_3_4_1_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch3-bunker-narrative"
        />

        <ReadLetterButton onClick={() => onOpenLetters('an')} />
      </div>
    </section>
  );
}

/* ==================== 3.4.2: Writing Detail (Dissolve + Voiceover Typewriter) ==================== */
interface SceneCh3WritingDetailProps {
  isActive: boolean;
  isPaused: boolean;
  onOpenLetters: (tab: Ch3LetterTab) => void;
}

export function SceneCh3WritingDetail({
  isActive,
  isPaused,
  onOpenLetters,
}: SceneCh3WritingDetailProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH3_3_4_2_STEPS, {
    isActive,
    isPaused,
  });

  return (
    <section
      className={`cinema-illustrated-scene ch3-writing-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch3-3-4-2"
      onClick={skipToEnd}
    >
      <h2 id="heading-ch3-3-4-2" className="sr-only">
        Những câu chuyện kể trong thư giữa hai người
      </h2>

      <img
        src={assetUrl('assets/images/ch3-scene-3-4-2-bg.png')}
        alt="Đôi tay người chiến sĩ viết thư tay trên trang giấy kẻ ngang cạnh chiếc mũ sao vàng trên mặt bàn gỗ"
        className="cinema-artwork-bg ch3-writing-bg"
      />

      <div className="ch3-writing-scrim" aria-hidden="true" />

      <div className="ch3-writing-content">
        <TimedTypewriterText
          cues={CH3_3_4_2_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch3-writing-narrative"
        />

        <ReadLetterButton onClick={() => onOpenLetters('minh')} />
      </div>
    </section>
  );
}

/* ==================== Shared Top-Layer Dialog for Exchanged Letters ==================== */
interface Ch3LettersModalProps {
  isOpen: boolean;
  activeTab: Ch3LetterTab;
  onTabChange: (tab: Ch3LetterTab) => void;
  onClose: () => void;
}

export function Ch3LettersModal({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
}: Ch3LettersModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [isPrintReadable, setIsPrintReadable] = useState(false);

  const steps = activeTab === 'an' ? CH3_LETTER_AN_STEPS : CH3_LETTER_MINH_STEPS;
  const cues = activeTab === 'an' ? CH3_LETTER_AN_CUES : CH3_LETTER_MINH_CUES;

  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(steps, {
    isActive: isOpen,
    resetKey: activeTab,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onCloseRef.current();
      const opener = lastFocusedRef.current;
      if (opener && opener.isConnected) {
        opener.focus();
      }
      lastFocusedRef.current = null;
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void closeTopLayer(dialog);
    };

    const removeFallback = installLightDismissFallback(dialog, () => {
      void closeTopLayer(dialog);
    });

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    return () => {
      removeFallback();
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      if (document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      void closeTopLayer(dialog);
    }
  }, [isOpen]);

  const meta = LETTER_HEADINGS[activeTab];

  return (
    <dialog
      ref={dialogRef}
      className="letter-dialog ch3-letters-dialog"
      aria-labelledby="ch3-letters-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <h3 id="ch3-letters-modal-title" className="sr-only">
        {meta.heading}
      </h3>

      <div className="ch3-letter-card">
        <div className="ch3-letter-paper-bg" aria-hidden="true">
          <img
            src={assetUrl('assets/images/ch3-letter-paper-bg.png')}
            alt=""
            className="ch3-letter-paper-img"
          />
          <div className="ch3-letter-paper-wash" />
        </div>

        <div className="ch3-letter-toolbar">
          <div className="ch3-letter-tabs" role="tablist" aria-label="Chọn lá thư">
            {(['an', 'minh'] as const).map((tabKey) => (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={activeTab === tabKey}
                className={`ch3-letter-tab ${activeTab === tabKey ? 'is-selected' : ''}`}
                onClick={() => onTabChange(tabKey)}
              >
                {LETTER_HEADINGS[tabKey].label}
              </button>
            ))}
          </div>

          <div className="ch3-letter-actions">
            <button
              type="button"
              className="ch3-letter-font-toggle"
              aria-pressed={isPrintReadable}
              onClick={() => setIsPrintReadable((prev) => !prev)}
            >
              {isPrintReadable ? 'Xem nét viết tay' : 'Chữ in dễ đọc'}
            </button>

            <button
              type="button"
              className="ch3-letter-close-btn"
              aria-label="Đóng hộp thư"
              onClick={() => {
                if (dialogRef.current) void closeTopLayer(dialogRef.current);
              }}
            >
              ×
            </button>
          </div>
        </div>

        <div
          className="ch3-letter-body"
          role="tabpanel"
          aria-label={meta.heading}
          onClick={skipToEnd}
        >
          <TimedTypewriterText
            cues={cues}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
            className={`ch3-letter-prose ${isPrintReadable ? 'is-print-mode' : ''}`}
          />
          <p className={`ch3-letter-sign ${isPrintReadable ? 'is-print-mode' : ''}`}>
            {meta.signature}
          </p>
        </div>
      </div>
    </dialog>
  );
}
