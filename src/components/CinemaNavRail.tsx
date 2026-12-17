import { useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import {
  CHAPTER_2_START_INDEX,
  CHAPTER_3_START_INDEX,
  CHAPTER_4_START_INDEX,
  TOTAL_SCENES,
} from '../hooks/useCinemaNavigation';

interface NavMilestone {
  label: string;
  sceneIndex: number;
  matchRange: [number, number];
  chapterStart?: boolean;
}

const MILESTONES: NavMilestone[] = [
  // Chương 2 (0..11)
  { label: 'Chương 2 · Đường 15A', sceneIndex: 0, matchRange: [0, 0], chapterStart: true },
  { label: 'Dây ảnh tuyến lửa', sceneIndex: 1, matchRange: [1, 1] },
  { label: 'An & Cuốn vở của mẹ', sceneIndex: 2, matchRange: [2, 3] },
  { label: 'Đêm sửa đường & Xe sa lầy', sceneIndex: 4, matchRange: [4, 5] },
  { label: 'Cứu xe & Gặp Minh', sceneIndex: 6, matchRange: [6, 7] },
  { label: 'Chiếc lược nhôm', sceneIndex: 8, matchRange: [8, 9] },
  { label: 'Hốc đá · Bưu điện riêng', sceneIndex: 10, matchRange: [10, 11] },
  // Chương 3 (12..24)
  { label: 'Chương 3 · Ánh đèn pin', sceneIndex: 12, matchRange: [12, 12], chapterStart: true },
  { label: 'Hốc đá ven đường', sceneIndex: 13, matchRange: [13, 13] },
  { label: 'Tư liệu TNXP', sceneIndex: 14, matchRange: [14, 14] },
  { label: 'Sinh hoạt lán nghỉ', sceneIndex: 15, matchRange: [15, 16] },
  { label: 'Chiếc lược & Tiếng cười', sceneIndex: 17, matchRange: [17, 18] },
  { label: 'Thư trong căn hầm', sceneIndex: 19, matchRange: [19, 20] },
  { label: 'Lời hẹn hòa bình', sceneIndex: 21, matchRange: [21, 22] },
  { label: 'Mưa lũ & Hốc đá trống', sceneIndex: 23, matchRange: [23, 24] },
  // Chương 4 (25..38)
  { label: 'Chương 4 · 30/10/1968', sceneIndex: 25, matchRange: [25, 25], chapterStart: true },
  { label: 'Trong lán nghỉ', sceneIndex: 26, matchRange: [26, 28] },
  { label: 'Căn hầm trú ẩn', sceneIndex: 29, matchRange: [29, 29] },
  { label: 'Cuốn sổ & Thư tay', sceneIndex: 30, matchRange: [30, 30] },
  { label: 'Hốc đá gửi thư', sceneIndex: 31, matchRange: [31, 31] },
  { label: 'Rạng sáng 31/10', sceneIndex: 32, matchRange: [32, 32] },
  { label: 'Trận bom B-52', sceneIndex: 33, matchRange: [33, 35] },
  { label: 'Minh trở lại', sceneIndex: 36, matchRange: [36, 36] },
  { label: 'Chiếc lược bạc', sceneIndex: 37, matchRange: [37, 37] },
  { label: 'Tưởng niệm 13 liệt sĩ', sceneIndex: 38, matchRange: [38, 38] },
];

interface CinemaNavRailProps {
  activeIndex: number;
  onSelectScene: (sceneIndex: number) => void;
}

export function CinemaNavRail({ activeIndex, onSelectScene }: CinemaNavRailProps) {
  const progress = activeIndex / (TOTAL_SCENES - 1);
  const isChapter2 = activeIndex < CHAPTER_3_START_INDEX;
  const isChapter3 =
    activeIndex >= CHAPTER_3_START_INDEX && activeIndex < CHAPTER_4_START_INDEX;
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
              className={`top-chapter-btn ${isChapter2 ? 'is-active' : ''}`}
              aria-current={isChapter2 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_2_START_INDEX)}
            >
              Chương 2 · Đường 15A
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${isChapter3 ? 'is-active' : ''}`}
              aria-current={isChapter3 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_3_START_INDEX)}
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
