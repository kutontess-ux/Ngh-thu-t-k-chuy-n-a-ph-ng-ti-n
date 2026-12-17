# Những bức thư không dấu bưu điện — Hướng dẫn tùy chỉnh & tự thay tài nguyên

Website storytelling đa phương tiện (**Chương 1 → Chương 5** — Truông Bồn 1968), xây dựng bằng **Vite + React 19 + TypeScript + CSS thuần**.

---

## 1. Chạy thử trên máy & Đẩy lên GitHub Pages

1. Cài thư viện (chỉ cần chạy lần đầu trên máy mới):
   ```bash
   npm install
   ```
2. Chạy bản xem trước trực tiếp:
   ```bash
   npm run dev
   ```
   Mở trình duyệt tại địa chỉ hiển thị trên terminal (thường là `http://localhost:5173/Ngh-thu-t-k-chuy-n-a-ph-ng-ti-n/`).
3. Kiểm tra lỗi trước khi đẩy lên GitHub:
   ```bash
   npm run typecheck
   npm run build
   ```
4. Đẩy thay đổi lên GitHub Pages:
   ```bash
   git add .
   git commit -m "Cap nhat hinh anh / am thanh"
   git push origin main
   ```
> **Mẹo chống dính cache trình duyệt:** Sau khi thay ảnh/nhạc mới cùng tên file, hãy bấm **`Ctrl + Shift + R`** (`Cmd + Shift + R` trên Mac) khi xem trên máy, hoặc tăng tham số phiên bản `?v=...` (hướng dẫn cụ thể bên dưới) trước khi push lên GitHub.

---

## 2. Tự thêm & thay Nhạc nền (BGM)

Website đã dựng sẵn bộ phát nhạc nền tự động trong [`src/hooks/useBackgroundMusic.ts`](src/hooks/useBackgroundMusic.ts) và file cấu hình duy nhất [`src/data/bgmConfig.ts`](src/data/bgmConfig.ts):
- **Chạy liên tục & lặp mượt (*loop*)** kể cả khi người xem dừng lại đọc chữ (không bị ngắt khi ngừng cuộn).
- **Tự hạ âm lượng (*auto-ducking*)** xuống `11%` khi có giọng đọc, và tăng lại `28%` khi giọng đọc dứt.
- **Tự tắt ở các cảnh cao trào:** cảnh Trận bom B-52 (`40`), Khói bụi (`41`), Màn hình đen im lặng (`42`), đồng bộ nút **Giọng đọc / Âm thanh** ở góc dưới trái và tự tạm dừng nếu người xem chuyển sang tab trình duyệt khác.

### Cách bật / thay nhạc trong 3 bước:
1. Chép file nhạc nền của bạn (khuyến nghị `.mp3` hoặc `.m4a`, dung lượng gọn) vào thư mục `public/assets/audio/` với tên:
   - `public/assets/audio/bgm-main.mp3` *(nhạc chính xuyên suốt Chương 3 & Chương 4)*.
   - *(Tùy chọn)* `public/assets/audio/bgm-memorial.mp3` *(nhạc riêng từ cảnh `S10` Minh quay lại đến hết Tưởng niệm)*.
2. Mở [`src/data/bgmConfig.ts`](src/data/bgmConfig.ts):
   - Đổi `enabled: false` thành **`enabled: true`**.
   - Nếu dùng thêm nhạc phần Tưởng niệm, đổi `memorialTrack: null` thành `memorialTrack: 'assets/audio/bgm-memorial.mp3'`.
   - Có thể chỉnh `normalVolume` (`0.28`), `duckedVolume` (`0.11`), hoặc `fadeMs` (`650`) theo ý muốn.
3. Mỗi lần bạn **ghi đè bài nhạc mới cùng tên**, tăng **`version: 1`** lên `2`, `3`... trong `src/data/bgmConfig.ts` để trình duyệt và GitHub Pages tải bản mới ngay lập tức.

---

## 3. Thay tranh minh họa, ảnh nền & ảnh tư liệu

Toàn bộ ảnh nằm trong **`public/assets/images/`**. Bạn có thể thay nhanh bằng cách **giữ đúng tên file và đuôi file** (`.jpg` hoặc `.png`), sau đó kiểm tra lại bằng `Ctrl + Shift + R`.

### A0. Tranh minh họa & Tư liệu Chương 2 (13 phân cảnh cuộn parallax `2.0` → `2.11`)
Toàn bộ ảnh Chương 2 được lưu với tiền tố `ch2-*` trong `public/assets/images/` để bạn thay dần bất kỳ lúc nào:
- **Nền giấy & Loang màu nước chung:** `ch2-map-paper-bg.png`, `ch2-bg-wash-warm.png`, `ch2-bg-wash-soft.png`, `ch2-paper-strip.png`, `ch2-deco-star.png`, `ch2-deco-notebook-corner.png`.
- **Mở đầu & Khe Giao (`2.0`–`2.0.1`):** `ch2-khe-giao-bg.png`, `ch2-smoke-deco.png`.
- **Bản đồ tương tác Đường 15A (`2.1`–`2.1.4`):** `ch2-map-base.png`, `ch2-map-route.png`, `ch2-map-photo-km0.png`, `ch2-map-photo-ql15a.png`, `ch2-map-photo-truongbon.png`, `ch2-map-photo-gateway.png`.
- **Nhân vật & Tư liệu TNXP (`2.3`–`2.4`, `2.7`):** `ch2-char-an.png`, `ch2-char-minh.png`, `ch2-doc-a04-stakes.png`, `ch2-doc-uniform.png`, `ch2-doc-a02-meeting.png`, `ch2-doc-a03-bomb-crater.png`, `ch2-doc-a12-dongloc-truck.png`, `ch2-doc-a09-convoy.png`.
- **Truyện tranh Xe sa lầy (`2.5`–`2.5.4`):** `ch2-comic-2-5-0.png`, `ch2-comic-2-5-1.png`, `ch2-comic-2-5-2-bg.png`, `ch2-comic-2-5-2-char.png`, `ch2-comic-2-5-3-minh.png`, `ch2-comic-2-5-4-an.png`.
- **Trao lược nhôm & Hốc đá (`2.8`–`2.11`):** `ch2-comb-hand-left.png`, `ch2-comb-hand-right.png`, `ch2-rock-crevice.png`.
- **Dây ảnh tư liệu (`2.2` & `2.9`):** `ch2-doc-a08-dongloc-road.png`, `ch2-doc-15a-aerial.png`, `ch2-doc-comb-vothitan.png`, `ch2-doc-portrait-vothitan.png`, `ch2-doc-songbook-huong.png`, `ch2-doc-bicycle-truongbon.png` (khung `ch2-polaroid-frame.png`, kẹp `ch2-pin-a.png`/`ch2-pin-b.png`, dây `ch2-clothesline-rope.png`).

### A. Tranh minh họa Chương 3 (đang dùng bản vẽ màu nước)
| Cảnh | Nội dung | Đường dẫn file | File code tham chiếu |
| :--- | :--- | :--- | :--- |
| `0` | Nền rừng tối + đèn pin mở đầu Chương 3 | `public/assets/images/ch3-hero-bg.png` | `src/components/SceneCh3Hero.tsx` |
| `0` | Sprite 4 mảnh thư bay parallax | `public/assets/images/ch3-flying-letters.png` | `src/components/SceneCh3Hero.tsx` |
| `3.2.2` | Sinh hoạt trong lán nghỉ ban đêm | `public/assets/images/ch3-3-2-2-barracks.jpg` | `src/components/SceneCh3DailyLife.tsx` |
| `3.4.1` | An viết thư dưới hầm trú ẩn | `public/assets/images/ch3-3-4-1-bunker-writing.jpg` | `src/components/SceneCh3Letters.tsx` |
| `3.4.2` | Đôi tay viết thư trên bàn gỗ | `public/assets/images/ch3-scene-3-4-2-bg.png` | `src/components/SceneCh3Letters.tsx` |
| `3.5.1` | Lá thư đặt cạnh cành hoa mua tím | `public/assets/images/ch3-3-5-1-letter-hoamua.jpg` | `src/components/SceneCh3Longing.tsx` |
| `3.6.2` | Hốc đá trống dưới mưa chiều | `public/assets/images/ch3-3-6-2-empty-postbox.jpg` | `src/components/SceneCh3Longing.tsx` |

### B. Tranh minh họa Chương 4
> **Lưu ý cache-busting:** 4 tranh màu nước mới của Chương 4 (`scene-4-2-postbox.jpg`, `scene-4-3-smoke-postbox.jpg`, `scene-4-4-minh-returns.jpg`, `scene-4-5-comb-soil.jpg`) đang gắn đuôi `?v=watercolor2` trong code. Nếu bạn thay file mới mà trên GitHub Pages chưa đổi, hãy tìm `?v=watercolor2` trong `src/components/` và đổi thành `?v=watercolor3`.

| Cảnh | Nội dung | Đường dẫn file | File code tham chiếu |
| :--- | :--- | :--- | :--- |
| `4.2.1` | Căn hầm tối + cuốn sổ viết thư | `public/assets/images/scene-4-2-bunker.png` | `src/components/SceneBunkerLetter.tsx` |
| `4.2.2` | An bỏ thư vào hốc đá ven đường | `public/assets/images/scene-4-2-postbox.jpg` | `src/components/SceneRockPostbox.tsx` |
| `4.3.3` | Ảnh tĩnh dự phòng trận bom | `public/assets/images/scene-4-3-bombing.png` | `src/components/SceneOct31Sequence.tsx` |
| `S08.5` | Khói bụi nuốt chửng hốc đá | `public/assets/images/scene-4-3-smoke-postbox.jpg` | `src/components/SceneOct31Sequence.tsx` |
| `S10` | Minh quay lại nhặt thư bên cây mua | `public/assets/images/scene-4-4-minh-returns.jpg` | `src/components/SceneAftermath.tsx` |
| `S11` | Chiếc lược bạc lộ ra dưới đất đỏ | `public/assets/images/scene-4-5-comb-soil.jpg` | `src/components/SceneAftermath.tsx` |

### C. Nền giấy chung & Ảnh tư liệu lịch sử
- **Nền giấy vàng kem dùng chung cho cả Chương 3 và Chương 4 (`.parchment-ch3`):**
  - File ảnh: `public/assets/images/ch3-parchment-bg.jpg`
  - Nếu thay ảnh nền khác: ghi đè file này và tăng `?v=1` lên `?v=2` trong [`src/main.tsx`](src/main.tsx).
- **Giấy nền popup Đọc thư Chương 3:** `public/assets/images/ch3-letter-paper-bg.png` (`src/components/SceneCh3Letters.tsx`).
- **Ảnh tư liệu lịch sử thật:**
  - **Tư liệu TNXP (`3.1.2`) & Carousel hiện vật (`3.2.2`):** `ch3-doc-hoc-van-hoa.png`, `ch3-doc-gat-lua.png`, `ch3-doc-coc-tieu.png`, `ch3-doc-mo-duong-551.png`, `ch3-3-2-2-songbook.png`, `ch3-3-2-2-uniform.png`, `ch3-3-2-2-bicycle.png`, `ch3-3-2-2-items.png`.
  - Lá thư liệt sĩ Võ Thị Tần (`3.3`): `ch3-letter-vo-thi-tan.png`.
  - Tư liệu TNXP mở đầu Chương 4 (`4.0`): `scene-4-0-tnxp.png`.
  - Tưởng niệm (`4.4`): `memorial-13-martyrs.png`, `memorial-tran-thi-thong.png`.

### D. Lưu ý riêng về 6 ảnh có vùng crop cố định từ Figma
Các file dưới đây đang được CSS cắt vị trí/tỷ lệ theo khung Figma gốc trong [`src/styles/scenes.css`](src/styles/scenes.css):
- `char-an.png`, `char-ban-cua-an.png`, `prop-bep-an.png`, `bubble-left.png`, `bubble-right.png`, `letter-handwritten.png`.
Nếu bạn thay mới 6 ảnh này bằng ảnh **không có lề trống thừa**, cần chỉnh lại `width`, `height`, `left`, `top` của class tương ứng trong `src/styles/scenes.css` (hoặc đặt `width: 100%; height: 100%; object-fit: contain; left: 0; top: 0;`).

---

## 4. Thay Video trận bom (`4.3.3`)

- File video: **`public/assets/video/video-nem-bom.mp4`** (nên dùng `.mp4` chuẩn H.264/AAC, dung lượng nhẹ dưới `15–20 MB` để tải nhanh trên GitHub Pages).
- Code hiển thị tại [`src/components/SceneOct31Sequence.tsx`](src/components/SceneOct31Sequence.tsx). Nếu video chưa kịp tải hoặc bị lỗi, web sẽ tự hiển thị `public/assets/images/scene-4-3-bombing.png` và tự chuyển cảnh sau `3.5s`.

---

## 5. Thay Giọng đọc & Chỉnh lời thoại / chữ chạy từng ký tự

Toàn bộ lời thoại, mốc thời gian giọng đọc và nội dung chữ hiển thị nằm tập trung trong **`src/data/voiceoverCues.ts`**; file âm thanh nằm trong **`public/assets/audio/*.m4a`** (kèm hiệu ứng sột soạt mở thư `public/assets/audio/sfx-letter-open.mp3`).

1. **Thay file giọng đọc:**
   - Giữ đúng tên file `.m4a` trong `public/assets/audio/` (ví dụ `ch3-3-1-1.m4a`, `ch4-4-0.m4a`...).
   - Nếu đoạn ghi âm mới có độ dài khác bản cũ, mở [`src/data/voiceoverCues.ts`](src/data/voiceoverCues.ts) để cập nhật lại `clipStart`, `clipEnd`, `fallbackDuration` và `startSec` / `endSec` của từng câu cho khớp nhịp đọc.
2. **Sửa chính tả hoặc lời văn:**
   - Sửa trực tiếp chuỗi `text: '...'` trong `src/data/voiceoverCues.ts`.
   - **Mẹo chống rớt 1 chữ lẻ ở cuối dòng:** Đặt `\u00A0` (khoảng trắng không ngắt dòng) giữa hai từ cuối, ví dụ `'em\u00A0vẫn\u00A0đợi.”'`.

---

## 6. Chỉnh thời gian trễ, chuyển cảnh, màu sắc & thanh điều hướng

| Cần chỉnh gì? | Mở file nào? | Chỗ cần sửa |
| :--- | :--- | :--- |
| Độ trễ chờ giọng đọc & chữ khi vào frame (`1s`) / nhịp con (`0.5s`) | [`src/hooks/useSyncedTimeline.ts`](src/hooks/useSyncedTimeline.ts) | `DEFAULT_START_DELAY_SEC = 1`, `DEFAULT_STEP_GAP_SEC = 0.5` |
| Độ trễ popup Đọc thư (`0.5s`) | `SceneCh3Letters.tsx`, `SceneBunkerLetter.tsx` | Tham số `startDelaySec: 0.5` |
| Thời gian & hiệu ứng *Dip to Black* Chương 3 → Chương 4 | `src/App.tsx` & `src/styles/scenes.css` | `swapTimer` (`1050ms`), `endTimer` (`2250ms`), `@keyframes chapter-dip-to-black` |
| Tên mốc trên thanh chấm dọc bên phải & thanh chương trên cùng | [`src/components/CinemaNavRail.tsx`](src/components/CinemaNavRail.tsx) | Mảng `MILESTONES` |
| Font chữ, bảng màu chính, màu nền `.parchment-ch3` | [`src/styles/tokens.css`](src/styles/tokens.css) | Các biến `--font-*`, `--color-*`, `.parchment-ch3` |
