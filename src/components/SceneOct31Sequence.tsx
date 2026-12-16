import { useEffect, useRef, useState } from 'react';

interface SceneOct31DateProps {
  isActive: boolean;
  onComplete: () => void;
}

export function SceneOct31Date({ isActive, onComplete }: SceneOct31DateProps) {
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setTitleVisible(false);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showTimer = window.setTimeout(
      () => setTitleVisible(true),
      reducedMotion ? 250 : 1000,
    );
    const nextTimer = window.setTimeout(
      onComplete,
      reducedMotion ? 1500 : 5000,
    );

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(nextTimer);
    };
  }, [isActive, onComplete]);

  return (
    <section className="oct31-date-stage parchment-light" aria-labelledby="heading-oct-31">
      <h2
        id="heading-oct-31"
        className={`oct31-date-title ${titleVisible ? 'is-visible' : ''}`}
      >
        Ngày 31/10/1968
      </h2>
    </section>
  );
}

interface SceneOct31BombingProps {
  isActive: boolean;
  onComplete: () => void;
}

export function SceneOct31Bombing({ isActive, onComplete }: SceneOct31BombingProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasRealVideo, setHasRealVideo] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('./assets/video/video-nem-bom.mp4', { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const type = res.headers.get('content-type') ?? '';
        setHasRealVideo(res.ok && type.startsWith('video/'));
      })
      .catch(() => {
        if (!cancelled) setHasRealVideo(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!hasRealVideo || !vid) return;

    let removeUnlockListeners: (() => void) | undefined;

    if (isActive) {
      vid.currentTime = 0;
      vid.muted = false;
      vid.volume = 1;
      void vid.play().catch(() => {
        vid.muted = true;
        void vid.play().catch(() => {});

        const unlockSound = () => {
          vid.muted = false;
          vid.volume = 1;
          removeUnlockListeners?.();
          removeUnlockListeners = undefined;
        };

        window.addEventListener('pointerdown', unlockSound, { once: true });
        window.addEventListener('keydown', unlockSound, { once: true });
        removeUnlockListeners = () => {
          window.removeEventListener('pointerdown', unlockSound);
          window.removeEventListener('keydown', unlockSound);
        };
      });
    } else {
      vid.pause();
    }

    return () => {
      removeUnlockListeners?.();
    };
  }, [isActive, hasRealVideo]);

  useEffect(() => {
    if (!isActive || hasRealVideo) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onComplete, reducedMotion ? 1800 : 6500);
    return () => window.clearTimeout(timer);
  }, [isActive, hasRealVideo, onComplete]);

  return (
    <section
      className="oct31-bombing-stage"
      aria-label="Cảnh trận bom B-52 rạng sáng 31 tháng 10 năm 1968"
    >
      {hasRealVideo ? (
        <video
          ref={videoRef}
          className="oct31-bombing-media"
          src="./assets/video/video-nem-bom.mp4"
          preload="auto"
          playsInline
          onEnded={onComplete}
          onError={() => setHasRealVideo(false)}
        />
      ) : (
        <>
          <img
            src="./assets/images/scene-4-3-bombing.png"
            alt="Bầu trời Truông Bồn rạng sáng 31 tháng 10 năm 1968 mịt mù khói bom B-52"
            className="oct31-bombing-media oct31-bombing-img"
          />
          <div className="oct31-smoke-overlay" aria-hidden="true" />
          <div className="oct31-fire-overlay" aria-hidden="true" />
        </>
      )}
    </section>
  );
}

interface SceneOct31SmokeProps {
  isActive: boolean;
  onComplete: () => void;
}

export function SceneOct31Smoke({ isActive, onComplete }: SceneOct31SmokeProps) {
  useEffect(() => {
    if (!isActive) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onComplete, reducedMotion ? 1600 : 4500);
    return () => window.clearTimeout(timer);
  }, [isActive, onComplete]);

  return (
    <section
      className={`cinema-illustrated-scene oct31-smoke-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-label="Khói bụi trận bom B-52 nuốt chửng hốc đá chứa bức thư"
    >
      <img
        src="./assets/images/scene-4-3-smoke-postbox.jpg"
        alt="Gốc cây mua già và hốc đá chứa bức thư rung chuyển trong khói bụi và ánh lửa bom B-52"
        className="cinema-artwork-bg oct31-smoke-tremor"
      />
      <div className="oct31-smoke-overlay" aria-hidden="true" />
      <div className="cinema-bottom-scrim" aria-hidden="true" />

      <div className="cinema-caption-overlay">
        <p className="cinema-caption-text">
          Mặt đất rung chuyển, khói bụi mịt mù nuốt chửng tất cả... Chiếc hốc đá và bức thư dần mờ
          đi trong màn bụi.
        </p>
      </div>
    </section>
  );
}

interface SceneOct31BlackProps {
  isActive: boolean;
  onComplete: () => void;
}

export function SceneOct31Black({ isActive, onComplete }: SceneOct31BlackProps) {
  useEffect(() => {
    if (!isActive) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 5s dissolve + full 3s absolute silence (8000ms total) before dissolving to S10
    const timer = window.setTimeout(onComplete, reducedMotion ? 1200 : 8000);
    return () => window.clearTimeout(timer);
  }, [isActive, onComplete]);

  return (
    <section
      className="oct31-black-screen"
      aria-label="Ba giây im lặng sau trận bom rạng sáng 31 tháng 10 năm 1968"
    />
  );
}
