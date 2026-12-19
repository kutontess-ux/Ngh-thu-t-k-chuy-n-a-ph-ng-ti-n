import { useEffect, useRef, useState } from 'react';
import {
  CH5_5_1_CUES,
  CH5_5_1_STEPS,
  CH5_5_2_BUBBLE_CUES,
  CH5_5_2_P1_CUES,
  CH5_5_2_P2_CUES,
  CH5_5_2_STEPS,
  CH5_5_3_CUES,
  CH5_5_3_STEPS,
  CH5_5_4_CUES,
  CH5_5_4_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import {
  fetchRemoteReaderLetters,
  formatLetterDate,
  loadLocalReaderLetters,
  mergeReaderLetters,
  saveLocalReaderLetters,
  submitReaderLetter,
  type ReaderLetter,
} from '../utils/readerLettersApi';
import { FigmaStage, FsImage, FsText, PAPER_STYLE, img, type CropSpec } from './FigmaStage';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneProps {
  isActive: boolean;
}

interface ScrollSceneProps extends SceneProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type Crop = NonNullable<CropSpec['crop']>;
const CROP_A: Crop = [212.74, 187.55, -23.27, 0];
const CROP_C: Crop = [212.74, 187.55, 4.77, -99.22];
const CROP_D: Crop = [438.32, 187.55, -255.59, -0.35];
const CROP_E: Crop = [423.03, 186.92, -244.59, -4.03];
const CROP_B: Crop = [341.7, 213.7, -240.86, -107.64];
const CROP_F: Crop = [484.24, 213.7, -228.12, -117.95];
const CROP_G: Crop = [454.14, 221.06, -209.2, -122.17];
const CROP_H: Crop = [248.25, 208.48, -6.27, -108.16];

// [x, y, W, H, w, h, rot, crop]
type PetalRow = [number, number, number, number, number, number, number, Crop];

function FloatingPetals({ rows, className = '' }: { rows: PetalRow[]; className?: string }) {
  return (
    <div className={className} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {rows.map(([x, y, W, H, w, h, rot, crop], i) => (
        <div
          key={i}
          className="fs-abs"
          style={{ left: x, top: y, width: W, height: H }}
        >
          <div
            className={`ch5-petal-fly ch5-petal-fly--${(i % 4) + 1}`}
            style={{
              animationDelay: `${-(i * 1.15)}s`,
              animationDuration: `${7.2 + (i % 5) * 1.1}s`,
            }}
          >
            <FsImage
              src={img('ch15-petal-sprite.png')}
              x={0}
              y={0}
              W={W}
              H={H}
              w={w}
              h={h}
              rot={rot}
              crop={crop}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ==================== Bìa Chương 5 + 5.1 Truông Bồn hôm nay (Parallax Carousel) ==================== */
const COVER_PETALS: PetalRow[] = [
  [451, 52, 92.299, 79.156, 79, 60, 15.72, CROP_A],
  [365, 496, 54.301, 66.311, 59.766, 45.197, 80.66, CROP_A],
  [325, 399, 45.71, 42.008, 36.913, 27.915, -151.91, CROP_C],
  [393, 220, 41.203, 52.388, 29.498, 45.961, -16.28, CROP_D],
  [761.66, 148.05, 68.682, 66.956, 38.305, 57.794, 48.59, CROP_E],
  [835, 432, 58.389, 59.186, 33.157, 50.027, 136.91, CROP_E],
  [870, 296, 72.83, 70.232, 56.331, 60.047, 105.37, CROP_B],
  [519, 547, 52.904, 52.035, 37.105, 39.552, -59.54, CROP_B],
  [578, 590, 54.06, 54.225, 37.105, 39.552, 42.26, CROP_B],
  [542, 644, 42.48, 30.734, 26.017, 39.552, 97.14, CROP_F],
  [932.42, 425.33, 31.743, 41.185, 28.283, 38.736, -174.69, CROP_G],
  [960, 371, 31.743, 41.185, 28.283, 38.736, -174.69, CROP_G],
  [620, 104, 43.718, 47.512, 38.243, 30.359, 64.89, CROP_H],
];

const P51_PETALS: PetalRow[] = [
  [245, 22, 92.299, 79.156, 79, 60, 15.72, CROP_A],
  [390, 372, 54.301, 66.311, 59.766, 45.197, 80.66, CROP_A],
  [195, 284, 41.203, 52.388, 29.498, 45.961, -16.28, CROP_D],
  [838, 111, 68.682, 66.956, 38.305, 57.794, 48.59, CROP_E],
  [982, 469, 58.389, 59.186, 33.157, 50.027, 136.91, CROP_E],
  [1115, 293, 72.83, 70.232, 56.331, 60.047, 105.37, CROP_B],
  [276, 311, 52.904, 52.035, 37.105, 39.552, -59.54, CROP_B],
  [1027, 360, 54.06, 54.225, 37.105, 39.552, 42.26, CROP_B],
  [1084, 57, 42.48, 30.734, 26.017, 39.552, 97.14, CROP_F],
  [1142, 397, 31.743, 41.185, 28.283, 38.736, -174.69, CROP_G],
  [610, 53, 43.718, 47.512, 38.243, 30.359, 64.89, CROP_H],
];

const CH5_TODAY_CARDS: { src: string; text: string }[] = [
  { src: 'ch5-1-photo-1.png', text: 'Tiểu đội 2, Đại đội 317 san lấp hố bom' },
  { src: 'ch5-1-photo-2.png', text: 'Toàn cảnh Khu di tích lịch sử quốc gia Truông Bồn' },
  { src: 'ch5-1-photo-3.png', text: 'Khu mộ và nhà che mộ 13 liệt sĩ' },
  { src: 'ch5-1-photo-4.png', text: 'Đài tưởng niệm và phù điêu' },
  { src: 'ch5-1-photo-6.png', text: 'Không gian bên trong nhà truyền thống' },
];

export function SceneCh5Opening({ scrollRef, isActive }: ScrollSceneProps) {
  const coverTrackRef = useRef<HTMLDivElement | null>(null);
  const todayTrackRef = useRef<HTMLDivElement | null>(null);

  const [coverExitP, setCoverExitP] = useState(0);
  const [carouselP, setCarouselP] = useState(0);
  const [todayVoReady, setTodayVoReady] = useState(false);

  useEffect(() => {
    const root = scrollRef.current;
    const coverEl = coverTrackRef.current;
    const todayEl = todayTrackRef.current;
    if (!root || !coverEl || !todayEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const rootRect = root.getBoundingClientRect();
      const coverRect = coverEl.getBoundingClientRect();
      const todayRect = todayEl.getBoundingClientRect();

      const rawCoverExit = clamp(
        (rootRect.top - coverRect.top) / Math.max(1, rootRect.height * 0.95),
        0,
        1,
      );
      setCoverExitP(reduced ? 0 : rawCoverExit);

      const todayTravel = Math.max(1, todayRect.height - rootRect.height);
      const rawToday = (rootRect.top - todayRect.top) / todayTravel;
      const rawCarouselP = clamp((rawToday - 0.04) / 0.9, 0, 1);
      setCarouselP(rawCarouselP);

      const entered = rootRect.bottom - todayRect.top;
      if (!isActive) {
        setTodayVoReady(false);
      } else if (entered >= rootRect.height * 0.45) {
        setTodayVoReady(true);
      } else if (entered < rootRect.height * 0.12) {
        setTodayVoReady(false);
      }
    };

    const scheduleMeasure = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    scheduleMeasure();
    root.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      root.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [scrollRef, isActive]);

  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH5_5_1_STEPS, {
    isActive: isActive && todayVoReady,
    startDelaySec: 0.45,
  });

  const scrollToCard = (idx: number) => {
    const root = scrollRef.current;
    const todayEl = todayTrackRef.current;
    if (!root || !todayEl) return;

    const rootRect = root.getBoundingClientRect();
    const todayRect = todayEl.getBoundingClientRect();
    const todayOffsetTop = root.scrollTop + (todayRect.top - rootRect.top);
    const todayTravel = Math.max(1, todayRect.height - rootRect.height);
    const rawToday = 0.04 + (idx / (CH5_TODAY_CARDS.length - 1)) * 0.9;
    root.scrollTo({
      top: todayOffsetTop + rawToday * todayTravel,
      behavior: 'smooth',
    });
  };

  const flower = img('ch15-flower-sprite.png');
  const activeCardIdx = Math.round(carouselP * (CH5_TODAY_CARDS.length - 1));

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch5-opening-scroll">
      <div className="ch5-paper-backdrop" style={PAPER_STYLE} aria-hidden="true" />

      {/* Section 1: Bìa Chương 5 — Cánh hoa bay liên tục + Parallax đa lớp khi cuộn xuống */}
      <div ref={coverTrackRef} className="ch5-cover-track">
        <section className="ch5-cover-sticky" aria-labelledby="heading-ch5-cover">
          <FigmaStage height={709}>
            {/* Lớp A: 13 cánh hoa bay liên tục, parallax chậm khi cuộn */}
            <div
              className="ch5-parallax-layer"
              style={{ transform: `translate3d(0, ${-coverExitP * 85}px, 0)` }}
            >
              <FloatingPetals rows={COVER_PETALS} />
            </div>

            {/* Lớp B: 6 bông hoa mua lớn ở viền, parallax nhanh hơn ở tiền cảnh */}
            <div
              className="ch5-parallax-layer"
              style={{ transform: `translate3d(0, ${-coverExitP * 155}px, 0)` }}
            >
              <FsImage className="ch5-flower-breeze" src={flower} x={72} y={363} W={253} H={227} crop={[302.36, 224.56, 0, 0]} />
              <FsImage className="ch5-flower-breeze is-slow" src={flower} x={27} y={236} W={197} H={122} radius={43} crop={[286.51, 307.08, -5.11, -135.48]} />
              <FsImage className="ch5-flower-breeze" src={flower} x={1115} y={99} W={145.904} H={165.016} w={147.98} h={125.214} rot={98.59} radius={51} crop={[346.14, 272.6, -204.86, -92.69]} />
              <FsImage className="ch5-flower-breeze is-slow" src={flower} x={186} y={62} W={173.154} H={150.387} w={151.907} h={122.834} rot={-11.38} radius={76} crop={[366.02, 301.63, -123.9, -109.55]} />
              <FsImage className="ch5-flower-breeze" src={flower} x={1089} y={300} W={317.921} H={325.326} w={258.911} h={246.944} rot={70.95} radius={42} crop={[321.42, 224.56, -228.59, 6.58]} />
              <FsImage className="ch5-flower-breeze is-slow" src={flower} x={1230} y={212} W={229.112} H={175.135} w={202.727} h={123.64} rot={16.14} crop={[261.67, 286.03, -85.52, 0]} />
            </div>

            {/* Lớp C: Tiêu đề Chương 5 parallax trung cảnh */}
            <h1
              id="heading-ch5-cover"
              className="fs-abs fs-title ch5-cover-title"
              style={{
                left: 720 - 463,
                top: 322,
                width: 926,
                opacity: 1 - coverExitP * 0.85,
                transform: `translate3d(0, ${-coverExitP * 48}px, 0) scale(${1 - coverExitP * 0.05})`,
              }}
            >
              Mùa hoa nở từ đất đỏ
            </h1>
          </FigmaStage>

          <p
            className={`ch1-scroll-cue ${coverExitP > 0.12 ? 'is-hidden' : ''}`}
            aria-hidden="true"
          >
            Cuộn xuống để ngắm Truông Bồn hôm nay
          </p>
        </section>
      </div>

      {/* Section 2: 5.1 Truông Bồn hôm nay — Sticky Horizontal Parallax Carousel */}
      <div ref={todayTrackRef} className="ch5-today-track">
        <section
          className="ch5-today-sticky"
          aria-label="Truông Bồn hôm nay"
          onClick={skipToEnd}
        >
          {/* Cánh hoa bay nền trôi ngang theo carousel */}
          <div
            className="ch5-today-petals-wrap"
            style={{ transform: `translate3d(${-carouselP * 90}px, 0, 0)` }}
            aria-hidden="true"
          >
            <FigmaStage height={700} mode="width">
              <FloatingPetals rows={P51_PETALS} />
            </FigmaStage>
          </div>

          <header className="ch5-today-header">
            <TimedTypewriterText
              cues={CH5_5_1_CUES}
              currentTimeSec={stepTimeSec}
              isComplete={isDone}
              className="ch5-today-narrative"
            />
          </header>

          <div className="ch5-carousel-stage">
            <div
              className="ch5-carousel-rail"
              style={{ '--rail-progress': carouselP } as React.CSSProperties}
            >
              {CH5_TODAY_CARDS.map((card, idx) => {
                const peak = idx / (CH5_TODAY_CARDS.length - 1);
                const signed = (carouselP - peak) * (CH5_TODAY_CARDS.length - 1);
                const dist = Math.min(1.5, Math.abs(signed));
                const cardScale = 1.04 - dist * 0.19;
                const cardOpacity = Math.max(0.16, 1 - dist * 0.56);
                const cardLiftY = dist * 26;
                const cardTilt = Math.max(-5, Math.min(5, -signed * 3.2));
                const imgShift = Math.max(-24, Math.min(24, signed * 22));

                return (
                  <figure
                    key={card.src}
                    className={`ch5-stamp-card ${dist < 0.35 ? 'is-focused' : ''}`}
                    style={
                      {
                        '--card-scale': cardScale.toFixed(3),
                        '--card-opacity': cardOpacity.toFixed(3),
                        '--card-y': `${cardLiftY.toFixed(1)}px`,
                        '--card-tilt': `${cardTilt.toFixed(2)}deg`,
                        '--img-shift': `${imgShift.toFixed(1)}px`,
                        zIndex: Math.round(20 - dist * 10),
                      } as React.CSSProperties
                    }
                  >
                    <div className="ch5-stamp-frame-rot" aria-hidden="true">
                      <img
                        src={img('ch5-photo-frame.png')}
                        alt=""
                        className="ch5-stamp-frame-img"
                        draggable={false}
                      />
                    </div>
                    <div className="ch5-stamp-photo-box">
                      <img
                        src={img(card.src)}
                        alt={card.text}
                        className="ch5-stamp-photo-img"
                        loading="eager"
                        draggable={false}
                      />
                    </div>
                    <figcaption className="ch5-stamp-caption">{card.text}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div
            className="ch5-carousel-footer"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="ch5-carousel-counter">
              0{activeCardIdx + 1} / 0{CH5_TODAY_CARDS.length}
            </span>
            <div className="ch5-carousel-dots" role="tablist" aria-label="Chọn ảnh Truông Bồn hôm nay">
              {CH5_TODAY_CARDS.map((card, idx) => (
                <button
                  key={card.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeCardIdx}
                  aria-label={`Ảnh ${idx + 1}: ${card.text}`}
                  className={`ch5-carousel-dot ${idx === activeCardIdx ? 'is-active' : ''}`}
                  onClick={() => scrollToCard(idx)}
                />
              ))}
            </div>
            <span className="ch5-carousel-hint">Cuộn xuống để xem lần lượt từng ảnh</span>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ==================== 5.2 Minh khép cuốn sổ (Figma 673:494) ==================== */
export function SceneCh5OldMinh({ isActive }: SceneProps) {
  const { stepIndex, stepTimeSec, isDone } = useSyncedTimeline(CH5_5_2_STEPS, {
    isActive,
  });
  const bubbleShown = isDone || stepIndex >= 2;

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Minh khép lại cuốn sổ"
    >
      <FigmaStage safeTop={100} safeBottom={1024}>
        <FsImage
          className="fs-reveal"
          style={{ ['--d' as string]: '0.2s' }}
          src={img('ch5-2-road.png')}
          alt="Con đường trải nhựa giữa những bụi hoa mua tím"
          x={14} y={511} W={911} H={513}
        />
        <FsText x={695} cy={355} width={640} className="is-static" style={{ lineHeight: 1.42 }}>
          <TimedTypewriterText
            cues={CH5_5_2_P1_CUES}
            currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
            isComplete={isDone || stepIndex > 0}
          />
        </FsText>
        <FsText x={695} cy={615} width={640} className="is-static" style={{ lineHeight: 1.42 }}>
          <TimedTypewriterText
            cues={CH5_5_2_P2_CUES}
            currentTimeSec={stepIndex === 1 ? stepTimeSec : 0}
            isComplete={isDone || stepIndex > 1}
          />
        </FsText>
        <FsImage
          className={`fs-bubble-show ${bubbleShown ? 'is-shown' : ''}`}
          src={img('ch5-bubble.png')}
          x={106} y={357} W={547} H={200} flipX
          crop={[108.12, 191.09, -0.01, 0]}
        />
        <p
          className={`fs-abs fs-bubble-text fs-bubble-show ${bubbleShown ? 'is-shown' : ''}`}
          style={{ left: 134, top: 410, width: 520 }}
          aria-live="polite"
        >
          <TimedTypewriterText
            as="span"
            cues={CH5_5_2_BUBBLE_CUES}
            currentTimeSec={stepIndex === 2 ? stepTimeSec : 0}
            isComplete={isDone}
          />
        </p>
      </FigmaStage>
    </section>
  );
}

/* ==================== 5.3 Sắc hoa mua (Figma 673:556) ==================== */
export function SceneCh5Flower({ isActive }: SceneProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH5_5_3_STEPS, { isActive });

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Sắc hoa mua tím ven đồi"
      onClick={skipToEnd}
    >
      <img
        src={img('ch5-3-an-hoamua.png')}
        alt="An ngồi mỉm cười giữa đồi hoa mua tím"
        className="ch5-3-artwork fs-reveal"
        style={{ ['--d' as string]: '0.25s' }}
        draggable={false}
      />
      <FigmaStage safeTop={100} safeBottom={1024} style={{ zIndex: 2 }}>
        <FsText x={205} cy={355.5} width={295} className="is-static">
          <TimedTypewriterText
            cues={CH5_5_3_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
          />
        </FsText>
      </FigmaStage>
    </section>
  );
}

/* ==================== 5.4 Lời tri ân (Figma 679:573) ==================== */
const STAMPS: { src: string; text: string }[] = [
  { src: 'ch5-4-photo-1.png', text: 'Đài tưởng niệm Khu di tích lịch sử Quốc gia Truông Bồn' },
  { src: 'ch5-4-photo-2.png', text: 'Nhà tưởng niệm và Bia ghi danh 13 liệt sĩ TNXP Truông Bồn' },
  { src: 'ch5-4-photo-3.png', text: 'Tượng đài Thanh niên xung phong tại Truông Bồn' },
  { src: 'ch5-4-photo-5.png?v=2', text: 'Cụm tượng đài 10 nữ anh hùng liệt sĩ TNXP Ngã ba Đồng Lộc' },
  { src: 'ch5-4-photo-6.png', text: 'Tượng đài Chiến thắng tại Khu di tích Ngã ba Đồng Lộc' },
];
const STAMP_STEP = 370;

function StampColumn({ offset, hidden }: { offset: number; hidden?: boolean }) {
  return (
    <>
      {STAMPS.map((s, i) => {
        const top = offset + i * STAMP_STEP;
        return (
          <div key={`${offset}-${s.src}`} aria-hidden={hidden || undefined}>
            <FsImage src={img('ch5-photo-frame.png')} x={0} y={top} W={524.604} H={370.38} w={368.354} h={523.18} rot={89.78} crop={[100, 125.06, 0, -13.04]} />
            <FsImage src={img(s.src)} alt={hidden ? '' : s.text} x={60} y={top + 39} W={420.653} H={270.147} w={419.989} h={269.11} rot={-0.14} />
            <p className="fs-abs fs-caption" style={{ left: 262 - 176.8, top: top + 322.6, width: 353.6 }}>
              {s.text}
            </p>
          </div>
        );
      })}
    </>
  );
}

function CreditsContent({ hidden }: { hidden?: boolean }) {
  return (
    <div className="ch5-credits-block" aria-hidden={hidden || undefined}>
      <div className="ch5-credits-bottom-spacer" aria-hidden="true" />

      <section className="ch5-credits-section ch5-credits-center">
        <h2 className="ch5-credits-h1">GHI NHẬN ĐÓNG GÓP</h2>
        <h3 className="ch5-credits-h2">NHỮNG LÁ THƯ KHÔNG DẤU BƯU ĐIỆN</h3>
        <p className="ch5-credits-subtitle">
          <em>Website kể chuyện tương tác</em>
        </p>
        <p className="ch5-credits-body">
          Một dự án kể chuyện lấy cảm hứng từ lịch sử Truông Bồn năm 1968, được phát triển thông qua
          câu chuyện hư cấu về An và Minh. Từ nghiên cứu tư liệu, xây dựng kịch bản đến minh họa và
          thiết kế trải nghiệm tương tác, sản phẩm là kết quả của quá trình sáng tạo và thực hiện
          tập thể.
        </p>
      </section>

      <hr className="ch5-credits-divider" />

      <section className="ch5-credits-section ch5-credits-center">
        <h3 className="ch5-credits-h3">ĐỘI NGŨ THỰC HIỆN</h3>
        <p className="ch5-credits-role">Thành Viên Nhóm 1</p>
        <ul className="ch5-credits-names">
          <li>Nguyễn Phương Dung</li>
          <li>Nguyễn Hồng Thùy Dung</li>
          <li>Đỗ Thanh Thảo</li>
          <li>Nguyễn Quang Tấn</li>
          <li>Phan Thị Nhật Linh</li>
          <li>Nguyễn Ngọc Linh</li>
        </ul>
      </section>

      <section className="ch5-credits-section ch5-credits-center">
        <h3 className="ch5-credits-h3">CỐ VẤN HỌC THUẬT</h3>
        <p className="ch5-credits-advisor">ThS. Nguyễn Thu Trang</p>
      </section>

      <section className="ch5-credits-section">
        <h3 className="ch5-credits-h3 ch5-credits-center">TƯ LIỆU VÀ NGUỒN THAM KHẢO</h3>
        <ul className="ch5-credits-refs">
          <li>Báo Điện tử Chính phủ – Tư liệu về Khu di tích lịch sử Truông Bồn.</li>
          <li>
            Bảo tàng Lịch sử quốc gia – <em>Khúc tráng ca Truông Bồn</em> (2016).
          </li>
          <li>
            Báo Nghệ An – Tư liệu về những lá thư của liệt sĩ Hoàng Kim Giao và các hiện vật tại
            Truông Bồn.
          </li>
          <li>
            Báo Dân trí – Các bài viết về lịch sử, hiện vật và câu chuyện tình yêu trên tuyến lửa
            Truông Bồn.
          </li>
          <li>
            Nguyễn Minh Châu – <em>Những vùng trời khác nhau</em> (1970), có truyện ngắn{' '}
            <em>Mảnh trăng cuối rừng</em>.
          </li>
          <li>
            Các tài liệu nghiên cứu về nghệ thuật kể chuyện, cấu trúc kịch bản và học tập đa phương
            tiện được liệt kê trong báo cáo dự án.
          </li>
        </ul>
        <p className="ch5-credits-note">
          <strong>LƯU Ý:</strong> Câu chuyện và nhân vật được xây dựng hư cấu, lấy cảm hứng từ bối
          cảnh, tư liệu lịch sử và những chất liệu có thật về con người trong thời chiến.
        </p>
      </section>

      <section className="ch5-credits-section">
        <h3 className="ch5-credits-h3 ch5-credits-center">LỜI CẢM ƠN</h3>
        <p className="ch5-credits-body">
          Nhóm xin trân trọng cảm ơn ThS. Nguyễn Thu Trang đã hướng dẫn, định hướng và đóng góp
          những ý kiến quý báu trong quá trình thực hiện dự án.
        </p>
        <p className="ch5-credits-body">
          Cảm ơn các cơ quan báo chí, đơn vị lưu trữ, tác giả và những nguồn tư liệu đã góp phần
          cung cấp chất liệu lịch sử cho quá trình nghiên cứu và sáng tạo.
        </p>
      </section>

      <hr className="ch5-credits-divider" />

      <section className="ch5-credits-section">
        <h3 className="ch5-credits-h3 ch5-credits-center">LỜI NHẮN GỬI</h3>
        <p className="ch5-credits-body">
          Cảm ơn bạn đã dành thời gian khám phá câu chuyện. Đằng sau những trang thư là những tình
          cảm, ước mơ và nỗi niềm từng hiện hữu trong những năm tháng chiến tranh. Bởi đã có biết bao
          con người bình dị từng yêu thương, chờ đợi và âm thầm cống hiến, dù tên tuổi không được
          lưu lại trong những trang sử. Nhưng chính họ, cùng những điều lớn lao mà họ đã làm, đã
          góp phần tạo nên cuộc sống bình yên hôm nay.
        </p>
        <p className="ch5-credits-body">
          Mong rằng những ký ức ấy sẽ nhắc chúng ta biết trân trọng hơn hiện tại, trân trọng những
          người đang ở bên mình.
        </p>
        <p className="ch5-credits-cta-line">
          Hôm nay, hãy dành một lời yêu thương cho người bạn trân quý và cùng chia sẻ câu chuyện này
          để những giá trị đẹp tiếp tục được lan tỏa.
        </p>
      </section>
    </div>
  );
}

export function SceneCh5Tribute({ isActive }: SceneProps) {
  const { stepTimeSec, isDone } = useSyncedTimeline(CH5_5_4_STEPS, { isActive });
  const [showAfterCredits, setShowAfterCredits] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackTab, setFeedbackTab] = useState<'write' | 'saved'>('write');
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [letters, setLetters] = useState<ReaderLetter[]>(() => loadLocalReaderLetters());
  const [recentSavedId, setRecentSavedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingRemote, setIsLoadingRemote] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  const shareTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isActive) {
      setIsFeedbackOpen(false);
      setShowAfterCredits(false);
      return;
    }
    if (!isDone) return;
    const timer = window.setTimeout(() => {
      setShowAfterCredits(true);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [isActive, isDone]);

  useEffect(() => {
    if (!isActive && !isFeedbackOpen) return;
    let cancelled = false;
    setIsLoadingRemote(true);
    void fetchRemoteReaderLetters()
      .then((remote) => {
        if (cancelled || !remote) return;
        setLetters((prev) => {
          const merged = mergeReaderLetters(remote, prev);
          saveLocalReaderLetters(merged);
          return merged;
        });
      })
      .finally(() => {
        if (!cancelled) setIsLoadingRemote(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isActive, isFeedbackOpen]);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
    };
  }, []);

  const persistLetters = (next: ReaderLetter[]) => {
    setLetters(next);
    saveLocalReaderLetters(next);
  };

  const handleSubmitLetter = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || isSubmitting) return;
    const tempId = `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const cleanAuthor = author.trim() || 'Một bạn đọc';
    const optimisticLetter: ReaderLetter = {
      id: tempId,
      author: cleanAuthor,
      message: trimmed,
      createdAt: formatLetterDate(new Date().toISOString()),
      synced: false,
    };
    persistLetters([optimisticLetter, ...letters]);
    setAuthor('');
    setMessage('');
    setRecentSavedId(tempId);
    setFeedbackTab('saved');

    setIsSubmitting(true);
    setSubmitStatus('Đang gửi vào sổ lưu bút...');
    const result = await submitReaderLetter({
      author: cleanAuthor,
      message: trimmed,
    });
    setIsSubmitting(false);

    if (result.status === 'synced') {
      setLetters((prev) => {
        const updated = prev.map((item) => (item.id === tempId ? result.letter : item));
        saveLocalReaderLetters(updated);
        return updated;
      });
      setRecentSavedId(result.letter.id);
      setSubmitStatus('Đã gửi vào sổ lưu bút ✓');
    } else {
      setSubmitStatus('Đã lưu trên máy (chưa đồng bộ mạng)');
    }
  };

  const handleDeleteLetter = (id: string) => {
    persistLetters(letters.filter((item) => item.id !== id));
  };

  const showShareFeedback = (text: string) => {
    setShareStatus(text);
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
    }
    shareTimerRef.current = window.setTimeout(() => {
      shareTimerRef.current = null;
      setShareStatus('');
    }, 2600);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = {
      title: 'Những Bức Thư Không Dấu Bưu Điện — Truông Bồn 1968',
      text: 'Cùng khám phá câu chuyện tương tác lấy cảm hứng từ lịch sử Truông Bồn năm 1968.',
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // User cancelled or share unavailable — fallback to clipboard below
    }
    try {
      await navigator.clipboard.writeText(url);
      showShareFeedback('Đã sao chép liên kết!');
    } catch {
      showShareFeedback('Hãy sao chép link trên thanh địa chỉ nhé!');
    }
  };

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Lời tri ân và ghi nhận đóng góp"
    >
      <FigmaStage height={1024} safeTop={60} safeBottom={964}>
        <div
          className="fs-abs fs-stamp-window"
          style={{ left: 118, top: -180, width: 525, height: 1440 }}
        >
          <div className="fs-stamp-track">
            <StampColumn offset={54 - STAMPS.length * STAMP_STEP} hidden />
            <StampColumn offset={54} />
            <StampColumn offset={54 + STAMPS.length * STAMP_STEP} hidden />
          </div>
        </div>

        <FsText
          x={731}
          cy={520}
          width={504}
          className={`is-static ch5-tribute-intro ${showAfterCredits ? 'is-exiting' : ''}`}
        >
          <TimedTypewriterText
            cues={CH5_5_4_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
          />
        </FsText>

        {showAfterCredits ? (
          <div
            className="fs-abs ch5-credits-window"
            style={{ left: 710, top: -40, width: 590, height: 1104 }}
            aria-label="Ghi nhận đóng góp và lời nhắn gửi"
          >
            <div className="ch5-credits-track">
              <CreditsContent />
              <CreditsContent hidden />
            </div>
          </div>
        ) : null}
      </FigmaStage>

      <div
        className="ch5-feedback-dock"
        onClick={(event) => event.stopPropagation()}
      >
        {isFeedbackOpen ? (
          <div className="ch5-feedback-popover" role="region" aria-label="Ghi nhận đóng góp">
            <div className="ch5-feedback-header">
              <div className="ch5-feedback-tabs" role="tablist" aria-label="Chế độ mẩu thư phản hồi">
                <button
                  type="button"
                  role="tab"
                  aria-selected={feedbackTab === 'write'}
                  className={`ch5-feedback-tab ${feedbackTab === 'write' ? 'is-active' : ''}`}
                  onClick={() => setFeedbackTab('write')}
                >
                  Viết lời nhắn
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={feedbackTab === 'saved'}
                  className={`ch5-feedback-tab ${feedbackTab === 'saved' ? 'is-active' : ''}`}
                  onClick={() => setFeedbackTab('saved')}
                >
                  Đã lưu ({letters.length})
                </button>
              </div>

              <div className="ch5-feedback-header-right">
                <button
                  type="button"
                  className="ch5-share-btn"
                  onClick={() => void handleShare()}
                >
                  {shareStatus || 'Chia sẻ'}
                </button>
                <button
                  type="button"
                  className="ch5-feedback-close"
                  aria-label="Đóng hộp ghi nhận đóng góp"
                  onClick={() => setIsFeedbackOpen(false)}
                >
                  ×
                </button>
              </div>
            </div>

            {feedbackTab === 'write' ? (
              <form className="ch5-feedback-form" onSubmit={handleSubmitLetter}>
                <input
                  type="text"
                  className="ch5-feedback-input"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  maxLength={60}
                  placeholder="Tên của bạn (không bắt buộc)"
                  aria-label="Tên của bạn"
                />
                <textarea
                  className="ch5-feedback-textarea"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={320}
                  rows={3}
                  required
                  placeholder="Gửi một lời yêu thương hoặc cảm nhận sau khi đọc câu chuyện..."
                  aria-label="Lời nhắn gửi lại"
                />
                <div className="ch5-feedback-actions">
                  <span className="ch5-feedback-hint">
                    Lời nhắn sẽ được lưu vào sổ lưu bút chung của dự án
                  </span>
                  <button
                    type="submit"
                    className="ch5-feedback-submit"
                    disabled={!message.trim() || isSubmitting}
                  >
                    {isSubmitting ? 'Đang gửi...' : 'Gửi mẩu thư'}
                  </button>
                </div>
              </form>
            ) : (
              <div
                className="ch5-saved-notes-list"
                onWheel={(event) => event.stopPropagation()}
              >
                {submitStatus ? (
                  <p className="ch5-feedback-status" role="status">
                    {submitStatus}
                  </p>
                ) : null}
                {isLoadingRemote && letters.length === 0 ? (
                  <p className="ch5-notes-empty">Đang tải sổ lưu bút...</p>
                ) : letters.length === 0 ? (
                  <p className="ch5-notes-empty">
                    Chưa có mẩu thư nào được lưu. Hãy viết lời nhắn đầu tiên của bạn nhé!
                  </p>
                ) : (
                  letters.map((item) => (
                    <article
                      key={item.id}
                      className={`ch5-note-card ${item.id === recentSavedId ? 'is-recent' : ''}`}
                    >
                      <div className="ch5-note-meta">
                        <strong className="ch5-note-author">{item.author}</strong>
                        <span className="ch5-note-date">{item.createdAt}</span>
                        {!item.synced ? (
                          <button
                            type="button"
                            className="ch5-note-delete"
                            aria-label={`Xóa mẩu thư của ${item.author}`}
                            onClick={() => handleDeleteLetter(item.id)}
                          >
                            ×
                          </button>
                        ) : null}
                      </div>
                      <p className="ch5-note-message">{item.message}</p>
                    </article>
                  ))
                )}
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="ch5-feedback-launcher"
            onClick={() => setIsFeedbackOpen(true)}
            aria-expanded={false}
          >
            <span aria-hidden="true">✉</span>
            <span>Ghi nhận đóng góp{letters.length > 0 ? ` (${letters.length})` : ''}</span>
          </button>
        )}
      </div>
    </section>
  );
}
