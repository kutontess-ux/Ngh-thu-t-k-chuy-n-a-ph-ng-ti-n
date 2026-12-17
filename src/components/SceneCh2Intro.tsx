import { CH2_2_0_CUES, CH2_2_0_STEPS, CH2_2_1_CUES, CH2_2_1_STEPS } from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 0: 2.0 Road 15A Opening (Sticky 427:52) ==================== */
interface SceneCh2HeroProps {
  isActive: boolean;
}

export function SceneCh2Hero({ isActive }: SceneCh2HeroProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_0_STEPS, { isActive });

  return (
    <section
      className={`cinema-illustrated-scene ch2-hero-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-0"
      onClick={skipToEnd}
    >
      <div className="ch2-hero-backdrop">
        <img
          src={assetUrl('assets/images/ch2-hero-bg.png')}
          alt="Con đường chiến lược 15A qua Truông Bồn tháng 7 năm 1968 với núi rừng và đoàn xe tải"
          className="ch2-hero-mountains"
        />
        <img
          src={assetUrl('assets/images/ch2-smoke-deco.png')}
          alt=""
          aria-hidden="true"
          className="ch2-hero-smoke ch2-hero-smoke--1"
        />
        <img
          src={assetUrl('assets/images/ch2-smoke-deco.png')}
          alt=""
          aria-hidden="true"
          className="ch2-hero-smoke ch2-hero-smoke--2"
        />
      </div>

      <div className="ch2-hero-scrim" aria-hidden="true" />

      <div className="ch2-hero-content">
        <p className="ch2-chapter-kicker">CHƯƠNG 2 · ĐƯỜNG 15A, THÁNG 7/1968</p>
        <h1 id="heading-ch2-2-0" className="ch2-hero-title">
          Mùa hè đỏ lửa
        </h1>

        <div className="ch2-hero-scroll-card">
          <img
            src={assetUrl('assets/images/ch2-text-scroll-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-hero-scroll-bg"
          />
          <TimedTypewriterText
            cues={CH2_2_0_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
            className="ch2-hero-narrative"
          />
        </div>
      </div>
    </section>
  );
}

/* ==================== Scene 2: 2.1 An's Portrait & Mother's Notebook (Sticky 427:56) ==================== */
interface SceneCh2AnPortraitProps {
  isActive: boolean;
}

export function SceneCh2AnPortrait({ isActive }: SceneCh2AnPortraitProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_1_STEPS, { isActive });

  const showAn = isDone || stepTimeSec >= 0.2;
  const showMother = isDone || stepTimeSec >= 8.5;
  const showNotebookOpen = isDone || stepTimeSec >= 15.5;

  return (
    <section
      className={`ch2-an-scene parchment-ch3 ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-1"
      onClick={skipToEnd}
    >
      <img
        src={assetUrl('assets/images/ch2-an-bg.png')}
        alt=""
        aria-hidden="true"
        className="ch2-an-watercolor-wash"
      />

      <h2 id="heading-ch2-2-1" className="sr-only">
        O An tuổi hai mươi và cuốn vở nhỏ của mẹ
      </h2>

      <div className="ch2-an-layout">
        <div className="ch2-an-visuals">
          <img
            src={assetUrl('assets/images/ch2-an-portrait.png')}
            alt="Chân dung cô gái thanh niên xung phong An ở tuổi hai mươi"
            className={`ch2-an-portrait ${showAn ? 'is-shown' : ''}`}
          />
          <img
            src={assetUrl('assets/images/ch2-mother-give.png')}
            alt="Hình ảnh người mẹ tiễn con gái lên đường"
            className={`ch2-mother-give ${showMother ? 'is-shown' : ''}`}
          />
          <img
            src={assetUrl('assets/images/ch2-mother-hand.png')}
            alt=""
            aria-hidden="true"
            className={`ch2-mother-hand ${showMother ? 'is-shown' : ''}`}
          />
          <img
            src={assetUrl('assets/images/ch2-notebook-open.png')}
            alt="Cuốn vở nhỏ mở trang giấy trắng mẹ gửi theo An"
            className={`ch2-notebook-open ${showNotebookOpen ? 'is-shown' : ''}`}
          />
        </div>

        <div className="ch2-an-copy-wrap">
          <TimedTypewriterText
            cues={CH2_2_1_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
            className="ch2-an-copy"
          />
        </div>
      </div>
    </section>
  );
}

/* ==================== Scene 3: 2.1.2 TNXP Historical Artifacts Pair (Dissolve) ==================== */
export function SceneCh2ArchivalPair() {
  return (
    <section
      className="ch2-archival-pair-scene parchment-ch3"
      aria-labelledby="heading-ch2-2-1-2"
    >
      <div className="ch2-archival-pair-inner">
        <span className="ch3-doc-badge">TƯ LIỆU LỊCH SỬ · THANH NIÊN XUNG PHONG 1968</span>
        <h2 id="heading-ch2-2-1-2" className="sr-only">
          Tư liệu cọc tiêu và trang phục nữ thanh niên xung phong Truông Bồn
        </h2>

        <div className="ch2-archival-pair-grid">
          <figure className="ch2-pair-card ch2-pair-card--left">
            <img
              src={assetUrl('assets/images/ch2-polaroid-frame.png')}
              alt=""
              aria-hidden="true"
              className="ch2-polaroid-frame-bg"
            />
            <div className="ch2-polaroid-photo-wrap">
              <img
                src={assetUrl('assets/images/ch2-doc-a04-stakes.png')}
                alt="Nữ thanh niên xung phong chuẩn bị cọc tiêu tại Truông Bồn"
              />
            </div>
            <figcaption className="ch2-polaroid-caption">
              Nữ thanh niên xung phong chuẩn bị cọc tiêu tại Truông Bồn (Nguồn: VnExpress).
            </figcaption>
          </figure>

          <figure className="ch2-pair-card ch2-pair-card--right">
            <img
              src={assetUrl('assets/images/ch2-polaroid-frame.png')}
              alt=""
              aria-hidden="true"
              className="ch2-polaroid-frame-bg"
            />
            <div className="ch2-polaroid-photo-wrap">
              <img
                src={assetUrl('assets/images/ch2-doc-uniform.png')}
                alt="Áo và mũ cối của nữ thanh niên xung phong trưng bày tại Bảo tàng Ngã ba Đồng Lộc"
              />
            </div>
            <figcaption className="ch2-polaroid-caption">
              Áo và mũ cối của nữ TNXP, hiện vật trưng bày tại Bảo tàng Ngã ba Đồng Lộc (Nguồn: Tiền Phong).
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
