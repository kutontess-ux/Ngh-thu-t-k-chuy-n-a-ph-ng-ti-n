import { TOTAL_SCENES } from '../hooks/useCinemaNavigation';

interface NavMilestone {
  label: string;
  sceneIndex: number;
  matchRange: [number, number];
}

const MILESTONES: NavMilestone[] = [
  { label: 'Ngày 30/10/1968', sceneIndex: 0, matchRange: [0, 0] },
  { label: 'Trong lán nghỉ', sceneIndex: 1, matchRange: [1, 3] },
  { label: 'Căn hầm trú ẩn', sceneIndex: 4, matchRange: [4, 4] },
  { label: 'Cuốn sổ & Thư tay', sceneIndex: 5, matchRange: [5, 5] },
  { label: 'Hốc đá gửi thư', sceneIndex: 6, matchRange: [6, 6] },
  { label: 'Rạng sáng 31/10', sceneIndex: 7, matchRange: [7, 7] },
  { label: 'Trận bom B-52', sceneIndex: 8, matchRange: [8, 10] },
  { label: 'Minh trở lại', sceneIndex: 11, matchRange: [11, 11] },
  { label: 'Chiếc lược bạc', sceneIndex: 12, matchRange: [12, 12] },
  { label: 'Tưởng niệm 13 liệt sĩ', sceneIndex: 13, matchRange: [13, 13] },
];

interface CinemaNavRailProps {
  activeIndex: number;
  onSelectScene: (sceneIndex: number) => void;
}

export function CinemaNavRail({ activeIndex, onSelectScene }: CinemaNavRailProps) {
  const progress = activeIndex / (TOTAL_SCENES - 1);

  return (
    <>
      <div className="cinema-progress-bar" aria-hidden="true">
        <div
          className="cinema-progress-fill"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>

      <nav className="story-rail" aria-label="Điều hướng phân cảnh Chương 4">
        {MILESTONES.map((item) => {
          const isCurrent =
            activeIndex >= item.matchRange[0] && activeIndex <= item.matchRange[1];
          return (
            <button
              key={item.sceneIndex}
              type="button"
              className="story-rail-btn"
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
