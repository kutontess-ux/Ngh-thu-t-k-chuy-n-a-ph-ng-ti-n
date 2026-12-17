import { useState } from 'react';
import { CH2_2_0_CUES, CH2_2_0_STEPS, CH2_2_1_CUES, CH2_2_1_STEPS } from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { assetUrl } from '../utils/assetUrl';
import { TimedTypewriterText } from './TimedTypewriterText';

/* ==================== Scene 0: 2.1 Road 15A Cover ==================== */
interface SceneCh2HeroProps {
  isActive: boolean;
}

export function SceneCh2Hero({ isActive }: SceneCh2HeroProps) {
  return (
    <section
      className={`cinema-illustrated-scene ch2-hero-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-1"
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

      <div className="ch2-hero-content ch2-hero-content--cover">
        <p className="ch2-chapter-kicker">CHƯƠNG 2 · ĐƯỜNG 15A, THÁNG 7/1968</p>
        <h1 id="heading-ch2-2-1" className="ch2-hero-title">
          Mùa hè đỏ lửa
        </h1>
      </div>
    </section>
  );
}

/* ==================== Scene 1: 2.2 Khe Giao Convoy (Sticky 595:378) ==================== */
interface SceneCh2KheGiaoProps {
  isActive: boolean;
}

export function SceneCh2KheGiao({ isActive }: SceneCh2KheGiaoProps) {
  return (
    <section
      className={`cinema-illustrated-scene ch2-khe-giao-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-2"
    >
      <h2 id="heading-ch2-2-2" className="sr-only">
        Đoàn xe vận tải qua Khe Giao trên tuyến đường 15A tháng 7 năm 1968
      </h2>

      <div className="ch2-hero-backdrop">
        <img
          src={assetUrl('assets/images/ch2-khe-giao-bg.png')}
          alt="Núi rừng Trường Sơn và đoàn xe vận tải tiến vào tuyến lửa đường 15A"
          className="ch2-hero-mountains ch2-khe-giao-bg"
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

      <div className="ch2-khe-giao-scrim" aria-hidden="true" />

      <figure className="ch2-khe-giao-photo-card">
        <div className="ch2-khe-giao-photo-frame">
          <img
            src={assetUrl('assets/images/ch2-doc-khe-giao.png')}
            alt="Cận cảnh đoàn xe vận tải vào miền Nam di chuyển dọc theo tuyến đường 15 qua Khe Giao"
          />
        </div>
        <figcaption className="ch2-khe-giao-caption">
          Cận cảnh đoàn xe vận tải vào miền Nam di chuyển dọc theo tuyến đường 15 qua Khe Giao
          (Nguồn: Bảo tàng Hà Tĩnh).
        </figcaption>
      </figure>
    </section>
  );
}

/* ==================== Scene 2: 1.1 Interactive Route 15A Map ==================== */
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
    leftPct: 18,
    topPct: 28,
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
    leftPct: 40,
    topPct: 37,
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
    leftPct: 57,
    topPct: 55,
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
    leftPct: 72,
    topPct: 76,
    tooltipSide: 'left',
  },
];

interface SceneCh2RouteMapProps {
  isActive: boolean;
}

export function SceneCh2RouteMap({ isActive }: SceneCh2RouteMapProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_0_STEPS, { isActive });
  const [selectedPinId, setSelectedPinId] = useState<RoutePinItem['id']>('km0');
  const [hoveredPinId, setHoveredPinId] = useState<RoutePinItem['id'] | null>(null);

  const activePinId = hoveredPinId ?? selectedPinId;
  const activePin = ROUTE_15A_PINS.find((p) => p.id === activePinId) ?? ROUTE_15A_PINS[0];

  return (
    <section
      className={`ch2-map-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-1-1"
      onClick={skipToEnd}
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
        className="ch2-map-route-overlay"
      />

      <h2 id="heading-ch2-1-1" className="sr-only">
        Bản đồ tuyến đường chiến lược 15A qua Truông Bồn tháng 7 năm 1968
      </h2>

      <div className="ch2-map-narrative-wrap">
        <TimedTypewriterText
          cues={CH2_2_0_CUES}
          currentTimeSec={stepTimeSec}
          isComplete={isDone}
          className="ch2-map-narrative"
        />
      </div>

      <div className="ch2-map-pins-layer">
        {ROUTE_15A_PINS.map((pin) => {
          const isPinActive = activePinId === pin.id;
          return (
            <div
              key={pin.id}
              className={`ch2-map-pin-anchor ch2-map-pin-anchor--${pin.tooltipSide} ${
                pin.tooltipV === 'down' ? 'ch2-map-pin-anchor--down' : ''
              } ${isPinActive ? 'is-open' : ''}`}
              style={{ left: `${pin.leftPct}%`, top: `${pin.topPct}%` }}
              onMouseEnter={() => setHoveredPinId(pin.id)}
              onMouseLeave={() => setHoveredPinId((prev) => (prev === pin.id ? null : prev))}
            >
              <button
                type="button"
                className={`ch2-map-pin-btn ${isPinActive ? 'is-selected' : ''}`}
                aria-pressed={selectedPinId === pin.id}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedPinId(pin.id);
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

      <figure className="ch2-map-preview-frame">
        <div className="ch2-map-preview-inner">
          <img src={assetUrl(activePin.photoSrc)} alt={activePin.photoAlt} />
        </div>
        <figcaption className="ch2-map-preview-caption">
          {activePin.number} · {activePin.label}
        </figcaption>
      </figure>
    </section>
  );
}

/* ==================== Scene 3: 2.3 An's Portrait & Mother (Sticky 595:381) ==================== */
interface SceneCh2AnPortraitProps {
  isActive: boolean;
}

export function SceneCh2AnPortrait({ isActive }: SceneCh2AnPortraitProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH2_2_1_STEPS, { isActive });

  const showAn = isDone || stepTimeSec >= 0.2;
  const showMother = isDone || stepTimeSec >= 8.5;

  return (
    <section
      className={`ch2-an-scene parchment-ch3 ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-3"
      onClick={skipToEnd}
    >
      <img
        src={assetUrl('assets/images/ch2-an-bg.png')}
        alt=""
        aria-hidden="true"
        className="ch2-an-watercolor-wash"
      />

      <h2 id="heading-ch2-2-3" className="sr-only">
        O An tuổi hai mươi và lời dặn của mẹ trước ngày lên đường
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

/* ==================== Scene 4: 2.3.1 Open Notebook Zoom (Sticky 595:381) ==================== */
interface SceneCh2NotebookOpenProps {
  isActive: boolean;
}

export function SceneCh2NotebookOpen({ isActive }: SceneCh2NotebookOpenProps) {
  return (
    <section
      className={`ch2-notebook-scene parchment-ch3 ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-ch2-2-3-1"
    >
      <h2 id="heading-ch2-2-3-1" className="sr-only">
        Cuốn vở nhỏ mở trang giấy trắng theo An đến Truông Bồn
      </h2>
      <div className="ch2-notebook-stage">
        <img
          src={assetUrl('assets/images/ch2-notebook-open.png')}
          alt="Cuốn vở nhỏ mở trang giấy trắng mẹ gửi theo An"
          className="ch2-notebook-stage-img"
        />
      </div>
    </section>
  );
}

/* ==================== Scene 5: 2.3.2 TNXP Historical Artifacts Pair (Dissolve) ==================== */
export function SceneCh2ArchivalPair() {
  return (
    <section
      className="ch2-archival-pair-scene parchment-ch3"
      aria-labelledby="heading-ch2-2-3-2"
    >
      <div className="ch2-archival-pair-inner">
        <span className="ch3-doc-badge">TƯ LIỆU LỊCH SỬ · THANH NIÊN XUNG PHONG 1968</span>
        <h2 id="heading-ch2-2-3-2" className="sr-only">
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
