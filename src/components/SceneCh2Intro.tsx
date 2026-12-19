import { useEffect, useRef, useState } from 'react';
import { CH2_2_0_CUES, CH2_2_0_STEPS, CH2_2_1_CUES, CH2_2_1_STEPS } from '../data/voiceoverCues';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 0: 2.0 -> 2.0.1 Opening Title & Narrative Parallax ==================== */
interface SceneCh2OpeningProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2Opening({ scrollRef, isActive }: SceneCh2OpeningProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const [narrativeRevealed, setNarrativeRevealed] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setNarrativeRevealed(false);
    } else if (progress >= 0.28) {
      setNarrativeRevealed(true);
    }
  }, [isActive, progress]);

  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_0_STEPS, {
    isActive: isActive && narrativeRevealed,
  });

  const titleOpacity = Math.max(0, 1 - progress / 0.36);
  const narrativeOpacity = narrativeRevealed
    ? Math.min(1, Math.max(0.18, (progress - 0.2) / 0.3))
    : 0;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-opening-track">
        <section
          className={`ch2-opening-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-0"
          onClick={() => {
            if (narrativeRevealed) skipToEnd();
          }}
        >
          <div
            className="ch2-opening-stage"
            style={{ '--p': progress } as React.CSSProperties}
          >
            <img
              src={assetUrl('assets/images/ch2-khe-giao-bg.png')}
              alt="Núi rừng Trường Sơn và đoàn xe vận tải tiến vào tuyến lửa đường 15A"
              className="ch2-opening-bg"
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
            <div className="ch2-opening-scrim" aria-hidden="true" />

            <div
              className="ch2-opening-title-wrap"
              style={{
                opacity: titleOpacity,
                transform: `translate3d(-50%, calc(-50% - ${progress * 80}px), 0)`,
              }}
            >
              <h1 id="heading-ch2-2-0" className="ch2-opening-title">
                Bưu điện giữa tuyến lửa
              </h1>
            </div>

            <div
              className={`ch2-opening-narrative-wrap ${narrativeRevealed ? 'is-revealed' : ''}`}
              style={{ opacity: narrativeOpacity }}
            >
              <TimedTypewriterText
                cues={CH2_2_0_CUES}
                currentTimeSec={stepTimeSec}
                isComplete={isDone}
                className="ch2-opening-narrative"
              />
            </div>

            <p
              className={`ch3-scroll-cue ${progress > 0.35 ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              Cuộn để vào tuyến lửa đường 15A ↓
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 1: 2.1 -> 2.1.4 Hybrid Interactive Route 15A Map ==================== */
interface RoutePinItem {
  id: 'km0' | 'ql15a' | 'truongbon' | 'gateway';
  number: string;
  label: string;
  title: string;
  description: string;
  photoSrc: string;
  photoAlt: string;
  leftPct: number;
  topPct: number;
  tooltipSide: 'right' | 'left';
  tooltipV?: 'up' | 'down';
}

const ROUTE_15A_PINS: readonly RoutePinItem[] = [
  {
    id: 'km0',
    number: '01',
    label: 'Km 0',
    title: 'KM 0 — NƠI KHỞI NGUỒN CON ĐƯỜNG HUYỀN THOẠI',
    description:
      'Nằm ở vùng bán sơn địa Tân Kỳ, Cột mốc Km 0 là điểm xuất phát của tuyến đường cơ giới chiến lược phía Đông Trường Sơn — Đường Hồ Chí Minh huyền thoại. Từ nơi đây, hàng triệu tấn vũ khí, lương thực và những đoàn quân từ hậu phương bắt đầu hành trình vượt mưa bom bão đạn tiến vào chi viện cho chiến trường miền Nam.',
    photoSrc: 'assets/images/ch2-map-photo-km0.png',
    photoAlt: 'Cột mốc Km 0 Tân Kỳ — điểm khởi nguồn đường Hồ Chí Minh',
    leftPct: 24,
    topPct: 22,
    tooltipSide: 'right',
    tooltipV: 'down',
  },
  {
    id: 'ql15a',
    number: '02',
    label: 'QL15A',
    title: 'TUYẾN ĐƯỜNG 15A — YẾT HẦU CHI VIỆN MIỀN NAM',
    description:
      'Dài khoảng 200 km chạy qua Nghệ An, tuyến đường chiến lược 15A (hay còn gọi là đường 30) là tuyến vận tải dự bị trọng yếu thay thế Quốc lộ 1A khi bị không quân Mỹ phong tỏa. Mọi chuyến hàng từ Km 0 muốn vào tới Ngã ba Đồng Lộc hay chiến trường B, C đều bắt buộc phải đi qua “yết hầu” này.',
    photoSrc: 'assets/images/ch2-map-photo-ql15a.png',
    photoAlt: 'Tuyến đường chiến lược 15A qua vùng núi Nghệ An',
    leftPct: 42,
    topPct: 33,
    tooltipSide: 'right',
    tooltipV: 'down',
  },
  {
    id: 'truongbon',
    number: '03',
    label: 'Trọng điểm',
    title: 'TRUÔNG BỒN — “TỌA ĐỘ LỬA” GIỮA LÒNG XỨ NGHỆ',
    description:
      'Đoạn đèo dốc hiểm trở dài vỏn vẹn 5 km nhưng đã hứng chịu gần 19.000 quả bom Mỹ (1964–1968). Giữa “túi bom” ấy, các chiến sĩ TNXP đã lấy thân mình làm cọc tiêu sống, giữ cho mạch máu giao thông không bao giờ tắc.',
    photoSrc: 'assets/images/ch2-map-photo-truongbon.png',
    photoAlt: 'Trọng điểm Truông Bồn giữa tuyến lửa xứ Nghệ',
    leftPct: 58,
    topPct: 53,
    tooltipSide: 'left',
  },
  {
    id: 'gateway',
    number: '04',
    label: 'Cửa ngõ',
    title: 'CỬA NGÕ VÀO TIỀN TUYẾN — MẠCH MÁU KHÔNG BAO GIỜ TẮT',
    description:
      'Vượt qua được trọng điểm Truông Bồn, những đoàn xe vận tải tiếp tục xuôi theo đường 15A tiến thẳng vào Ngã ba Đồng Lộc và các chiến trường miền Nam. Mọi cung đường qua dải đất miền Trung này đều được đánh đổi bằng mồ hôi, tuổi thanh xuân và máu xương của hàng vạn thanh niên xung phong ngày đêm bám trụ.',
    photoSrc: 'assets/images/ch2-map-photo-gateway.png',
    photoAlt: 'Đoàn xe vượt qua Truông Bồn tiến vào tiền tuyến miền Nam',
    leftPct: 73,
    topPct: 77,
    tooltipSide: 'left',
  },
];

interface SceneCh2RouteMapProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2RouteMap({ scrollRef, isActive }: SceneCh2RouteMapProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [hoveredPinId, setHoveredPinId] = useState<RoutePinItem['id'] | null>(null);
  const lastPinRef = useRef<RoutePinItem>(ROUTE_15A_PINS[0]);

  useEffect(() => {
    setHoveredPinId(null);
  }, [isActive]);

  const activePin = hoveredPinId
    ? ROUTE_15A_PINS.find((p) => p.id === hoveredPinId) ?? null
    : null;
  if (activePin) {
    lastPinRef.current = activePin;
  }
  const previewPin = activePin ?? lastPinRef.current;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-map-track">
        <section
          className={`ch2-map-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-1"
          onPointerUp={(event) => {
            if (event.pointerType === 'touch') {
              setHoveredPinId(null);
            }
          }}
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-map-paper-bg"
          />
          <img
            src={assetUrl('assets/images/ch2-map-base.png')}
            alt="Bản đồ địa hình tuyến đường chiến lược 15A qua Nghệ An"
            className="ch2-map-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-map-route.png')}
            alt=""
            aria-hidden="true"
            className="ch2-map-route-overlay ch2-map-route-overlay--full"
          />

          <h2 id="heading-ch2-2-1" className="sr-only">
            Bản đồ tương tác tuyến đường chiến lược 15A từ Km 0 tới Truông Bồn
          </h2>

          <div className="ch2-map-pins-layer">
            {ROUTE_15A_PINS.map((pin) => {
              const isPinActive = hoveredPinId === pin.id;
              return (
                <div
                  key={pin.id}
                  className={`ch2-map-pin-anchor ch2-map-pin-anchor--${pin.tooltipSide} ${
                    pin.tooltipV === 'down' ? 'ch2-map-pin-anchor--down' : ''
                  } ${isPinActive ? 'is-open' : ''}`}
                  style={{ left: `${pin.leftPct}%`, top: `${pin.topPct}%` }}
                >
                  <button
                    type="button"
                    className={`ch2-map-pin-btn ${isPinActive ? 'is-selected' : ''}`}
                    aria-expanded={isPinActive}
                    onMouseEnter={() => setHoveredPinId(pin.id)}
                    onMouseLeave={() => setHoveredPinId((prev) => (prev === pin.id ? null : prev))}
                    onFocus={() => setHoveredPinId(pin.id)}
                    onBlur={() => setHoveredPinId((prev) => (prev === pin.id ? null : prev))}
                    onPointerUp={(event) => {
                      if (event.pointerType === 'touch') {
                        event.stopPropagation();
                        setHoveredPinId((prev) => (prev === pin.id ? null : pin.id));
                      }
                    }}
                  >
                    <span className="ch2-map-pin-pulse" aria-hidden="true" />
                    <span className="ch2-map-pin-label">{pin.label}</span>
                  </button>

                  <div className="ch2-map-tooltip" role="region" aria-label={pin.title}>
                    <span className="ch2-map-tooltip-num">{pin.number}</span>
                    <h3 className="ch2-map-tooltip-title">{pin.title}</h3>
                    <p className="ch2-map-tooltip-desc">{pin.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <figure
            className={`ch2-map-preview-frame ${activePin ? 'is-shown' : ''}`}
            aria-hidden={!activePin}
          >
            <div className="ch2-map-preview-inner">
              <img src={assetUrl(previewPin.photoSrc)} alt={previewPin.photoAlt} />
            </div>
            <figcaption className="ch2-map-preview-caption">
              {previewPin.number} · {previewPin.label}
            </figcaption>
          </figure>

          {activePin ? (
            <div className="ch2-map-mobile-card" role="region" aria-label={activePin.title}>
              <span className="ch2-map-tooltip-num">{activePin.number}</span>
              <h3 className="ch2-map-tooltip-title">{activePin.title}</h3>
              <p className="ch2-map-tooltip-desc">{activePin.description}</p>
            </div>
          ) : null}

          <p className="ch3-scroll-cue ch2-map-cue" aria-hidden="true">
            Di chuột vào từng chấm đỏ trên bản đồ để xem chú thích ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 3: 2.3 AN - 20 tuổi Character Dossier (Parallax) ==================== */
interface SceneCh2AnProfileProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2AnProfile({ scrollRef, isActive }: SceneCh2AnProfileProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_1_STEPS, { isActive });

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-dossier-track">
        <section
          className={`ch2-dossier-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-3"
          onClick={skipToEnd}
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-bg-wash-warm.png')}
            alt=""
            aria-hidden="true"
            className="ch2-wash-layer ch2-wash-layer--warm"
          />
          <img
            src={assetUrl('assets/images/ch2-deco-notebook-corner.png')}
            alt=""
            aria-hidden="true"
            className="ch2-dossier-notebook-deco"
          />
          <img
            src={assetUrl('assets/images/ch2-deco-star.png')}
            alt=""
            aria-hidden="true"
            className="ch2-dossier-star-deco"
          />

          <div className="ch2-dossier-grid">
            <div
              className="ch2-dossier-copy-col"
              style={{
                opacity: Math.min(1, 0.94 + progress * 0.06),
                transform: `translate3d(0, ${(0.5 - progress) * 24}px, 0)`,
              }}
            >
              <img
                src={assetUrl('assets/images/ch2-paper-strip.png')}
                alt=""
                aria-hidden="true"
                className="ch2-dossier-strip"
              />
              <h2 id="heading-ch2-2-3" className="ch2-dossier-title">
                AN - 20 tuổi
              </h2>
              <p className="ch2-dossier-subtitle">Nữ thanh niên xung phong</p>
              <TimedTypewriterText
                cues={CH2_2_1_CUES}
                currentTimeSec={stepTimeSec}
                isComplete={isDone}
                className="ch2-dossier-body"
              />
            </div>

            <div
              className="ch2-dossier-art-col"
              style={{
                transform: `translate3d(0, ${(0.5 - progress) * -36}px, 0)`,
              }}
            >
              <img
                src={assetUrl('assets/images/ch2-char-an.png')}
                alt="Minh họa cô gái thanh niên xung phong An tuổi hai mươi"
                className="ch2-dossier-portrait"
              />
            </div>
          </div>

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn để xem tư liệu TNXP ↓
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== Scene 4: 2.3.1 TNXP Artifacts Opposing Parallax ==================== */
interface SceneCh2AnArtifactsProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh2AnArtifacts({ scrollRef, isActive }: SceneCh2AnArtifactsProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-scroll-layer">
      <div ref={trackRef} className="ch2-artifacts-track">
        <section
          className={`ch2-artifacts-sticky ${isActive ? 'is-scene-entered' : ''}`}
          aria-labelledby="heading-ch2-2-3-1"
        >
          <img
            src={assetUrl('assets/images/ch2-map-paper-bg.png')}
            alt=""
            aria-hidden="true"
            className="ch2-paper-base-img"
          />
          <img
            src={assetUrl('assets/images/ch2-bg-wash-soft.png')}
            alt=""
            aria-hidden="true"
            className="ch2-wash-layer ch2-wash-layer--soft"
          />
          <img
            src={assetUrl('assets/images/ch2-paper-strip.png')}
            alt=""
            aria-hidden="true"
            className="ch2-artifacts-strip"
          />

          <h2 id="heading-ch2-2-3-1" className="sr-only">
            Tư liệu cọc tiêu và trang phục nữ thanh niên xung phong Truông Bồn
          </h2>

          <div className="ch2-artifacts-stage">
            <figure
              className="ch2-artifact-polaroid ch2-artifact-polaroid--tl"
              style={{
                transform: `translate3d(${(0.5 - progress) * -55}px, ${(0.5 - progress) * 28}px, 0) rotate(4deg)`,
              }}
            >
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

            <figure
              className="ch2-artifact-polaroid ch2-artifact-polaroid--br"
              style={{
                transform: `translate3d(${(0.5 - progress) * 55}px, ${(0.5 - progress) * -28}px, 0) rotate(-3.7deg)`,
              }}
            >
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

          <p className="ch3-scroll-cue" aria-hidden="true">
            Cuộn xuống để tiếp tục ↓
          </p>
        </section>
      </div>
    </div>
  );
}
