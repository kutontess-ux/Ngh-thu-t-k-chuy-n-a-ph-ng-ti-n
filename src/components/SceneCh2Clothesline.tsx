import { useRef } from 'react';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { assetUrl } from '../utils/assetUrl';

export interface ClotheslineCardItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  pinVariant: 'a' | 'b';
  tiltDeg: number;
}

interface SceneCh2ClotheslineProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
  headingId: string;
  badgeText: string;
  headingText?: string;
  narrativeText?: string;
  cards: readonly ClotheslineCardItem[];
}

export function SceneCh2Clothesline({
  scrollRef,
  isActive,
  headingId,
  badgeText,
  headingText,
  narrativeText,
  cards,
}: SceneCh2ClotheslineProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);

  const totalCards = cards.length;

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch2-clothesline-scroll-layer">
      <section className="ch2-clothesline-track" ref={trackRef} aria-labelledby={headingId}>
        <div className="ch2-clothesline-sticky">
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

          <header className="ch2-clothesline-header">
            <span className="ch3-doc-badge">{badgeText}</span>
            {headingText ? (
              <h2 id={headingId} className="ch2-clothesline-title">
                {headingText}
              </h2>
            ) : (
              <h2 id={headingId} className="sr-only">
                {badgeText}
              </h2>
            )}
            {narrativeText && <p className="ch2-clothesline-lead">{narrativeText}</p>}
          </header>

          <div className="ch2-clothesline-stage">
            <img
              src={assetUrl('assets/images/ch2-clothesline-rope.png')}
              alt=""
              aria-hidden="true"
              className="ch2-clothesline-rope"
            />

            <div
              className="ch2-clothesline-rail"
              style={
                {
                  '--rail-progress': progress,
                } as React.CSSProperties
              }
            >
              {cards.map((card, idx) => {
                const peak = totalCards > 1 ? idx / (totalCards - 1) : 0.5;
                const dist = Math.min(1, Math.abs(progress - peak) * 2.15);
                const focusScale = 1.08 - dist * 0.34;
                const focusOpacity = 1 - dist * 0.28;

                return (
                  <figure
                    key={card.id}
                    className="ch2-clothesline-card"
                    style={
                      {
                        '--card-tilt': `${card.tiltDeg}deg`,
                        '--card-scale': focusScale.toFixed(3),
                        '--card-opacity': focusOpacity.toFixed(3),
                      } as React.CSSProperties
                    }
                  >
                    <img
                      src={assetUrl(
                        card.pinVariant === 'a'
                          ? 'assets/images/ch2-pin-a.png'
                          : 'assets/images/ch2-pin-b.png',
                      )}
                      alt=""
                      aria-hidden="true"
                      className="ch2-clothesline-pin"
                    />
                    <div className="ch2-polaroid-shell">
                      <img
                        src={assetUrl('assets/images/ch2-polaroid-frame.png')}
                        alt=""
                        aria-hidden="true"
                        className="ch2-polaroid-frame-bg"
                      />
                      <div className="ch2-polaroid-photo-wrap">
                        <img src={assetUrl(card.src)} alt={card.alt} loading="eager" />
                      </div>
                      <figcaption className="ch2-polaroid-caption">{card.caption}</figcaption>
                    </div>
                  </figure>
                );
              })}
            </div>
          </div>

          <p className="ch2-clothesline-cue">
            Cuộn xuống để lướt từng ảnh từ phải sang trái (cuộn lên để quay lại) ↓
          </p>
        </div>
      </section>
    </div>
  );
}

export const CH2_GALLERY_1_CARDS: readonly ClotheslineCardItem[] = [
  {
    id: 'a02',
    src: 'assets/images/ch2-doc-a02-meeting.png',
    alt: 'Bộ đội và thanh niên xung phong họp bàn bảo vệ tuyến đường Truông Bồn',
    caption: 'Bộ đội và thanh niên xung phong họp bàn bảo vệ tuyến đường Truông Bồn (Nguồn: VnExpress).',
    pinVariant: 'a',
    tiltDeg: -7,
  },
  {
    id: 'a03',
    src: 'assets/images/ch2-doc-a03-bomb-crater.png',
    alt: 'Tiểu đội 2, Đại đội 317 san lấp hố bom tại Truông Bồn tháng 8/1968',
    caption: 'Tiểu đội 2, Đại đội 317 san lấp hố bom tại Truông Bồn tháng 8/1968 (Nguồn: VnExpress).',
    pinVariant: 'b',
    tiltDeg: 7,
  },
  {
    id: 'a08',
    src: 'assets/images/ch2-doc-a08-dongloc-road.png',
    alt: 'Tuyến lửa Đồng Lộc năm 1968 với đường đất và hố bom',
    caption: 'Tuyến lửa Đồng Lộc năm 1968 với đường đất và hố bom (Nguồn: Báo Quân khu 4).',
    pinVariant: 'a',
    tiltDeg: -4.5,
  },
  {
    id: '15a',
    src: 'assets/images/ch2-doc-15a-aerial.png',
    alt: 'Không ảnh đường 15A qua Thượng Lộc, Can Lộc bị bom Mỹ phá hủy cầu và tuyến đường',
    caption:
      'Không ảnh đường 15A qua Thượng Lộc, Can Lộc (cũ) bị bom Mỹ phá hủy cầu và tuyến đường (Nguồn: Bảo tàng Hà Tĩnh).',
    pinVariant: 'b',
    tiltDeg: 6.5,
  },
];

export const CH2_GALLERY_2_CARDS: readonly ClotheslineCardItem[] = [
  {
    id: 'comb-vothitan',
    src: 'assets/images/ch2-doc-comb-vothitan.png',
    alt: 'Chiếc lược và lọn tóc thề của liệt sĩ Võ Thị Tần và anh Nguyễn Đức Hồng',
    caption:
      'Chiếc lược và lọn tóc thề của liệt sĩ Võ Thị Tần và anh Nguyễn Đức Hồng (Nguồn: Bảo tàng Ngã ba Đồng Lộc).',
    pinVariant: 'a',
    tiltDeg: -7,
  },
  {
    id: 'portrait-vothitan',
    src: 'assets/images/ch2-doc-portrait-vothitan.png',
    alt: 'Chân dung liệt sĩ Võ Thị Tần, Đồng Lộc',
    caption: 'Chân dung liệt sĩ Võ Thị Tần, Đồng Lộc (Nguồn: Báo Hà Tĩnh).',
    pinVariant: 'b',
    tiltDeg: 7,
  },
  {
    id: 'songbook-huong',
    src: 'assets/images/ch2-doc-songbook-huong.png',
    alt: 'Sổ hát, học bạ và đồ dùng của chị Trần Thị Hường',
    caption: 'Sổ hát, học bạ và đồ dùng của chị Trần Thị Hường (Nguồn: Tiền Phong).',
    pinVariant: 'a',
    tiltDeg: -4.5,
  },
  {
    id: 'bicycle-truongbon',
    src: 'assets/images/ch2-doc-bicycle-truongbon.png',
    alt: 'Xe thồ của TNXP được lưu giữ tại Khu di tích Truông Bồn',
    caption: 'Xe thồ của TNXP được lưu giữ tại Khu di tích Truông Bồn (Nguồn: VnExpress).',
    pinVariant: 'b',
    tiltDeg: 6.5,
  },
];
