import { useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import {
  CHAPTER_1_START_INDEX,
  CHAPTER_2_START_INDEX,
  CHAPTER_3_START_INDEX,
  CHAPTER_4_START_INDEX,
  CHAPTER_5_START_INDEX,
  COVER_SCENE_INDEX,
  SCENE_INDEX_OFFSET,
  TOTAL_SCENES,
} from '../hooks/useCinemaNavigation';

interface NavMilestone {
  label: string;
  sceneIndex: number;
  matchRange: [number, number];
  chapterStart?: boolean;
}

const MILESTONES: NavMilestone[] = [
  // Chương 1 (-4..-1)
  { label: 'Miền ký ức', sceneIndex: -4, matchRange: [-4, -4], chapterStart: true },
  { label: 'Cuốn sổ trên bàn gỗ', sceneIndex: -3, matchRange: [-3, -3] },
  { label: 'Lá thư gấp tư', sceneIndex: -2, matchRange: [-2, -1] },
  // Chương 2 (0..12)
  { label: 'Bưu điện tuyến lửa', sceneIndex: 0, matchRange: [0, 0], chapterStart: true },
  { label: 'Bản đồ đường 15A', sceneIndex: 1, matchRange: [1, 1] },
  { label: 'Dây ảnh tuyến lửa 15A', sceneIndex: 2, matchRange: [2, 2] },
  { label: 'An - 20 tuổi & Tư liệu TNXP', sceneIndex: 3, matchRange: [3, 4] },
  { label: 'Đêm sửa đường & Xe sa lầy', sceneIndex: 5, matchRange: [5, 6] },
  { label: 'Gặp Minh & Những chuyến xe', sceneIndex: 7, matchRange: [7, 8] },
  { label: 'Chiếc lược nhôm & Dây ảnh kỷ vật', sceneIndex: 9, matchRange: [9, 10] },
  { label: 'Hốc đá · Bưu điện riêng', sceneIndex: 11, matchRange: [11, 12] },
  // Chương 3 (13..26)
  { label: 'Ánh đèn pin', sceneIndex: 13, matchRange: [13, 13], chapterStart: true },
  { label: 'Hốc đá ven đường', sceneIndex: 14, matchRange: [14, 14] },
  { label: 'Tư liệu TNXP', sceneIndex: 15, matchRange: [15, 15] },
  { label: 'Cuộc sống trong lán', sceneIndex: 16, matchRange: [16, 16] },
  { label: 'Hiện vật đời sống TNXP', sceneIndex: 17, matchRange: [17, 17] },
  { label: 'Sinh hoạt lán nghỉ', sceneIndex: 18, matchRange: [18, 18] },
  { label: 'Chiếc lược & Tiếng cười', sceneIndex: 19, matchRange: [19, 20] },
  { label: 'Thư trong căn hầm', sceneIndex: 21, matchRange: [21, 22] },
  { label: 'Lời hẹn hòa bình', sceneIndex: 23, matchRange: [23, 24] },
  { label: 'Mưa lũ & Hốc đá trống', sceneIndex: 25, matchRange: [25, 26] },
  // Chương 4 (27..40)
  { label: '30/10/1968', sceneIndex: 27, matchRange: [27, 27], chapterStart: true },
  { label: 'Trong lán nghỉ', sceneIndex: 28, matchRange: [28, 30] },
  { label: 'Căn hầm trú ẩn', sceneIndex: 31, matchRange: [31, 31] },
  { label: 'Cuốn sổ & Thư tay', sceneIndex: 32, matchRange: [32, 32] },
  { label: 'Hốc đá gửi thư', sceneIndex: 33, matchRange: [33, 33] },
  { label: 'Rạng sáng 31/10', sceneIndex: 34, matchRange: [34, 34] },
  { label: 'Trận bom B-52', sceneIndex: 35, matchRange: [35, 37] },
  { label: 'Minh trở lại', sceneIndex: 38, matchRange: [38, 38] },
  { label: 'Chiếc lược bạc', sceneIndex: 39, matchRange: [39, 39] },
  { label: 'Tưởng niệm 13 liệt sĩ', sceneIndex: 40, matchRange: [40, 40] },
  // Chương 5 (41..44)
  { label: 'Mùa hoa nở', sceneIndex: 41, matchRange: [41, 41], chapterStart: true },
  { label: 'Minh khép cuốn sổ', sceneIndex: 42, matchRange: [42, 43] },
  { label: 'Lời tri ân', sceneIndex: 44, matchRange: [44, 44] },
];

interface CinemaNavRailProps {
  activeIndex: number;
  onSelectScene: (sceneIndex: number) => void;
  isAutoScroll: boolean;
  onToggleAutoScroll: () => void;
}

export function CinemaNavRail({
  activeIndex,
  onSelectScene,
  isAutoScroll,
  onToggleAutoScroll,
}: CinemaNavRailProps) {
  const progress = (activeIndex + SCENE_INDEX_OFFSET) / (TOTAL_SCENES - 1);
  const isCover = activeIndex === COVER_SCENE_INDEX;
  const isChapter1 =
    activeIndex >= CHAPTER_1_START_INDEX && activeIndex < CHAPTER_2_START_INDEX;
  const isChapter2 = activeIndex >= CHAPTER_2_START_INDEX && activeIndex < CHAPTER_3_START_INDEX;
  const isChapter3 =
    activeIndex >= CHAPTER_3_START_INDEX && activeIndex < CHAPTER_4_START_INDEX;
  const isChapter4 = activeIndex >= CHAPTER_4_START_INDEX && activeIndex < CHAPTER_5_START_INDEX;
  const isChapter5 = activeIndex >= CHAPTER_5_START_INDEX;
  const activeChapterStart = isChapter1
    ? CHAPTER_1_START_INDEX
    : isChapter2
      ? CHAPTER_2_START_INDEX
      : isChapter3
        ? CHAPTER_3_START_INDEX
        : isChapter4
          ? CHAPTER_4_START_INDEX
          : CHAPTER_5_START_INDEX;
  const [isTopNavVisible, setIsTopNavVisible] = useState(false);
  const {
    isMuted,
    toggleMuted,
    isAutoplayBlocked,
    clearAutoplayBlocked,
    previewBgmName,
    setPreviewBgmFile,
    textMode,
    toggleTextMode,
  } = useAudioSettings();
  const isInstantText = textMode === 'instant';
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
          <button
            type="button"
            className="top-chapter-brand"
            onClick={() => handleSelectChapter(COVER_SCENE_INDEX)}
          >
            Những bức thư không dấu bưu điện
          </button>

          <nav className="top-chapter-links" aria-label="Chuyển giữa các chương">
            <button
              type="button"
              className={`top-chapter-btn ${isChapter1 ? 'is-active' : ''}`}
              aria-current={isChapter1 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_1_START_INDEX)}
            >
              Miền ký ức
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${isChapter2 ? 'is-active' : ''}`}
              aria-current={isChapter2 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_2_START_INDEX)}
            >
              Bưu điện tuyến lửa
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${isChapter3 ? 'is-active' : ''}`}
              aria-current={isChapter3 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_3_START_INDEX)}
            >
              Ánh đèn pin
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${isChapter4 ? 'is-active' : ''}`}
              aria-current={isChapter4 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_4_START_INDEX)}
            >
              30–31/10/1968
            </button>
            <button
              type="button"
              className={`top-chapter-btn ${isChapter5 ? 'is-active' : ''}`}
              aria-current={isChapter5 ? 'true' : undefined}
              onClick={() => handleSelectChapter(CHAPTER_5_START_INDEX)}
            >
              Mùa hoa nở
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

        <button
          type="button"
          className={`audio-control-btn text-mode-btn ${isInstantText ? 'is-instant' : ''}`}
          aria-pressed={isInstantText}
          aria-label={
            isInstantText
              ? 'Chữ: Hiện ngay cả câu. Bấm để chuyển sang chữ chạy từng chữ'
              : 'Chữ: Chạy từng chữ theo giọng đọc. Bấm để chuyển sang hiện ngay cả câu'
          }
          title={
            isInstantText
              ? 'Đang hiện ngay cả câu — bấm để chữ chạy theo giọng đọc'
              : 'Đang chạy từng chữ — bấm để hiện ngay cả câu'
          }
          onClick={toggleTextMode}
        >
          <span className="audio-control-icon" aria-hidden="true">
            {isInstantText ? '⚡' : '✍️'}
          </span>
          <span className="audio-control-label">
            {isInstantText ? 'Chữ: Hiện ngay' : 'Chữ: Từng chữ'}
          </span>
        </button>

        <button
          type="button"
          className={`audio-control-btn autoscroll-btn ${isAutoScroll ? 'is-active' : ''}`}
          aria-pressed={isAutoScroll}
          aria-label={
            isAutoScroll
              ? 'Đang tự cuộn theo giọng đọc. Bấm để dừng'
              : 'Bật tự động cuộn qua từng cảnh theo giọng đọc'
          }
          title={
            isAutoScroll
              ? 'Đang tự cuộn — bấm hoặc lăn chuột để dừng'
              : 'Tự động cuộn mượt theo nhịp giọng đọc'
          }
          onClick={onToggleAutoScroll}
        >
          <span className="audio-control-icon" aria-hidden="true">
            {isAutoScroll ? '⏸' : '▶'}
          </span>
          <span className="audio-control-label">
            {isAutoScroll ? 'Đang tự cuộn' : 'Tự cuộn'}
          </span>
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

      <nav
        className={`story-rail ${isCover ? 'is-hidden-on-cover' : ''}`}
        aria-label="Điều hướng phân cảnh"
        aria-hidden={isCover || undefined}
      >
        {MILESTONES.map((item) => {
          const isCurrent =
            activeIndex >= item.matchRange[0] && activeIndex <= item.matchRange[1];
          const isChapterActive = Boolean(item.chapterStart && item.sceneIndex === activeChapterStart);
          return (
            <button
              key={item.sceneIndex}
              type="button"
              className={`story-rail-btn ${
                item.chapterStart ? 'is-chapter-divider' : ''
              } ${isChapterActive ? 'is-chapter-active' : ''}`}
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
