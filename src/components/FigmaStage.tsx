import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { assetUrl } from '../utils/assetUrl';

export const img = (name: string) => assetUrl(`assets/images/${name}`);

/** Full-viewport parchment used by Chương 1 & Chương 5 (Figma "image 35/36" texture). */
export const PAPER_STYLE: CSSProperties = {
  backgroundColor: '#efe2b4',
  backgroundImage: `url(${img('ch15-paper-overlay.png')}), url(${img('ch15-paper-base.png')})`,
  backgroundSize: 'cover, cover',
  backgroundPosition: 'center, center',
};

function useViewport() {
  const [vp, setVp] = useState(() => ({
    w: typeof window === 'undefined' ? 1440 : (window.visualViewport?.width ?? window.innerWidth),
    h: typeof window === 'undefined' ? 1024 : (window.visualViewport?.height ?? window.innerHeight),
  }));
  useEffect(() => {
    const onResize = () =>
      setVp({
        w: window.visualViewport?.width ?? window.innerWidth,
        h: window.visualViewport?.height ?? window.innerHeight,
      });
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, []);
  return vp;
}

interface FigmaStageProps {
  /** Figma frame height (width is always 1440). */
  height?: number;
  /** Vertical bounds [safeTop, safeBottom] of essential content in Figma px. */
  safeTop?: number;
  safeBottom?: number;
  /** `fit`: contain the whole frame in the viewport. `width`: scale to viewport width (for scroll frames). */
  mode?: 'fit' | 'width';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Renders a 1440×H Figma frame using absolute Figma coordinates, scaled to the viewport. */
export function FigmaStage({
  height = 1024,
  safeTop = 0,
  safeBottom = height,
  mode = 'fit',
  className = '',
  style,
  children,
}: FigmaStageProps) {
  const { w, h } = useViewport();
  const safeH = Math.max(1, safeBottom - safeTop);
  const centerY = (safeTop + safeBottom) / 2;
  const scale = mode === 'width' ? w / 1440 : Math.min(w / 1440, h / safeH);
  const translateY = mode === 'width' ? '-50%' : `${-(centerY / height) * 100}%`;
  return (
    <div
      className={`fs-stage-box ${className}`}
      style={{ ...style, height: mode === 'width' ? height * scale : '100%' }}
    >
      <div
        className="fs-stage"
        style={{ width: 1440, height, transform: `translate(-50%, ${translateY}) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export interface CropSpec {
  /** Outer (rotated bounding) box in Figma px */
  x: number;
  y: number;
  W: number;
  H: number;
  /** Inner unrotated size (defaults to W×H) */
  w?: number;
  h?: number;
  rot?: number;
  /** Inner image size/offset in % (Figma crop). Omit for object-fit: cover. */
  crop?: [number, number, number, number]; // [width%, height%, left%, top%]
  flipX?: boolean;
  radius?: number;
  opacity?: number;
}

interface FsImageProps extends CropSpec {
  src: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

export function FsImage({
  x, y, W, H, w = W, h = H, rot = 0, crop, flipX, radius, opacity,
  src, alt = '', className = '', style, onClick,
}: FsImageProps) {
  const [retryCount, setRetryCount] = useState(0);
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setRetryCount(0);
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, [src]);

  const resolvedSrc =
    retryCount === 0
      ? src
      : `${src}${src.includes('?') ? '&' : '?'}retry=${retryCount}`;

  const handleImageError = () => {
    if (retryCount >= 2 || retryTimerRef.current !== null) return;
    retryTimerRef.current = window.setTimeout(() => {
      retryTimerRef.current = null;
      setRetryCount((prev) => prev + 1);
    }, 400 * (retryCount + 1));
  };

  const transforms = [rot ? `rotate(${rot}deg)` : '', flipX ? 'scaleX(-1)' : ''].join(' ').trim();
  return (
    <div
      className={`fs-abs ${className}`}
      style={{
        left: x + (W - w) / 2,
        top: y + (H - h) / 2,
        width: w,
        height: h,
        transform: transforms || undefined,
        borderRadius: radius,
        opacity,
        overflow: crop || radius ? 'hidden' : undefined,
        ...style,
      }}
      onClick={onClick}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        draggable={false}
        decoding="async"
        onError={handleImageError}
        className="fs-img"
        style={
          crop
            ? {
                position: 'absolute',
                width: `${crop[0]}%`,
                height: `${crop[1]}%`,
                left: `${crop[2]}%`,
                top: `${crop[3]}%`,
                maxWidth: 'none',
              }
            : { width: '100%', height: '100%', objectFit: 'cover' }
        }
      />
    </div>
  );
}

interface FsTextProps {
  x: number;
  /** Vertical centre (Figma `-translate-y-1/2`) unless `top` is given */
  cy?: number;
  top?: number;
  width: number;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function FsText({ x, cy, top, width, delay = 0, className = '', style, children }: FsTextProps) {
  return (
    <div
      className={`fs-abs fs-text fs-reveal ${cy !== undefined ? 'is-vcenter' : ''} ${className}`}
      style={{ left: x, top: cy ?? top, width, '--d': `${delay}s`, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
