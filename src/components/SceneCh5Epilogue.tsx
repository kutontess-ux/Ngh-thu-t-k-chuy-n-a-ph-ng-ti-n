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
import { FigmaStage, FsImage, FsText, PAPER_STYLE, img, type CropSpec } from './FigmaStage';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneProps {
  isActive: boolean;
}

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

function Petals({ rows }: { rows: PetalRow[] }) {
  return (
    <>
      {rows.map(([x, y, W, H, w, h, rot, crop], i) => (
        <FsImage
          key={i}
          className={`fs-float ${i % 2 ? 'is-slow' : ''}`}
          style={{ animationDelay: `${-(i * 0.7)}s` }}
          src={img('ch15-petal-sprite.png')}
          x={x} y={y} W={W} H={H} w={w} h={h} rot={rot} crop={crop}
        />
      ))}
    </>
  );
}

/* ==================== Bìa Chương 5 (Figma 504:280) ==================== */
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

export function SceneCh5Cover(_: SceneProps) {
  const flower = img('ch15-flower-sprite.png');
  return (
    <section className="fs-layer" style={PAPER_STYLE} aria-labelledby="heading-ch5-cover">
      <FigmaStage height={709}>
        <Petals rows={COVER_PETALS} />
        <FsImage className="fs-sway" src={flower} x={72} y={363} W={253} H={227} crop={[302.36, 224.56, 0, 0]} />
        <FsImage className="fs-sway is-slow" src={flower} x={27} y={236} W={197} H={122} radius={43} crop={[286.51, 307.08, -5.11, -135.48]} />
        <FsImage className="fs-sway" src={flower} x={1115} y={99} W={145.904} H={165.016} w={147.98} h={125.214} rot={98.59} radius={51} crop={[346.14, 272.6, -204.86, -92.69]} />
        <FsImage className="fs-sway is-slow" src={flower} x={186} y={62} W={173.154} H={150.387} w={151.907} h={122.834} rot={-11.38} radius={76} crop={[366.02, 301.63, -123.9, -109.55]} />
        <FsImage className="fs-sway" src={flower} x={1089} y={300} W={317.921} H={325.326} w={258.911} h={246.944} rot={70.95} radius={42} crop={[321.42, 224.56, -228.59, 6.58]} />
        <FsImage className="fs-sway is-slow" src={flower} x={1230} y={212} W={229.112} H={175.135} w={202.727} h={123.64} rot={16.14} crop={[261.67, 286.03, -85.52, 0]} />
        <p className="fs-abs fs-chapter-tag fs-reveal" style={{ left: 520, top: 262, width: 400, ['--d' as string]: '0.1s' }}>
          Chương 5
        </p>
        <h1
          id="heading-ch5-cover"
          className="fs-abs fs-title fs-reveal"
          style={{ left: 720 - 463, top: 322, width: 926, ['--d' as string]: '0.4s' }}
        >
          Mùa hoa nở từ đất đỏ
        </h1>
      </FigmaStage>
    </section>
  );
}

/* ==================== 5.1 Truông Bồn hôm nay — scroll (Figma 467:83) ==================== */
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

interface Polaroid {
  frame: [number, number, number, number, number, number]; // x, y, W, H, w, h (rotated 89.78°)
  photo: [number, number, number, number, number, number]; // x, y, W, H, w, h (rotated -0.14°)
  caption: [number, number, number]; // centre x, centre y, width
  src: string;
  text: string;
  fontSize?: number;
}

const P51_POLAROIDS: Polaroid[] = [
  { frame: [519, 317, 447.39, 315.867, 314.139, 446.175], photo: [563.04, 349.45, 358.739, 230.386, 358.173, 229.502], caption: [742.15, 592.75, 237.6], src: 'ch5-1-photo-1.png', text: 'Tiểu đội 2, Đại đội 317 san lấp hố bom' },
  { frame: [133, 461.81, 518.076, 365.773, 363.772, 516.669], photo: [184, 499.39, 415.418, 266.786, 414.763, 265.762], caption: [392.86, 777.54, 413], src: 'ch5-1-photo-2.png', text: 'Toàn cảnh Khu di tích lịch sử quốc gia Truông Bồn' },
  { frame: [815.16, 537.67, 490.839, 346.544, 344.648, 489.506], photo: [863.48, 573.28, 393.578, 252.761, 392.957, 251.791], caption: [1065.06, 836.63, 217.4], src: 'ch5-1-photo-3.png', text: 'Khu mộ và nhà che mộ 13 liệt sĩ' },
  { frame: [671, 860, 452.315, 319.344, 317.597, 451.087], photo: [715.53, 892.81, 362.688, 232.923, 362.115, 232.028], caption: [900.7, 1135.49, 178.1], src: 'ch5-1-photo-4.png', text: 'Đài tưởng niệm và phù điêu' },
  { frame: [223, 778, 475.906, 336, 334.162, 474.613], photo: [269.85, 812.52, 381.604, 245.071, 381.002, 244.13], caption: [461.39, 1071.26, 264.7], src: 'ch5-1-photo-5.png', text: 'Xe thồ mà TNXP sử dụng tại Truông Bồn' },
  { frame: [382, 593, 633.661, 447.378, 444.931, 631.94], photo: [444.38, 638.96, 508.099, 326.308, 507.297, 325.055], caption: [703.79, 978.95, 354.6], src: 'ch5-1-photo-6.png', text: 'Không gian bên trong nhà truyền thống', fontSize: 20 },
];

function PolaroidCard({ p, index }: { p: Polaroid; index: number }) {
  const [fx, fy, fW, fH, fw, fh] = p.frame;
  const [px, py, pW, pH, pw, ph] = p.photo;
  const [cx, cy, cw] = p.caption;
  const d = { ['--d' as string]: `${0.5 + index * 0.25}s` };
  return (
    <>
      <FsImage className="fs-reveal" style={d} src={img('ch5-photo-frame.png')} x={fx} y={fy} W={fW} H={fH} w={fw} h={fh} rot={89.78} crop={[100, 125.06, 0, -13.04]} />
      <FsImage className="fs-reveal" style={d} src={img(p.src)} alt={p.text} x={px} y={py} W={pW} H={pH} w={pw} h={ph} rot={-0.14} />
      <p
        className="fs-abs fs-caption fs-reveal"
        style={{ ...d, left: cx - cw / 2, top: cy, width: cw, fontSize: p.fontSize ?? 15 }}
      >
        {p.text}
      </p>
    </>
  );
}

interface ScrollSceneProps extends SceneProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export function SceneCh5Today({ scrollRef, isActive }: ScrollSceneProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH5_5_1_STEPS, { isActive });

  return (
    <div ref={scrollRef} className="cinema-scroll-layer" style={PAPER_STYLE}>
      <section
        className="fs-scroll-inner"
        aria-label="Truông Bồn hôm nay"
        onClick={skipToEnd}
      >
        <FigmaStage height={1257} mode="width">
          <FsText x={261} cy={223.5} width={925} className="is-static">
            <TimedTypewriterText
              cues={CH5_5_1_CUES}
              currentTimeSec={stepTimeSec}
              isComplete={isDone}
            />
          </FsText>
          {P51_POLAROIDS.map((p, i) => (
            <PolaroidCard key={p.src} p={p} index={i} />
          ))}
          <Petals rows={P51_PETALS} />
        </FigmaStage>
      </section>
    </div>
  );
}

/* ==================== 5.2 Minh khép cuốn sổ (Figma 673:494) ==================== */
export function SceneCh5OldMinh({ isActive }: SceneProps) {
  const { stepIndex, stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH5_5_2_STEPS, {
    isActive,
  });
  const bubbleShown = isDone || stepIndex >= 2;

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Minh khép lại cuốn sổ"
      onClick={skipToEnd}
    >
      <FigmaStage>
        <FsImage
          className="fs-reveal"
          style={{ ['--d' as string]: '0.2s' }}
          src={img('ch5-2-road.png')}
          alt="Con đường trải nhựa giữa những bụi hoa mua tím"
          x={14} y={511} W={911} H={513}
        />
        <FsText x={730} cy={272} width={505} className="is-static">
          <TimedTypewriterText
            cues={CH5_5_2_P1_CUES}
            currentTimeSec={stepIndex === 0 ? stepTimeSec : 999}
            isComplete={isDone || stepIndex > 0}
          />
        </FsText>
        <FsText x={730} cy={534.5} width={505} className="is-static">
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
      <FigmaStage>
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
  { src: 'ch5-4-photo-5.png', text: 'Cụm tượng đài 10 nữ anh hùng liệt sĩ TNXP Ngã ba Đồng Lộc' },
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

export function SceneCh5Tribute({ isActive }: SceneProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH5_5_4_STEPS, { isActive });

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Lời tri ân"
      onClick={skipToEnd}
    >
      <FigmaStage>
        <div className="fs-abs fs-stamp-window" style={{ left: 138, top: 0, width: 525, height: 1024 }}>
          <div className="fs-stamp-track">
            <StampColumn offset={54} />
            <StampColumn offset={54 + STAMPS.length * STAMP_STEP} hidden />
          </div>
        </div>
        <FsText x={731} cy={520} width={504} className="is-static">
          <TimedTypewriterText
            cues={CH5_5_4_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
          />
        </FsText>
      </FigmaStage>
    </section>
  );
}
