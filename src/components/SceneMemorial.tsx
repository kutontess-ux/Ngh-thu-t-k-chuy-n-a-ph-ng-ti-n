import { CH4_MEMORIAL_LEAD_CUES, CH4_MEMORIAL_STEPS } from '../data/voiceoverCues';
import { useSyncedTimeline } from '../hooks/useSyncedTimeline';
import { TimedTypewriterText } from './TimedTypewriterText';

interface SceneMemorialProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneMemorial({ scrollRef, isActive }: SceneMemorialProps) {
  const { stepTimeSec, isDone, skipToEnd } = useSyncedTimeline(CH4_MEMORIAL_STEPS, { isActive });

  return (
    <div ref={scrollRef} className="cinema-scroll-layer">
      <section
        className="cinema-scroll-inner parchment-dark"
        aria-labelledby="heading-memorial"
        onClick={skipToEnd}
      >
        <div className="scene-memorial-inner">
          <h2 id="heading-memorial" className="sr-only">
            Tưởng niệm 13 liệt sĩ Truông Bồn và nhân chứng Bà Trần Thị Thông
          </h2>

          <TimedTypewriterText
            cues={CH4_MEMORIAL_LEAD_CUES}
            currentTimeSec={stepTimeSec}
            isComplete={isDone}
            className="memorial-lead"
          />

          <figure className="memorial-figure">
            <img
              src="./assets/images/memorial-13-martyrs.png"
              alt="Bộ chân dung 13 liệt sĩ thanh niên xung phong Truông Bồn hy sinh ngày 31 tháng 10 năm 1968"
              className="memorial-photo-13"
              width={1032}
              height={459}
              loading="lazy"
            />
            <figcaption className="memorial-caption">Bộ chân dung 13 liệt sĩ Truông Bồn</figcaption>
          </figure>

          <figure className="memorial-figure">
            <img
              src="./assets/images/memorial-tran-thi-thong.png"
              alt="Chân dung Bà Trần Thị Thông — nhân chứng lịch sử, tiểu đội trưởng sống sót duy nhất của Tiểu đội 2, Đại đội 317 tại Truông Bồn"
              className="memorial-photo-witness"
              width={839}
              height={580}
              loading="lazy"
            />
            <figcaption className="memorial-caption">Bà Trần Thị Thông.</figcaption>
          </figure>

          <footer className="editorial-footer">
            <h2>Ghi chú tư liệu &amp; ranh giới hư cấu</h2>
            <p>
              Trong dự án <strong>Những bức thư không dấu bưu điện</strong>, hai nhân vật{' '}
              <strong>An</strong> và <strong>Minh</strong> cùng các mẩu thư tay gấp tư, hốc đá ven
              đường và chiếc lược bạc là chi tiết sáng tác hư cấu nhằm giúp người trẻ đồng cảm với
              đời sống tinh thần của thế hệ đi trước. Toàn bộ sự kiện rạng sáng{' '}
              <strong>31/10/1968</strong>, sự hy sinh của{' '}
              <strong>13 liệt sĩ Tiểu đội 2, Đại đội 317</strong> và nhân chứng{' '}
              <strong>Bà Trần Thị Thông</strong> là tư liệu lịch sử có thật.
            </p>

            <ul className="editorial-sources">
              <li>
                Thông tấn xã Việt Nam (2023).{' '}
                <em>Truông Bồn – huyền thoại về 13 thanh niên xung phong (31/10/1968)</em>.
              </li>
              <li>
                Công an Nghệ An (2016). <em>Chuyện tình trên tuyến lửa Truông Bồn</em>.
              </li>
              <li>
                Đặng Vương Hưng (Biên soạn, 2023). <em>Những lá thư thời chiến Việt Nam</em>, NXB
                Chính trị quốc gia Sự thật.
              </li>
            </ul>

            <p className="editorial-credits">
              Nhóm 1 · Học phần Nghệ thuật kể chuyện đa phương tiện (MUL1398-20261-03) — PTIT
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}
