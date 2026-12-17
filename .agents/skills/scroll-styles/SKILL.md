---
name: scroll-styles
description: >-
  Use this skill when designing, building, or upgrading scroll-driven animations and scrollytelling transitions
  (Fade up, Parallax, Sticky, Horizontal scroll, Scale in, Text reveal, Stagger, Progress bar) in the
  "Những bức thư không dấu bưu điện" React 19 + TypeScript + pure CSS project, including scenes S01–S12,
  Chapter 4 cinema frames, and the Historical Archive section.
---

# Scroll Styles — 8 Kỹ thuật Hoạt họa Cuộn trang cho Scrollytelling

Skill này tổng hợp và chuẩn hóa **8 kỹ thuật hoạt họa cuộn trang** từ video *Scroll Styles — 8 ways to animate a page on scroll* (`@ale.uiux`, TikTok `7707337146398543126`), được điều chỉnh trực tiếp cho kiến trúc **Cinema Deck / Scrollytelling** của dự án *Những bức thư không dấu bưu điện* (React 19, TypeScript, CSS thuần — không Tailwind, không thư viện ngoài nặng).

## 1. Bảng tham chiếu 8 Scroll Styles

| STT | Tên kỹ thuật | Mô tả gốc trong video | Ứng dụng tốt nhất trong dự án |
| :---: | :--- | :--- | :--- |
| **01** | **Fade up** | *"Content rises in as it enters"* — Nội dung trồi nhẹ lên từ dưới kèm mờ dần sang rõ | Tiêu đề, đoạn văn tự sự, ảnh tư liệu trong `SceneOpening`, `SceneMemorial`, `S07` |
| **02** | **Parallax** | *"Layers at different speeds"* — Các lớp nền/trung cảnh/tiền cảnh trượt ở tốc độ khác nhau | Bối cảnh Truông Bồn đa lớp (`S02`: rừng thông → khói bụi/pháo sáng → TNXP), chiều sâu pointer nhẹ ở cảnh cố định |
| **03** | **Sticky** | *"A section pins, content swaps"* — Khung hình ghim cố định, nội dung bên trong đổi nhịp | Bữa cơm đối thoại (`1..3`), đẩy xe tải (`S03`), chuyển đổi ngày/đêm tại hốc đá (`S04–S05`) |
| **04** | **Horizontal scroll** | *"Scroll down, move sideways"* — Cuộn dọc điều khiển dải nội dung trượt ngang | Chuỗi thư gửi qua hốc đá tháng 8–10 (`S05`), dòng thời gian / thư viện Tư liệu Lịch sử |
| **05** | **Scale in** | *"Images grow to full width"* — Ảnh/khung hình mở rộng mượt ra toàn chiều ngang | Ảnh tư liệu TNXP (`SceneOpening`), mở cuốn sổ (`S01`), ảnh 13 liệt sĩ (`SceneMemorial`), con đường thời bình (`S12`) |
| **06** | **Text reveal** | *"Words light up one by one"* — Từng từ sáng dần lên theo tiến độ cuộn | Lời dẫn `S01`/`S12`, trích đoạn thư `S06`, tự sự căn hầm (`SceneBunkerText`), dòng chữ dừng ở dấu `...` (`S10`) |
| **07** | **Stagger** | *"Cards land one after another"* — Các thẻ/phần tử hạ cánh nối tiếp nhau theo độ trễ | Các mẩu thư rơi ra từ cuốn sổ (`S01`), danh sách nguồn tham khảo & chân dung (`SceneMemorial`), thẻ Tư liệu Lịch sử |
| **08** | **Progress bar** | *"Shows how far you have read"* — Thanh tiến độ thể hiện độ dài đã đọc/trải nghiệm | Nâng cấp `.cinema-progress-fill` trong `CinemaNavRail.tsx` kết hợp tiến độ cuộn nội bộ + 5 mốc Freytag |

---

## 2. Ràng buộc Kiến trúc & Quy chuẩn Dự án (Bắt buộc)

Trước khi áp dụng bất kỳ kỹ thuật nào ở trên vào `src/`, phải tuân thủ 6 nguyên tắc sau:

1. **Pure CSS + React 19 + TypeScript (Zero Dependencies):**
   - Dự án dùng CSS thuần với biến tại `src/styles/tokens.css`, keyframes tại `src/styles/motion.css`, layout tại `src/styles/scenes.css`. Không cài thêm Tailwind hoặc thư viện animation ngoài trừ khi có yêu cầu rõ ràng.
2. **Custom Scroll Container (`.cinema-scroll-layer`), KHÔNG dùng `window.scrollY`:**
   - Trong `src/styles/tokens.css`, `html, body` đặt `overflow: hidden` và `.cinema-viewport` cố định `100vw × 100svh`.
   - Mọi khung cuộn (`SceneOpening`, `SceneMemorial`, hoặc các chương cuộn mới) đều cuộn bên trong phần tử `.cinema-scroll-layer` (`overflow-y: auto`).
   - Do đó: luôn truyền `root: scrollContainerRef.current` cho `IntersectionObserver`, gắn `addEventListener('scroll', ..., { passive: true })` trên container (throttle bằng `requestAnimationFrame`), và trong CSS dùng `scroll(nearest y)` / `view(y)` thay vì giả định `window`.
3. **Cạm bẫy `position: sticky` với `overflow: hidden`:**
   - `position: sticky` (dùng cho **03 Sticky** và **04 Horizontal scroll**) sẽ bị vô hiệu hóa âm thầm nếu bất kỳ phần tử cha nào có `overflow: hidden` hoặc `overflow-x: hidden`.
   - Khi dùng sticky/horizontal track bên trong `.cinema-scroll-layer`, đổi `overflow-x: hidden` thành `overflow-x: clip` và đảm bảo không có wrapper trung gian nào đặt `overflow: hidden`.
4. **Cơ chế lai cho Cinema Deck (`100svh` cố định vs Khung cuộn):**
   - Các cảnh cố định (`1..12` trong Chương 4) chuyển cảnh tại chỗ qua `useCinemaNavigation.ts` (không cuộn dọc tự do). Với các cảnh này, **02 Parallax** có thể dùng độ sâu theo con trỏ/chạm (`--px`, `--py` giới hạn ±8–14px) hoặc độ lệch tốc độ cross-dissolve, còn **03 Sticky** đã tương ứng với mô hình đổi beat tại chỗ như `SceneMealDialogue`.
   - Các phân cảnh dài mới (`S02` toàn cảnh Truông Bồn, Khu vực Tư liệu Lịch sử) nên dựng dưới dạng `.cinema-scroll-layer` để khai thác trọn vẹn scroll-driven parallax, sticky, và horizontal scroll.
5. **Hiệu năng GPU & `prefers-reduced-motion`:**
   - Chỉ animate các thuộc tính composited (`transform`, `opacity`, `clip-path`). Không animate `width`, `height`, `top`, `left`, `margin`.
   - Mọi hiệu ứng chuyển động phải bọc trong `@media (prefers-reduced-motion: no-preference)` hoặc có nhánh reset tại `@media (prefers-reduced-motion: reduce)` để nội dung **không bao giờ bị kẹt ở `opacity: 0`**.
6. **Tiết chế cảm xúc & Ranh giới tư liệu:**
   - Dùng đúng hệ easing (`--ease-out-smooth`, `--ease-in-out-smooth`, `--ease-cinema`), font (`Gelasio`, `Crimson Text`) và bảng màu giấy cũ/hầm tối trong `src/styles/tokens.css`. Tránh hiệu ứng nảy quá đà kiểu SaaS.
   - Tuyệt đối không phá vỡ: **3 giây im lặng tuyệt đối** ở `SceneOct31Black`, cơ chế `<dialog>` top-layer light-dismiss ở `SceneBunkerLetter`, và ranh giới minh bạch giữa nhân vật hư cấu (An, Minh) với tư liệu lịch sử thật (13 liệt sĩ, Bà Trần Thị Thông).

---

## 3. Tài liệu Tham chiếu Chi tiết

Đọc hai tài liệu đi kèm khi bắt tay vào cài đặt từng cảnh:

- **[recipes.md](./references/recipes.md)**: Code mẫu React 19 + TypeScript + CSS thuần đầy đủ cho cả 8 kỹ thuật (kết hợp CSS Scroll-Driven Animations `@supports (animation-timeline: view())` và fallback `requestAnimationFrame` / `IntersectionObserver` cho mọi trình duyệt).
- **[project-mapping.md](./references/project-mapping.md)**: Bản đồ áp dụng chi tiết cho từng cảnh hiện tại của Chương 4 (`0..13`) và các phân cảnh còn lại trong `context.md` (`S01–S07`, `S12`, Khu vực Tư liệu Lịch sử).

---

## 4. Checklist Kiểm thử sau khi Áp dụng

- [ ] `npm run typecheck` và `npm run build` đều đạt (exit code 0).
- [ ] Cuộn chuột, vuốt chạm mobile (`100svh`), và phím `↑`/`↓`/`Space` vẫn chuyển cảnh mượt, không bị trôi cảnh kép (inertia bleed-through) ở `.cinema-scroll-layer`.
- [ ] Bật `prefers-reduced-motion: reduce` trong DevTools: toàn bộ chữ, ảnh, thẻ đều hiển thị rõ (`opacity: 1`), không kẹt ẩn.
- [ ] Kiểm tra trên Chrome/Edge (CSS scroll-driven) và Safari/Firefox (fallback JS/IO) đều hoạt động ổn định.
