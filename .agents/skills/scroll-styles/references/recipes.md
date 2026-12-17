# Scroll Styles — Công thức CSS thuần & React 19 TypeScript

Tài liệu này cung cấp các mẫu cài đặt sẵn sàng cho dự án *Những bức thư không dấu bưu điện* (React 19 + TypeScript + CSS thuần, dùng hệ biến trong `src/styles/tokens.css`).

> **Lưu ý quan trọng:** Mọi container cuộn trong dự án là `.cinema-scroll-layer` (`overflow-y: auto`), không phải `window`. Mọi `IntersectionObserver` và `scroll` listener đều phải trỏ tới `scrollContainerRef.current`.

---

## 0. Primitive dùng chung: `useElementScrollProgress`

Hook đo tiến độ cuộn `[0..1]` của một section nằm trong `.cinema-scroll-layer`, tự động throttle bằng `requestAnimationFrame` và trả về `1` ngay lập tức khi bật `prefers-reduced-motion: reduce`.

```ts
import { useEffect, useState } from 'react';

export function useElementScrollProgress(
  targetRef: React.RefObject<HTMLElement | null>,
  scrollRootRef: React.RefObject<HTMLElement | null>,
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    const root = scrollRootRef.current;
    const target = targetRef.current;
    if (!root || !target) return;

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const rootRect = root.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const totalTravel = targetRect.height - rootRect.height;

      if (totalTravel <= 1) {
        // Section ngắn hơn viewport: tính từ lúc mép trên đi vào đáy viewport đến lúc chạm đỉnh
        const entered = rootRect.bottom - targetRect.top;
        const span = rootRect.height + targetRect.height;
        const raw = span > 0 ? entered / span : 1;
        setProgress(Math.min(1, Math.max(0, raw)));
        return;
      }

      const scrolledPastTop = rootRect.top - targetRect.top;
      const raw = scrolledPastTop / totalTravel;
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef, scrollRootRef]);

  return progress;
}
```

---

## 01. Fade up — *"Content rises in as it enters"*

Dùng cho tiêu đề, đoạn văn tự sự, ảnh tư liệu khi đi vào vùng nhìn. Kết hợp `IntersectionObserver` (tương thích mọi trình duyệt) và progressive enhancement với CSS `view()`.

```css
.scroll-fade-up {
  opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition:
    opacity 0.7s var(--ease-out-smooth),
    transform 0.7s var(--ease-out-smooth);
}

.scroll-fade-up[data-revealed='true'] {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-fade-up {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

```ts
// Observer gắn với scrollRootRef (ví dụ openingScrollRef / memorialScrollRef)
export function useRevealObserver(
  containerRef: React.RefObject<HTMLElement | null>,
  scrollRootRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const container = containerRef.current;
    const root = scrollRootRef.current;
    if (!container || !root) return;

    const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { root, threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef, scrollRootRef]);
}
```

---

## 02. Parallax — *"Layers at different speeds"*

### Biến thể A: Multi-layer Scroll Parallax (cho cảnh cuộn như `S02`)
Các lớp nền (rừng thông xa, khói/pháo sáng, tiểu đội TNXP tiền cảnh) trượt theo tốc độ khác nhau dựa trên `--p` (`0..1`) từ `useElementScrollProgress`.

```css
.parallax-stage {
  position: relative;
  overflow: clip; /* Không dùng overflow: hidden nếu bên trong có sticky */
}

.parallax-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Scale nhẹ 1.08 để không bị hở mép khi dịch chuyển */
  transform: translate3d(
    0,
    calc((var(--p, 0.5) - 0.5) * var(--parallax-range, -60px)),
    0
  ) scale(1.08);
  will-change: transform;
}

.parallax-layer--far   { --parallax-range: -28px; }
.parallax-layer--mid   { --parallax-range: -64px; }
.parallax-layer--near  { --parallax-range: -110px; }

@media (prefers-reduced-motion: reduce) {
  .parallax-layer {
    transform: none;
    will-change: auto;
  }
}
```

### Biến thể B: Subtle Pointer Parallax (cho cảnh cố định `100svh` như `SceneMealDialogue`, `SceneRockPostbox`)
Giới hạn biên độ nhỏ (±8px – ±14px) để tạo chiều sâu không gian mà không gây chóng mặt.

```css
.pointer-depth-layer {
  transform: translate3d(
    calc(var(--px, 0) * var(--depth-x, 8px)),
    calc(var(--py, 0) * var(--depth-y, 6px)),
    0
  );
  transition: transform 0.28s var(--ease-out-smooth);
}
```
*(Truyền `--px`, `--py` trong khoảng `[-1..1]` từ `onPointerMove`, đặt về `0` khi `onPointerLeave` hoặc trên thiết bị coarse pointer).*

---

## 03. Sticky — *"A section pins, content swaps"*

Dùng cho các cảnh có nhiều nhịp nối tiếp trên cùng một bối cảnh (ví dụ `S03` đẩy xe tải sa hố bom, `S04–S05` hốc đá chuyển ngày/đêm).

> **Lưu ý:** Phần tử `.cinema-scroll-layer` phải dùng `overflow-x: clip` (thay vì `overflow-x: hidden`) để `position: sticky` hoạt động.

```css
.sticky-story-track {
  position: relative;
  height: calc(var(--beats, 3) * 100svh);
}

.sticky-story-stage {
  position: sticky;
  top: 0;
  height: 100svh;
  width: 100%;
  overflow: clip;
  display: grid;
  place-items: center;
}

.sticky-beat-panel {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: translate3d(0, 12px, 0);
  transition:
    opacity 0.55s var(--ease-cinema),
    transform 0.55s var(--ease-out-smooth);
  pointer-events: none;
}

.sticky-beat-panel.is-current {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  pointer-events: auto;
}
```

```tsx
const activeBeat = Math.min(beats.length - 1, Math.floor(progress * beats.length));
```

---

## 04. Horizontal scroll — *"Scroll down, move sideways"*

Dùng cho chuỗi thư gửi qua hốc đá tháng 8–10 (`S05`) hoặc dòng thời gian Khu vực Tư liệu Lịch sử. Trên màn hình nhỏ (`max-width: 768px`) hoặc khi bật `prefers-reduced-motion: reduce`, chuyển sang cuộn ngang chạm tay tự nhiên (`overflow-x: auto; scroll-snap-type: x mandatory`).

```css
.horizontal-scroll-outer {
  position: relative;
  height: calc(100svh + var(--track-distance, 180vw));
}

.horizontal-scroll-sticky {
  position: sticky;
  top: 0;
  height: 100svh;
  width: 100%;
  overflow: clip;
  display: flex;
  align-items: center;
}

.horizontal-scroll-track {
  display: flex;
  gap: clamp(1.5rem, 3vw, 3rem);
  padding-inline: clamp(1.5rem, 8vw, 8rem);
  transform: translate3d(calc(var(--p, 0) * -1 * var(--track-distance, 180vw)), 0, 0);
  will-change: transform;
}

@media (max-width: 768px), (prefers-reduced-motion: reduce) {
  .horizontal-scroll-outer {
    height: auto;
  }
  .horizontal-scroll-sticky {
    position: static;
    height: auto;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-block: 2rem;
  }
  .horizontal-scroll-track {
    transform: none;
    will-change: auto;
  }
  .horizontal-scroll-card {
    scroll-snap-align: center;
    flex: 0 0 82vw;
  }
}
```

---

## 05. Scale in — *"Images grow to full width"*

Ảnh tư liệu hoặc khung tranh mở rộng mượt từ khung thu gọn (`clip-path` + `scale`) ra toàn chiều ngang khi đi vào tâm điểm đọc. Có CSS Scroll-Driven Animations cho trình duyệt hỗ trợ và fallback `data-revealed` cho Safari/Firefox cũ.

```css
.scroll-scale-in {
  clip-path: inset(0 8% 0 8% round 10px);
  transform: scale(0.94);
  transition:
    clip-path 0.85s var(--ease-out-smooth),
    transform 0.85s var(--ease-out-smooth);
}

.scroll-scale-in[data-revealed='true'] {
  clip-path: inset(0 0% 0 0% round 0px);
  transform: scale(1);
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .scroll-scale-in--scrub {
      animation: scale-in-full linear both;
      animation-timeline: view(y);
      animation-range: entry 10% cover 45%;
    }
  }
}

@keyframes scale-in-full {
  from {
    clip-path: inset(0 10% 0 10% round 10px);
    transform: scale(0.93);
  }
  to {
    clip-path: inset(0 0% 0 0% round 0px);
    transform: scale(1);
  }
}
```

---

## 06. Text reveal — *"Words light up one by one"*

Tách chuỗi tiếng Việt theo khoảng trắng (`split(/(\s+)/)`) để giữ nguyên dấu thanh và dấu câu. Đặt `aria-label={text}` ở thẻ cha và `aria-hidden="true"` ở từng từ để trình đọc màn hình đọc liền mạch.

```tsx
interface ScrollTextRevealProps {
  text: string;
  /** Tiến độ [0..1] từ cuộn trang hoặc timer */
  progress: number;
  className?: string;
}

export function ScrollTextReveal({ text, progress, className }: ScrollTextRevealProps) {
  const tokens = text.split(/(\s+)/);
  const words = tokens.filter((t) => t.trim().length > 0);
  const totalWords = Math.max(1, words.length);
  let wordCursor = -1;

  return (
    <p className={className} aria-label={text}>
      {tokens.map((token, idx) => {
        if (!token.trim()) {
          return <span key={idx}>{token}</span>;
        }
        wordCursor += 1;
        const start = wordCursor / totalWords;
        const end = (wordCursor + 1.35) / totalWords;
        const local = Math.min(1, Math.max(0, (progress - start) / Math.max(0.001, end - start)));
        const opacity = 0.22 + 0.78 * local;

        return (
          <span
            key={idx}
            aria-hidden="true"
            style={{ opacity, transition: 'opacity 120ms linear' }}
          >
            {token}
          </span>
        );
      })}
    </p>
  );
}
```

---

## 07. Stagger — *"Cards land one after another"*

Các thẻ tư liệu, mẩu giấy thư, hoặc bộ chân dung xuất hiện nối tiếp nhau. Giới hạn trần delay `600ms` để người đọc không phải chờ quá lâu khi danh sách có nhiều phần tử (ví dụ 13 liệt sĩ).

```css
.stagger-item {
  opacity: 0;
  transform: translate3d(0, 18px, 0);
  transition:
    opacity 0.55s var(--ease-out-smooth),
    transform 0.55s var(--ease-out-smooth);
  transition-delay: min(calc(var(--stagger-index, 0) * 85ms), 600ms);
}

.stagger-group[data-revealed='true'] .stagger-item {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  .stagger-item {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

---

## 08. Progress bar — *"Shows how far you have read"*

### Biến thể A: Nâng cấp `CinemaNavRail.tsx` (kết hợp cảnh + cuộn nội bộ)
Hiện tại `progress = activeIndex / (TOTAL_SCENES - 1)` nhảy theo từng cảnh. Khi ở cảnh cuộn dài (`0` hoặc `13`), có thể cộng thêm tỷ lệ cuộn nội bộ `subProgress` (`0..1`) để thanh trên cùng di chuyển mượt liên tục:

```ts
const effectiveIndex = activeIndex + subProgress; // subProgress = 0 ở các cảnh cố định
const progress = Math.min(1, Math.max(0, effectiveIndex / (TOTAL_SCENES - 1)));
```

### Biến thể B: Pure CSS Scroll-Driven Progress Bar (cho chương cuộn độc lập)

```css
@supports (animation-timeline: scroll()) {
  .reading-progress-fill {
    transform-origin: left center;
    animation: reading-progress linear both;
    animation-timeline: scroll(nearest y);
  }
}

@keyframes reading-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
```
