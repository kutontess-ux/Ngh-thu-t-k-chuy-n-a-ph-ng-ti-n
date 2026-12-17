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

/* ==================== Bìa Chương 1 (Figma 571:87) ==================== */
export function SceneCh1Cover(_: SceneProps) {
  return (
    <section className="fs-layer" style={PAPER_STYLE} aria-labelledby="heading-ch1-cover">
      <FigmaStage>
        <FsImage
          className="fs-drift"
          src={img('ch1-cover-branch.png')}
          x={-134} y={-333} W={1777.282} H={1252.764} w={1610} h={891} rot={13.95}
          crop={[100, 180.69, 0, 0]}
        />
        <FsImage
          className="fs-drift is-slow"
          src={img('ch1-cover-branch.png')}
          x={-243} y={272} W={1060.381} H={624.863} w={994} h={397} rot={13.95}
          crop={[157.93, 395.58, 0.05, -219.25]}
        />
        <h1
          id="heading-ch1-cover"
          className="fs-abs fs-title fs-reveal"
          style={{ left: 721.82 - 435, top: 419.03, width: 870, ['--d' as string]: '0.4s' }}
        >
          Miền ký ức giữa trang giấy cũ
        </h1>
        <p className="fs-abs fs-chapter-tag fs-reveal" style={{ left: 520, top: 360, width: 400, ['--d' as string]: '0.1s' }}>
          Chương 1
        </p>
      </FigmaStage>
    </section>
  );
}

/* ==================== 1.1 Nắng Truông Bồn (Figma 631:301) ==================== */
const PETAL_A: CropSpec['crop'] = [212.74, 187.55, -23.27, 0];
const PETAL_B: CropSpec['crop'] = [341.7, 213.7, -240.86, -107.64];

export function SceneCh1Sunlight({ isActive }: SceneProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH1_1_1_STEPS, { isActive });

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Truông Bồn hôm nay"
      onClick={skipToEnd}
    >
      <FigmaStage>
        <FsImage src={img('ch1-1-1-hills.png')} x={-232} y={169} W={1672} H={941} opacity={0.47} />
        <FsImage className="fs-kenburns" src={img('ch1-1-1-hills.png')} x={-245} y={151} W={1672} H={941} />
        <FsImage
          className="fs-reveal fs-photo"
          style={{ ['--d' as string]: '0.6s' }}
          src={img('ch1-1-1-photo.png')}
          alt="Đồi thông Truông Bồn hôm nay"
          x={453} y={246} W={915.798} H={669.89} w={845.932} h={556.411} rot={8.09}
          crop={[99.37, 139.7, 0.63, -33.74]}
        />
        <FsText x={100} cy={244} width={353} className="is-static">
          <TimedTypewriterText
            cues={CH1_1_1_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
          />
        </FsText>
        <FsImage
          className="fs-sway"
          src={img('ch15-flower-sprite.png')}
          x={231} y={690} W={253} H={227}
          crop={[302.36, 224.56, 0, 0]}
        />
        <FsImage className="fs-float" src={img('ch15-petal-sprite.png')} x={-52} y={337} W={184.503} H={157.854} w={158.038} h={119.514} rot={15.72} crop={PETAL_A} />
        <FsImage className="fs-float is-slow" src={img('ch15-petal-sprite.png')} x={1253} y={665} W={161.648} H={168.268} w={133.37} h={142.167} rot={12.85} crop={PETAL_B} />
      </FigmaStage>
    </section>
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
      <FigmaStage>
        <FsImage
          className="fs-reveal"
          style={{ ['--d' as string]: '0.2s' }}
          src={img('ch1-1-2-table.png')}
          alt="Bàn tay già nua lần giở cuốn sổ tay cũ trên chiếc bàn gỗ"
          x={-199} y={32} W={1107} H={1107}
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
  isOpen: boolean;
  onOpenLetter?: () => void;
}

export function SceneCh1Notebook({ isActive, isOpen, onOpenLetter }: SceneCh1NotebookProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH1_1_3_STEPS, { isActive });
  const { isMuted } = useAudioSettings();

  return (
    <section
      className="fs-layer"
      style={PAPER_STYLE}
      aria-label="Lá thư gấp tư trong cuốn sổ"
      onClick={skipToEnd}
    >
      <FigmaStage>
        <FsImage src={img('ch1-notebook.png')} alt="Cuốn sổ tay cũ mở ra" x={217} y={56} W={1082} H={779} />
        {isOpen ? (
          <FsImage
            className="fs-unfold"
            src={img('ch1-letter-open.png')}
            alt="Lá thư mở ra với nét mực tím đã nhòe"
            x={738} y={229} W={480} H={384}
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
              y={0} W={580.689} H={489.743} w={527.832} h={421.234} rot={-7.9}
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
  );
}
