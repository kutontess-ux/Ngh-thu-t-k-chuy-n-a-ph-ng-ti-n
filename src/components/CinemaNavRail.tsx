import { useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import { CHAPTER_4_START_INDEX, TOTAL_SCENES } from '../hooks/useCinemaNavigation';

interface NavMilestone {
  label: string;
  sceneIndex: number;
  matchRange: [number, number];
  chapterStart?: boolean;
}

const MILESTONES: NavMilestone[] = [
  // Chương 3 (0..12)
  { label: 'Chương 3 · Ánh đèn pin', sceneIndex: 0, matchRange: [0, 0] },
  { label: 'Hốc đá ven đường', sceneIndex: 1, matchRange: [1, 1] },
  { label: 'Tư liệu TNXP', sceneIndex: 2, matchRange: [2, 2] },
  { label: 'Sinh hoạt lán nghỉ', sceneIndex: 3, matchRange: [3, 4] },
  { label: 'Chiếc lược & Tiếng cười', sceneIndex: 5, matchRange: [5, 6] },
  { label: 'Thư trong căn hầm', sceneIndex: 7, matchRange: [7, 8] },
  { label: 'Lời hẹn hòa bình', sceneIndex: 9, matchRange: [9, 10] },
  { label: 'Mưa lũ & Hốc đá trống', sceneIndex: 11, matchRange: [11, 12] },
  // Chương 4 (13..26)
  { label: 'Chương 4 · 30/10/1968', sceneIndex: 13, matchRange: [13, 13], chapterStart: true },
  { label: 'Trong lán nghỉ', sceneIndex: 14, matchRange: [14, 16] },
  { label: 'Căn hầm trú ẩn', sceneIndex: 17, matchRange: [17, 17] },
  { label: 'Cuốn sổ & Thư tay', sceneIndex: 18, matchRange: [18, 18] },
  { label: 'Hốc đá gửi thư', sceneIndex: 19, matchRange: [19, 19] },
  { label: 'Rạng sáng 31/10', sceneIndex: 20, matchRange: [20, 20] },
  { label: 'Trận bom B-52', sceneIndex: 21, matchRange: [21, 23] },
  { label: 'Minh trở lại', sceneIndex: 24, matchRange: [24, 24] },
  { label: 'Chiếc lược bạc', sceneIndex: 25, matchRange: [25, 25] },
  { label: 'Tưởng niệm 13 liệt sĩ', sceneIndex: 26, matchRange: [26, 26] },
];

interface CinemaNavRailProps {
  activeIndex: number;
  onSelectScene: (sceneIndex: number) => void;
}

export function CinemaNavRail({ activeIndex, onSelectScene }: CinemaNavRailProps) {
  const progress = activeIndex / (TOTAL_SCENES - 1);
  const isChapter4 = activeIndex >= CHAPTER_4_START_INDEX;
  const [isTopNavVisible, setIsTopNavVisible] = useState(false);
  const {
    isMuted,
    toggleMuted,
    isAutoplayBlocked,
    clearAutoplayBlocked,
    previewBgmName,
    setPreviewBgmFile,
  } = useAudioSettings();
  const bgmInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (event.clientY <= 68) {
        setIsTopNavVisible(true);
      } else if (event.clientY > 116) {
        setIsTopNavVisible(false);
      }
    };

    const onMouseLeaveWindow = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        setIsTopNavVisible(false);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
    };
  }, []);

  const handleSelectChapter = (sceneIndex: number) => {
    onSelectScene(sceneIndex);
    setIsTopNavVisible(false);
  };

  const handleAudioClick = () => {
    if (isAutoplayBlocked) {
      clearAutoplayBlocked();
    } else {
      toggleMuted();
    }
  };

  const audioLabel = isMuted
    ? 'Giọng đọc: Tắt'
    : isAutoplayBlocked
      ? 'Chạm để bật giọng đọc'
      : 'Giọng đọc: Bật';

  return (
    <>
      <div className="cinema-progress-bar" aria-hidden="true">
        <div
          className="cinema-progress-fill"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>

      <header
        className={`top-chapter-nav ${isTopNavVisible ? 'is-visible' : ''}`}
        onMouseLeave={() => setIsTopNavVisible(false)}
      >
        <div className="top-chapter-nav-inner">
          <span className="top-chapter-brand">Những bức thư không dấu bưu điện</span>

          <nav className="top-chapter-links" aria-label="Chuyển giữa các chương">
            <button
              type="button"
              className="top-chapter-btn"
              disabled
              title="Chương 1 đang được hoàn thiện"
            >
              Chương 1
            </button>
            <button
              type="button"
              className="top-chapter-btn"
              disabled
              title="Chương 2 đang được hoàn thiện"
            >
              Chương 2
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${!isChapter4 ? 'is-active' : ''}`}
              aria-current={!isChapter4 ? 'true' : undefined}
              onClick={() => handleSelectChapter(0)}
            >
              Chương 3 · Ánh đèn pin
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${isChapter4 ? 'is-active' : ''}`}
              aria-current={isChapter4 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_4_START_INDEX)}
            >
              Chương 4 · 30–31/10/1968
            </button>
          </nav>
        </div>
      </header>

      <div className="audio-control-dock">
        <button
          type="button"
          className={`audio-control-btn ${isAutoplayBlocked && !isMuted ? 'is-blocked' : ''} ${
            isMuted ? 'is-muted' : ''
          }`}
          aria-pressed={!isMuted}
          aria-label={audioLabel}
          onClick={handleAudioClick}
        >
          <span className="audio-control-icon" aria-hidden="true">
            {isMuted ? '🔇' : '🔊'}
          </span>
          <span className="audio-control-label">{audioLabel}</span>
        </button>

        {import.meta.env.DEV && (
          <>
            <input
              ref={bgmInputRef}
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null;
                if (file) {
                  setPreviewBgmFile(file);
                }
                event.target.value = '';
              }}
            />
            <button
              type="button"
              className={`bgm-preview-btn ${previewBgmName ? 'is-active' : ''}`}
              title={
                previewBgmName
                  ? `Đang nghe thử: ${previewBgmName} (bấm để chọn bài khác)`
                  : 'Chọn file nhạc trên máy để nghe thử ngay (chỉ hiện ở bản local)'
              }
              onClick={() => bgmInputRef.current?.click()}
            >
              <span aria-hidden="true">🎵</span>
              <span className="bgm-preview-label">
                {previewBgmName ? previewBgmName : 'Thử nhạc'}
              </span>
            </button>
            {previewBgmName && (
              <button
                type="button"
                className="bgm-preview-reset"
                aria-label="Quay lại nhạc mặc định"
                title="Quay lại nhạc mặc định (bgm-main.mp3)"
                onClick={() => setPreviewBgmFile(null)}
              >
                ×
              </button>
            )}
          </>
        )}
      </div>

      <nav className="story-rail" aria-label="Điều hướng phân cảnh Chương 3 và Chương 4">
        {MILESTONES.map((item) => {
          const isCurrent =
            activeIndex >= item.matchRange[0] && activeIndex <= item.matchRange[1];
          return (
            <button
              key={item.sceneIndex}
              type="button"
              className={`story-rail-btn ${item.chapterStart ? 'is-chapter-divider' : ''}`}
              aria-current={isCurrent ? 'true' : undefined}
              aria-label={`Chuyển đến: ${item.label}`}
              onClick={() => onSelectScene(item.sceneIndex)}
            >
              <span className="story-rail-dot" aria-hidden="true" />
              <span className="story-rail-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
