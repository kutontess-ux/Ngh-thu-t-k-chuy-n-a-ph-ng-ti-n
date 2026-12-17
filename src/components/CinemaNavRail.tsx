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
  // Chương 2 (0..18)
  { label: 'Chương 2 · Mùa hè đỏ lửa', sceneIndex: 0, matchRange: [0, 0], chapterStart: true },
  { label: 'Đoàn xe qua Khe Giao', sceneIndex: 1, matchRange: [1, 1] },
  { label: 'Bản đồ đường 15A', sceneIndex: 2, matchRange: [2, 2] },
  { label: 'An & Cuốn vở của mẹ', sceneIndex: 3, matchRange: [3, 5] },
  { label: 'Đêm sửa đường & Tư liệu', sceneIndex: 6, matchRange: [6, 7] },
  { label: 'Xe sa lầy & Hợp sức đẩy xe', sceneIndex: 8, matchRange: [8, 10] },
  { label: 'Gặp Minh & Những chuyến xe', sceneIndex: 11, matchRange: [11, 12] },
  { label: 'Chiếc lược nhôm & Kỷ vật', sceneIndex: 13, matchRange: [13, 16] },
  { label: 'Hốc đá · Bưu điện riêng', sceneIndex: 17, matchRange: [17, 18] },
  // Chương 3 (19..31)
  { label: 'Chương 3 · Ánh đèn pin', sceneIndex: 19, matchRange: [19, 19], chapterStart: true },
  { label: 'Hốc đá ven đường', sceneIndex: 20, matchRange: [20, 20] },
  { label: 'Tư liệu TNXP', sceneIndex: 21, matchRange: [21, 21] },
  { label: 'Sinh hoạt lán nghỉ', sceneIndex: 22, matchRange: [22, 23] },
  { label: 'Chiếc lược & Tiếng cười', sceneIndex: 24, matchRange: [24, 25] },
  { label: 'Thư trong căn hầm', sceneIndex: 26, matchRange: [26, 27] },
  { label: 'Lời hẹn hòa bình', sceneIndex: 28, matchRange: [28, 29] },
  { label: 'Mưa lũ & Hốc đá trống', sceneIndex: 30, matchRange: [30, 31] },
  // Chương 4 (32..45)
  { label: 'Chương 4 · 30/10/1968', sceneIndex: 32, matchRange: [32, 32], chapterStart: true },
  { label: 'Trong lán nghỉ', sceneIndex: 33, matchRange: [33, 35] },
  { label: 'Căn hầm trú ẩn', sceneIndex: 36, matchRange: [36, 36] },
  { label: 'Cuốn sổ & Thư tay', sceneIndex: 37, matchRange: [37, 37] },
  { label: 'Hốc đá gửi thư', sceneIndex: 38, matchRange: [38, 38] },
  { label: 'Rạng sáng 31/10', sceneIndex: 39, matchRange: [39, 39] },
  { label: 'Trận bom B-52', sceneIndex: 40, matchRange: [40, 42] },
  { label: 'Minh trở lại', sceneIndex: 43, matchRange: [43, 43] },
  { label: 'Chiếc lược bạc', sceneIndex: 44, matchRange: [44, 44] },
  { label: 'Tưởng niệm 13 liệt sĩ', sceneIndex: 45, matchRange: [45, 45] },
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
