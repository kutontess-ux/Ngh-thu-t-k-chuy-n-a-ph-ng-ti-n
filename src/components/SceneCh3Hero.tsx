import { useRef, useState } from 'react';
import { useElementScrollProgress } from '../hooks/useElementScrollProgress';
import { assetUrl } from '../utils/assetUrl';

interface SceneCh3HeroProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export function SceneCh3Hero({ scrollRef, isActive }: SceneCh3HeroProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackRef, scrollRef, isActive);
  const [beamFocus, setBeamFocus] = useState({ x: 64, y: 46 });

  const rawTitleP = Math.min(1, Math.max(0, (progress - 0.12) / 0.56));
  const titleProgress = 1 - (1 - rawTitleP) ** 3;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const rawX = ((event.clientX - rect.left) / rect.width) * 100;
    const rawY = ((event.clientY - rect.top) / rect.height) * 100;
    // Keep subtle ±5% warm beam shift centered around the illuminated title
    const x = 64 + ((rawX - 50) / 50) * 5;
    const y = 46 + ((rawY - 50) / 50) * 4;
    setBeamFocus({ x, y });
  };

  return (
    <div ref={scrollRef} className="cinema-scroll-layer ch3-scroll-layer">
      <div ref={trackRef} className="ch3-hero-track">
        <section
          className={`ch3-hero-sticky ${isActive ? 'is-beam-lit' : ''}`}
          aria-labelledby="heading-ch3"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setBeamFocus({ x: 64, y: 46 })}
        >
          <div
            className="ch3-hero-stage"
            style={
              {
                '--p': progress,
                '--title-p': titleProgress,
                '--beam-x': `${beamFocus.x}%`,
                '--beam-y': `${beamFocus.y}%`,
              } as React.CSSProperties
            }
          >
            <img
              src={assetUrl('assets/images/ch3-hero-bg.png')}
              alt="Ánh đèn pin rọi sáng trong đêm rừng Truông Bồn"
              className="ch3-hero-bg"
            />

            <div className="ch3-hero-vignette" aria-hidden="true" />
            <div className="ch3-hero-beam-glow" aria-hidden="true" />

            {/* 4 flying paper fragments with Wix Hồi 4 diagonal scatter parallax + ±5deg swing */}
            <div className="ch3-flying-letter ch3-flying-letter--1" aria-hidden="true">
              <div className="ch3-flying-swing">
                <div className="ch3-flying-inner ch3-flying-inner--1">
                  <div className="ch3-flying-crop ch3-flying-crop--1">
                    <img src={assetUrl('assets/images/ch3-flying-letters.png')} alt="" />
                  </div>
                </div>
              </div>
            </div>

            <div className="ch3-flying-letter ch3-flying-letter--2" aria-hidden="true">
              <div className="ch3-flying-swing ch3-flying-swing--delayed">
                <div className="ch3-flying-inner ch3-flying-inner--2">
                  <div className="ch3-flying-crop ch3-flying-crop--2">
                    <img src={assetUrl('assets/images/ch3-flying-letters.png')} alt="" />
                  </div>
                </div>
              </div>
            </div>

            <div className="ch3-flying-letter ch3-flying-letter--3" aria-hidden="true">
              <div className="ch3-flying-swing ch3-flying-swing--alt">
                <div className="ch3-flying-inner ch3-flying-inner--3">
                  <div className="ch3-flying-crop ch3-flying-crop--3">
                    <img src={assetUrl('assets/images/ch3-flying-letters.png')} alt="" />
                  </div>
                </div>
              </div>
            </div>

            <div className="ch3-flying-letter ch3-flying-letter--4" aria-hidden="true">
              <div className="ch3-flying-swing ch3-flying-swing--delayed">
                <div className="ch3-flying-inner ch3-flying-inner--4">
                  <div className="ch3-flying-crop ch3-flying-crop--4">
                    <img src={assetUrl('assets/images/ch3-flying-letters.png')} alt="" />
                  </div>
                </div>
              </div>
            </div>

            <div className="ch3-hero-title-wrap">
              <span className="ch3-hero-eyebrow">Chương 3</span>
              <h1 id="heading-ch3" className="ch3-hero-title">
                Những lá thư
                <br />
                dưới ánh đèn pin
              </h1>
            </div>

            <p
              className={`ch3-scroll-cue ${progress > 0.14 ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              Cuộn để mở những lá thư
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
