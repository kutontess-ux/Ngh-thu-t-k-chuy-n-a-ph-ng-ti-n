import { useEffect, useRef, useState } from 'react';
import {
  CH4_4_2_1_CUES,
  CH4_4_2_1_LETTER_CUES,
  CH4_4_2_1_LETTER_STEPS,
  CH4_4_2_1_STEPS,
} from '../data/voiceoverCues';
import { useAudioSettings } from '../context/AudioSettingsContext';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { closeTopLayer, installLightDismissFallback } from '../utils/dialogHelpers';
import { playLetterRustleSfx } from '../utils/playSfx';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneBunkerTextProps {
  isActive: boolean;
}

export function SceneBunkerText({ isActive }: SceneBunkerTextProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH4_4_2_1_STEPS, { isActive });

  return (
    <section
      className="scene-single-copy-wrap parchment-ch3"
      aria-labelledby="heading-bunker-text"
      onClick={skipToEnd}
    >
      <h2 id="heading-bunker-text" className="sr-only">
        Trong căn hầm trú ẩn đêm 30 tháng 10
      </h2>

      <TimedTypewriterText
        cues={CH4_4_2_1_CUES}
        currentTimeSec={stepTimeSec}
        isComplete={isDone}
        className="scene-bunker-copy"
      />
    </section>
  );
}

interface SceneBunkerNotebookProps {
  onAdvanceScene: () => void;
  onLetterOpenChange: (isOpen: boolean) => void;
}

export function SceneBunkerNotebook({
  onAdvanceScene,
  onLetterOpenChange,
}: SceneBunkerNotebookProps) {
  const { isMuted } = useAudioSettings();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const holdTimerRef = useRef<number>(0);
  const pressOriginRef = useRef<{ x: number; y: number } | null>(null);

  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 });
  const [letterSpot, setLetterSpot] = useState({ x: 50, y: 45 });
  const [isFullyLit, setIsFullyLit] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { stepTimeSec, isDone } = useSyncedTimeline(CH4_4_2_1_LETTER_STEPS, {
    isActive: isDialogOpen,
    startDelaySec: 0.5,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
      setIsFullyLit(false);
      setIsDialogOpen(false);
      onLetterOpenChange(false);
      triggerBtnRef.current?.focus();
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
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
      removeFallback();
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [onLetterOpenChange]);

  const handleOpenLetter = (event: React.MouseEvent) => {
    event.stopPropagation();
    playLetterRustleSfx(isMuted);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      setIsFullyLit(false);
      setLetterSpot({ x: 50, y: 45 });
      setIsDialogOpen(true);
      onLetterOpenChange(true);
      dialog.showModal();
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    setSpotPos({ x, y });
  };

  const clearHoldTimer = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = 0;
    }
    pressOriginRef.current = null;
  };

  const handleLetterPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width && rect.height) {
      const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
      setLetterSpot({ x, y });
    }
    clearHoldTimer();
    pressOriginRef.current = { x: event.clientX, y: event.clientY };
    holdTimerRef.current = window.setTimeout(() => {
      setIsFullyLit((prev) => !prev);
      holdTimerRef.current = 0;
    }, 420);
  };

  const handleLetterPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    setLetterSpot({ x, y });

    if (pressOriginRef.current && holdTimerRef.current) {
      const dist = Math.hypot(
        event.clientX - pressOriginRef.current.x,
        event.clientY - pressOriginRef.current.y,
      );
      if (dist > 10) {
        clearHoldTimer();
      }
    }
  };

  return (
    <>
      <section
        className="cinema-bunker-bg"
        onPointerMove={handlePointerMove}
        onClick={onAdvanceScene}
        aria-label="Căn hầm trú ẩn. Chạm vào trang sổ để mở thư tay, hoặc chạm nền tối để sang cảnh tiếp theo."
      >
        <div className="bunker-stage">
          <img
            src={assetUrl('assets/images/scene-4-2-bunker.png')}
            alt="An ngồi viết thư dưới ánh đèn trong căn hầm trú ẩn"
            className="bunker-bg-img"
            width={1440}
            height={822}
          />

          <div className="bunker-notebook-hotspot">
            <button
              ref={triggerBtnRef}
              type="button"
              className="bunker-notebook-btn"
              onClick={handleOpenLetter}
              aria-label="Mở đọc bức thư tay của An trong cuốn sổ"
            >
              <span className="bunker-letter-cue">
                <span className="bunker-letter-cue-dot" aria-hidden="true" />
                Chạm để đọc lá thư
              </span>
            </button>
          </div>
        </div>

        <div
          className="bunker-flashlight"
          style={
            {
              '--spot-x': `${spotPos.x}%`,
              '--spot-y': `${spotPos.y}%`,
            } as React.CSSProperties
          }
          aria-hidden="true"
        />
      </section>

      {/* Top-layer <dialog> placed outside <section> so clicks inside never bubble to onAdvanceScene */}
      <dialog
        ref={dialogRef}
        className="letter-dialog"
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        aria-labelledby="letter-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <h3 id="letter-dialog-title" className="sr-only">
          Lá thư tay An viết cho Minh đêm 30 tháng 10 năm 1968
        </h3>

        <div
          className="letter-paper-frame"
          onPointerDown={handleLetterPointerDown}
          onPointerMove={handleLetterPointerMove}
          onPointerUp={clearHoldTimer}
          onPointerCancel={clearHoldTimer}
          onPointerLeave={clearHoldTimer}
          onDoubleClick={() => setIsFullyLit((prev) => !prev)}
          role="region"
          aria-label="Lá thư viết tay của An: Anh còn nhớ lời hẹn đưa em qua Truông Bồn vào ban ngày không? Em vẫn giữ chiếc lược anh cho. Khi mô gặp, anh sửa giúp em một chiếc răng bị cong nghe. Còn nhiều chuyện em muốn kể lắm, thôi để dành đến lần gặp sau. Em đợi anh. Di chuột hoặc kéo ngón tay để soi đèn pin; nhấp đúp hoặc nhấn giữ để bật sáng cả trang; chạm ra ngoài hoặc nhấn Esc để đóng."
        >
          <div className="letter-handwritten-wrap">
            <img
              src={assetUrl('assets/images/letter-handwritten.png')}
              alt="Anh còn nhớ lời hẹn đưa em qua Truông Bồn vào ban ngày không? Em vẫn giữ chiếc lược anh cho. Khi mô gặp, anh sửa giúp em một chiếc răng bị cong nghe. Còn nhiều chuyện em muốn kể lắm, thôi để dành đến lần gặp sau. Em đợi anh."
            />
          </div>

          <div
            className={`letter-flashlight-mask ${isFullyLit ? 'is-fully-lit' : ''}`}
            style={
              {
                '--letter-spot-x': `${letterSpot.x}%`,
                '--letter-spot-y': `${letterSpot.y}%`,
              } as React.CSSProperties
            }
            aria-hidden="true"
          />

          <div className="ch4-letter-audio-caption">
            <TimedTypewriterText
              cues={CH4_4_2_1_LETTER_CUES}
              currentTimeSec={stepTimeSec}
              isComplete={isDone}
              className="ch4-letter-audio-text"
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
