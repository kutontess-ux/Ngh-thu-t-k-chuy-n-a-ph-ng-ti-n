import { useEffect, useRef, useState } from 'react';
import { useAudioSettings } from '../context/AudioSettingsContext';
import {
  CH1_1_1_CUES,
  CH1_1_1_STEPS,
  CH1_1_2_P1_CUES,
  CH1_1_2_P2_CUES,
  CH1_1_2_STEPS,
  CH1_1_3_CUES,
  CH1_1_3_STEPS,
} from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { playLetterRustleSfx } from '../utils/playSfx';
import { FigmaStage, FsImage, FsText, PAPER_STYLE, img, type CropSpec } from './FigmaStage';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneProps {
  isActive: boolean;
}

interface SceneCh1OpeningProps extends SceneProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

const PETAL_A: CropSpec['crop'] = [212.74, 187.55, -23.27, 0];
const PETAL_B: CropSpec['crop'] = [341.7, 213.7, -240.86, -107.64];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

interface FallingPetalProps {
  src: string;
  x: number;
  y: number;
  W: number;
  H: number;
  w: number;
  h: number;
  rot: number;
  crop: CropSpec['crop'];
  progress: number;
  opacity: number;
  fromX: number;
  fromY: number;
  fromRot: number;
  windVariant: 1 | 2 | 3;
}

function FallingPetal({
  src,
  x,
  y,
  W,
  H,
  w,
  h,
  rot,
  crop,
  progress,
  opacity,
  fromX,
  fromY,
  fromRot,
  windVariant,
}: FallingPetalProps) {
  const rem = 1 - progress;
  return (
    <div
      className="fs-abs"
      style={{
        left: x,
        top: y,
        width: W,
        height: H,
        zIndex: 4,
        opacity,
        transform: `translate3d(${rem * fromX}px, ${rem * fromY}px, 0) rotate(${rem * fromRot}deg)`,
        willChange: 'transform, opacity',
      }}
    >
      <div className={`ch1-petal-wind ch1-petal-wind--${windVariant}`}>
        <FsImage
          src={src}
          x={0}
          y={0}
          W={W}
          H={H}
          w={w}
          h={h}
          rot={rot}
          crop={crop}
          className="ch1-hover-petal"
        />
      </div>
    </div>
  );
}

/* ==================== Bìa Chương 1 + 1.1 Nắng Truông Bồn (Parallax Scroll) ==================== */
export function SceneCh1Opening({ scrollRef, isActive }: SceneCh1OpeningProps) {
  const coverTrackRef = useRef<HTMLDivElement | null>(null);
  const sunlightTrackRef = useRef<HTMLDivElement | null>(null);

  const [coverP, setCoverP] = useState(0);
  const [sunlightP, setSunlightP] = useState(0);
  const [sunlightVoReady, setSunlightVoReady] = useState(false);
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);

  useEffect(() => {
    const root = scrollRef.current;
    const coverEl = coverTrackRef.current;
    const sunEl = sunlightTrackRef.current;
    if (!root || !coverEl || !sunEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const rootRect = root.getBoundingClientRect();
      const coverRect = coverEl.getBoundingClientRect();
      const sunRect = sunEl.getBoundingClientRect();

      const coverTravel = Math.max(1, coverRect.height - rootRect.height);
      const rawCoverP = clamp((rootRect.top - coverRect.top) / coverTravel, 0, 1);

      const entered = rootRect.bottom - sunRect.top;
      const rawSunlightP = clamp(
        (entered - rootRect.height * 0.15) / Math.max(1, sunRect.height - rootRect.height * 0.3),
        0,
        1,
      );

      setCoverP(reduced ? 1 : rawCoverP);
      setSunlightP(reduced ? 1 : rawSunlightP);

      if (!isActive) {
        setSunlightVoReady(false);
      } else if (entered >= rootRect.height * 0.45) {
        setSunlightVoReady(true);
      } else if (entered < rootRect.height * 0.12) {
        setSunlightVoReady(false);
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

  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH1_1_1_STEPS, {
    isActive: isActive && sunlightVoReady,
    startDelaySec: 0.45,
  });

  // Cover split-hands & title reveal
  const splitEased = easeOutCubic(clamp(coverP / 0.78, 0, 1));
  const titleEased = easeOutCubic(clamp((coverP - 0.14) / 0.56, 0, 1));

  // Frame 2 staggered fall
  const photoRaw = clamp(sunlightP / 0.52, 0, 1);
  const photoP = easeOutCubic(photoRaw);
  const photoOpacity = clamp(photoRaw * 1.6, 0, 1);

  const p1Raw = clamp((sunlightP - 0.3) / 0.42, 0, 1);
  const p1 = easeOutCubic(p1Raw);
  const p1Opacity = clamp(p1Raw * 1.8, 0, 1);

  const p2Raw = clamp((sunlightP - 0.44) / 0.42, 0, 1);
  const p2 = easeOutCubic(p2Raw);
  const p2Opacity = clamp(p2Raw * 1.8, 0, 1);

  const p3Raw = clamp((sunlightP - 0.56) / 0.42, 0, 1);
  const p3 = easeOutCubic(p3Raw);
  const p3Opacity = clamp(p3Raw * 1.8, 0, 1);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch1-opening-scroll">
      <div className="ch1-paper-backdrop" style={PAPER_STYLE} aria-hidden="true" />

      {/* Section 1: Bìa Chương 1 — 2 bàn tay tách ra lộ tiêu đề */}
      <div ref={coverTrackRef} className="ch1-cover-track">
        <section className="ch1-cover-sticky" aria-labelledby="heading-ch1-cover">
          <FigmaStage safeTop={130} safeBottom={890}>
            {/* Bàn tay phải + lá thư (578:142) */}
            <div
              className="ch1-hand-motion"
              style={{
                transform: `translate3d(${splitEased * 500}px, ${-splitEased * 65}px, 0)`,
              }}
            >
              <FsImage
                src={img('ch1-cover-branch.png')}
                x={-134}
                y={-333}
                W={1777.282}
                H={1252.764}
                w={1610}
                h={891}
                rot={13.95}
                crop={[100, 180.69, 0, 0]}
              />
            </div>

            {/* Bàn tay trái (578:146) */}
            <div
              className="ch1-hand-motion"
              style={{
                transform: `translate3d(${-splitEased * 470}px, ${splitEased * 55}px, 0)`,
              }}
            >
              <FsImage
                src={img('ch1-cover-branch.png')}
                x={-243}
                y={272}
                W={1060.381}
                H={624.863}
                w={994}
                h={397}
                rot={13.95}
                crop={[157.93, 395.58, 0.05, -219.25]}
              />
            </div>

            {/* Dòng chữ lộ ra ở khoảng trống chính giữa */}
            <h1
              id="heading-ch1-cover"
              className="fs-abs fs-title ch1-cover-title"
              style={{
                left: 721.82 - 435,
                top: 419.03,
                width: 870,
                opacity: titleEased,
                transform: `translate3d(0, ${(1 - titleEased) * 18}px, 0) scale(${0.86 + titleEased * 0.14})`,
              }}
            >
              Miền ký ức giữa trang giấy cũ
            </h1>
          </FigmaStage>

          <p
            className={`ch1-scroll-cue ${coverP > 0.12 ? 'is-hidden' : ''}`}
            aria-hidden="true"
          >
            Cuộn xuống để mở miền ký ức
          </p>
        </section>
      </div>

      {/* Section 2: 1.1 Truông Bồn hôm nay — ảnh cũ rơi xuống + 3 cánh hoa bay theo gió */}
      <div ref={sunlightTrackRef} className="ch1-sunlight-track">
        <section
          className="ch1-sunlight-sticky"
          aria-label="Truông Bồn hôm nay"
          onClick={skipToEnd}
        >
          <FigmaStage safeTop={145} safeBottom={925}>
            {/* Tấm ảnh cũ Truông Bồn rơi nhẹ xuống vị trí */}
            <div
              className="ch1-photo-fall"
              style={{
                opacity: photoOpacity,
                transform: `translate3d(0, ${(1 - photoP) * -280}px, 0) rotate(${(1 - photoP) * -5.5}deg) scale(${0.93 + photoP * 0.07})`,
              }}
            >
              <div className={`ch1-photo-zoom ${isPhotoHovered ? 'is-hovered' : ''}`}>
                <FsImage
                  src={img('ch1-1-1-hills.png')}
                  x={-232}
                  y={169}
                  W={1672}
                  H={941}
                  opacity={0.47}
                />
                <FsImage src={img('ch1-1-1-hills.png')} x={-245} y={151} W={1672} H={941} />
                <FsImage
                  src={img('ch1-1-1-photo.png')}
                  alt="Đồi thông Truông Bồn hôm nay"
                  x={453}
                  y={246}
                  W={915.798}
                  H={669.89}
                  w={845.932}
                  h={556.411}
                  rot={8.09}
                  crop={[99.37, 139.7, 0.63, -33.74]}
                />
              </div>

              <div
                className="ch1-photo-hitbox"
                style={{ left: 458, top: 273, width: 906, height: 616, transform: 'rotate(8.09deg)' }}
                onPointerEnter={() => setIsPhotoHovered(true)}
                onPointerLeave={() => setIsPhotoHovered(false)}
              />
            </div>

            {/* Tự sự 1.1 */}
            <FsText
              x={100}
              cy={244}
              width={353}
              className="is-static"
              style={{ opacity: sunlightVoReady ? 1 : clamp(sunlightP * 2.5, 0, 1) }}
            >
              <TimedTypewriterText
                cues={CH1_1_1_CUES}
                currentTimeSec={stepTimeSec}
                isComplete={isDone}
              />
            </FsText>

            {/* 3 cánh hoa rơi nối tiếp sau tấm ảnh, rung bay theo gió nhẹ & zoom khi hover */}
            <FallingPetal
              src={img('ch15-petal-sprite.png')}
              x={-52}
              y={337}
              W={184.503}
              H={157.854}
              w={158.038}
              h={119.514}
              rot={15.72}
              crop={PETAL_A}
              progress={p1}
              opacity={p1Opacity}
              fromX={-45}
              fromY={-320}
              fromRot={-28}
              windVariant={1}
            />
            <FallingPetal
              src={img('ch15-flower-sprite.png')}
              x={231}
              y={690}
              W={253}
              H={227}
              w={253}
              h={227}
              rot={0}
              crop={[302.36, 224.56, 0, 0]}
              progress={p2}
              opacity={p2Opacity}
              fromX={35}
              fromY={-360}
              fromRot={22}
              windVariant={2}
            />
            <FallingPetal
              src={img('ch15-petal-sprite.png')}
              x={1253}
              y={665}
              W={161.648}
              H={168.268}
              w={133.37}
              h={142.167}
              rot={12.85}
              crop={PETAL_B}
              progress={p3}
              opacity={p3Opacity}
              fromX={50}
              fromY={-340}
              fromRot={32}
              windVariant={3}
            />
          </FigmaStage>
        </section>
      </div>
    </div>
  );
}

/* ==================== 1.2 Cuốn sổ trên bàn gỗ (Figma 615:123) ==================== */
export function SceneCh1Table({ isActive }: SceneProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH1_1_2_STEPS, {
    isActive,
  });

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Cuốn sổ tay trên bàn gỗ"
      onClick={skipToEnd}
    >
      <FigmaStage safeTop={110} safeBottom={900}>
        <FsImage
          className="fs-reveal"
          style={{ ['--d' as string]: '0.2s' }}
          src={img('ch1-1-2-table.png')}
          alt="Bàn tay già nua lần giở cuốn sổ tay cũ trên chiếc bàn gỗ"
          x={-199}
          y={32}
          W={1107}
          H={1107}
        />
        <FsText x={835} cy={322} width={480} className="is-static">
          <TimedTypewriterText
            cues={CH1_1_2_P1_CUES}
            currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
            isComplete={isDone || stepIndex > 0}
          />
        </FsText>
        <FsText x={835} cy={547.5} width={480} className="is-static">
          <TimedTypewriterText
            cues={CH1_1_2_P2_CUES}
            currentTimeSec={stepIndex === 1 ? stepTimeSec : 0}
            isComplete={isDone}
          />
        </FsText>
      </FigmaStage>
    </section>
  );
}

/* ==================== 1.3 / 1.4 Mở lá thư trong sổ (Figma 615:140 & 631:483) ==================== */
interface SceneCh1NotebookProps extends SceneProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isOpen: boolean;
  onOpenLetter?: () => void;
}

export function SceneCh1Notebook({
  scrollRef,
  isActive,
  isOpen,
  onOpenLetter,
}: SceneCh1NotebookProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH1_1_3_STEPS, { isActive });
  const { isMuted } = useAudioSettings();

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch1-notebook-scroll" style={PAPER_STYLE}>
      <section
        className="ch1-notebook-frame"
        aria-label="Lá thư gấp tư trong cuốn sổ"
        onClick={skipToEnd}
      >
        <FigmaStage height={1140} safeTop={40} safeBottom={1060}>
          <FsImage src={img('ch1-notebook.png')} alt="Cuốn sổ tay cũ mở ra" x={217} y={56} W={1082} H={779} />
          {isOpen ? (
            <FsImage
              className="fs-unfold ch1-letter-open-hover"
              src={img('ch1-letter-open.png')}
              alt="Lá thư mở ra với nét mực tím đã nhòe"
              x={738}
              y={229}
              W={480}
              H={384}
            />
          ) : (
            <button
              type="button"
              className="fs-abs fs-letter-btn"
              style={{ left: 694, top: 178, width: 580.689, height: 489.743 }}
              onClick={(event) => {
                event.stopPropagation();
                playLetterRustleSfx(isMuted);
                onOpenLetter?.();
              }}
              aria-label="Mở lá thư gấp tư để xem"
            >
              <FsImage
                src={img('ch1-letter-folded.png')}
                x={0}
                y={0}
                W={580.689}
                H={489.743}
                w={527.832}
                h={421.234}
                rot={-7.9}
              />
              <span
                className="fs-abs fs-click-hint"
                style={{ left: 890 - 694, top: 396.41 - 178 - 26.4, width: 187.465, height: 52.823 }}
              >
                click vào đây để xem thư
              </span>
            </button>
          )}
          <FsImage src={img('ch1-hoa-mua.png')} x={595} y={178} W={419} H={536} className="fs-sway is-slow" />
          <FsImage src={img('ch1-hand.png')} x={4} y={207} W={1415} H={1210} className="fs-no-pointer" />
          <FsText x={190} cy={882} width={610} className="is-static">
            <TimedTypewriterText
              cues={CH1_1_3_CUES}
              currentTimeSec={stepTimeSec}
              isComplete={isDone}
            />
          </FsText>
        </FigmaStage>
      </section>
    </div>
  );
}
