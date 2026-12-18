import { useAudioSettings } from '../context/AudioSettingsContext';
import { assetUrl } from '../utils/assetUrl';

interface SceneCoverProps {
  isActive: boolean;
  onEnterStory: () => void;
}

export function SceneCover({ isActive, onEnterStory }: SceneCoverProps) {
  const { clearAutoplayBlocked } = useAudioSettings();

  const handleEnter = () => {
    clearAutoplayBlocked();
    onEnterStory();
  };

  return (
    <section
      className={`cover-scene ${isActive ? 'is-active-cover' : 'is-leaving-cover'}`}
      aria-labelledby="heading-cover"
      onClick={handleEnter}
    >
      <img
        src={assetUrl('assets/images/cover-bia-bg.png')}
        alt="Minh họa bìa Những lá thư không dấu bưu điện — cô gái thanh niên xung phong An cùng những trang thư bay"
        className="cover-bg-img"
      />

      <div className="cover-content">
        <h1 id="heading-cover" className="cover-title">
          Những lá thư
          <br />
          không dấu bưu điện
        </h1>
        <p className="cover-subtitle">TRUÔNG BỒN, 1968</p>
        <p className="cover-tagline">Giữa tuyến lửa năm ấy, có một bưu điện không tên</p>
        <button
          type="button"
          className="cover-cta-btn"
          onClick={(event) => {
            event.stopPropagation();
            handleEnter();
          }}
        >
          Đọc ngay
        </button>
      </div>

      <p className="cover-scroll-cue" aria-hidden="true">
        Nhấn hoặc cuộn xuống để đọc ↓
      </p>
    </section>
  );
}
