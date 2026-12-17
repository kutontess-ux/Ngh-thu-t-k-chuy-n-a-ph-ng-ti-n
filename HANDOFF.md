# HANDOFF.MD — TÓM TẮT DỰ ÁN ĐỂ CHUYỂN SANG MÁY KHÁC

> **Tên dự án:** *Những bức thư không dấu bưu điện* — Website Storytelling (**Chương 2**, **Chương 3** & **Chương 4**: Truông Bồn 1968)  
> **Học phần:** Nghệ thuật kể chuyện đa phương tiện (`MUL1398-20261-03`) — Nhóm 1, PTIT  
> **Tài liệu ngữ cảnh đầy đủ từ báo cáo giữa kỳ:** Xem [`context.md`](./context.md).

---

## 1. Cách chạy dự án trên máy mới

### Yêu cầu môi trường
- **Node.js** (khuyến nghị `v20+` hoặc `v22+`) và **npm**
- Không cần cài thêm database hay backend; đây là website tĩnh **Vite + React 19 + TypeScript + CSS thuần** (không dùng Tailwind).

### Các bước cài đặt & chạy
1. Copy toàn bộ thư mục dự án (hoặc `git clone` từ repo; **không cần copy `node_modules/` và `dist/`**).
2. Mở terminal tại thư mục gốc dự án và chạy:
   ```bash
   npm install
   npm run dev
   ```
3. Mở đường dẫn hiển thị trên terminal (mặc định `http://localhost:5173/Ngh-thu-t-k-chuy-n-a-ph-ng-ti-n/`).
4. Các lệnh kiểm tra khác:
   - Kiểm tra lỗi TypeScript: `npm run typecheck`
   - Build bản production (`dist/`): `npm run build`
   - Xem thử bản build production: `npm run preview`

---

## 2. Trạng thái hiện tại của Website

### Kiến trúc trải nghiệm (Cinema Deck toàn màn hình + Giọng đọc đồng bộ chữ)
- Website chạy trong khung cố định `100vw × 100svh` theo kiểu **xem phim điện ảnh** (không phải trang web cuộn dọc thông thường).
- **Thao tác cuộn chuột / vuốt màn hình / phím `↑` `↓` (`Space`, `PageUp`, `PageDown`)** dùng để **kích hoạt chuyển cảnh tại chỗ** (*Cross-dissolve*, *Smart Animate* tại chỗ, *Scale in*, *Dissolve chậm 5s* về màn đen).
- **4 frame cuộn nội bộ** (`0`: Mở đầu Chương 3 parallax lá thư bay, `2`: Tư liệu TNXP `3.1.2` xuất hiện lần lượt từng ảnh, `13`: Mở đầu Chương 4 `Ngày 30/10/1968`, `26`: `Tưởng niệm 13 liệt sĩ & Bà Trần Thị Thông`) cho phép cuộn hết nội dung bên trong rồi chạm đỉnh/đáy mới chuyển cảnh tiếp.
- **Hiển thị chữ từng ký tự đồng bộ giọng đọc:** Mọi đoạn tự sự, lời thoại và trích dẫn thư đều dùng `TimedTypewriterText` + `useSyncedTimeline` để chữ hiện ra từng cụm ký tự tiếng Việt (`Intl.Segmenter`) khớp đồng hồ `audio.currentTime` mà **không xô lệch dòng** (click vào văn bản để hiện nhanh toàn bộ nếu cần).
- **Giao diện tối giản:**
  - **Thanh tiến độ `3px`** trên cùng.
  - **Thanh điều hướng chuyển chương phía trên** (tự ẩn hoàn toàn, chỉ trượt xuống khi di chuột lên mép trên màn hình).
  - **Nút bật/tắt giọng đọc** ở góc dưới trái (`Giọng đọc: Bật/Tắt`, tự mở khóa khi trình duyệt chặn autoplay).
  - **Thanh chấm dọc bên phải** (`18` mốc điều hướng cho cả Chương 3 và Chương 4, hover hiện tên cảnh trên Desktop, click nhảy thẳng tới từng cảnh).

### Bản đồ 46 trạng thái phân cảnh (`0..45`)

#### Chương 2 — *Mùa hè đỏ lửa, Đường 15A* (`0..18`)
- `0` Bìa mở đầu (`2.1` `SceneCh2Hero`), `1` Đoàn xe qua Khe Giao (`2.2` `SceneCh2KheGiao`), `2` Bản đồ tương tác Đường 15A (`1.1` `SceneCh2RouteMap`), `3` Chân dung An & Mẹ (`2.3` `SceneCh2AnPortrait`), `4` Cuốn vở mở phóng to (`2.3.1` `SceneCh2NotebookOpen`), `5` Tư liệu đôi (`2.3.2` `SceneCh2ArchivalPair`), `6` Đêm sửa đường (`2.4` `SceneCh2NightRoad`), `7` Tư liệu parallax san lấp hố bom & họp bàn (`2.4.1` `SceneCh2RoadDocsParallax`), `8` Xe tải sa lầy & zoom bánh xe (`2.5` `SceneCh2TruckStuck`), `9` Thoại kêu gọi (`2.5.1` `SceneCh2PushDialogue`), `10` Hợp sức đẩy xe *"MỘT – HAI – BA – DÔ!"* (`2.5.2` `SceneCh2PushAction`), `11` Thoại làm quen An & Minh (`2.5.3` `SceneCh2MeetDialogue`), `12` Những chuyến xe sau đó + tư liệu parallax (`2.5.4` `SceneCh2ConvoyDocsParallax`), `13` Minh trao chiếc lược nhôm (`2.6` `SceneCh2CombIntro`), `14` Cận cảnh chiếc lược (`2.6.1` `SceneCh2CombCloseup`), `15` Thoại trêu & cất lược vào túi áo (`2.6.2` `SceneCh2CombDialogue`), `16` Dây ảnh kỷ vật (`2.6.3` `SceneCh2Clothesline`), `17` Hốc đá bên bụi mua (`2.7` `SceneCh2RockPostbox`), `18` Thoại Bưu điện riêng & Lời kết Chương 2 (`2.7.1` `SceneCh2PostboxDialogueClosing` → *Dip to Black* sang Chương 3).

#### Chương 3 — *Những lá thư dưới ánh đèn pin* (`19..31`, cộng `+19` vào index cũ)

| Index | Phân cảnh | Nguồn / File | Cơ chế, Minh họa & Giọng đọc |
| :---: | :--- | :--- | :--- |
| `0` | **Mở đầu Chương 3** (`387:57`) | `src/components/SceneCh3Hero.tsx` | 4 mảnh thư chụm giữa màn hình ở đầu cảnh rồi bung dạt ra bốn phía khi cuộn, đồng thời tiêu đề *"Chương 3 / Những lá thư dưới ánh đèn pin"* trồi từ dưới lên trong luồng sáng đèn pin. |
| `1` | **Bưu điện hốc đá** (`3.1.1`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + VO `ch3-3-1-1.m4a` (`35.m4a`), bỏ đoạn lặp. |
| `2` | **Tư liệu TNXP** (`3.1.2`) | `src/components/SceneCh3DailyLife.tsx` | Cuộn parallax 4 ảnh VnExpress 2018 xuất hiện **lần lượt từng bức một** (`1/4 → 4/4`). |
| `3` | **Cuộc sống trong lán** (`3.2.1`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + VO `ch3-3-2-1-and-3-2-3-lead.m4a` (`36.m4a`). |
| `4` | **Sinh hoạt lán nghỉ** (`3.2.2`) | `src/components/SceneCh3DailyLife.tsx` | Tranh màu nước tối giản `ch3-3-2-2-barracks.jpg` + **Scale in** mở rộng khung hình. |
| `5` | **Chiếc lược & Tiếng cười** (`3.2.3`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + 4 nhịp nối tiếp (chờ `3s` mới đọc dẫn `36.m4a` → hiện bóng thoại trái → đáp `37.m4a` → kết `38.m4a`). |
| `6` | **Thư liệt sĩ Võ Thị Tần** (`3.3`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + ảnh hiện vật Bảo tàng Ngã ba Đồng Lộc (ghi nhãn *Tư liệu lịch sử xác thực*). |
| `7` | **Viết thư trong hầm** (`3.4.1`) | `src/components/SceneCh3Letters.tsx` | Tranh màu nước `ch3-3-4-1-bunker-writing.jpg` + dissolve + VO `39.m4a`; hiện hết chữ mới hiện nút **Đọc thư** mở thẳng thư An (không tab). |
| `8` | **Những chuyện kể trong thư** (`3.4.2`) | `src/components/SceneCh3Letters.tsx` | Tranh gốc Figma `ch3-scene-3-4-2-bg.png` + dissolve + VO `40.m4a`; hiện hết chữ mới hiện nút **Đọc thư** mở thẳng thư Minh (`41.m4a` / nút **Chữ in dễ đọc**, không tab). |
| `9` | **Lời hẹn hòa bình** (`3.5.1`) | `src/components/SceneCh3Longing.tsx` | Tranh màu nước `ch3-3-5-1-letter-hoamua.jpg` + dissolve + câu đáp đồng bộ phần cuối `42.m4a`. |
| `10` | **Ép cánh hoa mua** (`3.5.2`) | `src/components/SceneCh3Longing.tsx` | Dissolve + VO `42.m4a` (`0.4–12.1s`). |
| `11` | **Những tuần mưa lũ** (`3.6.1`) | `src/components/SceneCh3Longing.tsx` | Dissolve + 2 đoạn nối tiếp đồng bộ `42.m4a` + `43.m4a`. |
| `12` | **Hốc đá trống dưới mưa** (`3.6.2`) | `src/components/SceneCh3Longing.tsx` | Tranh màu nước `ch3-3-6-2-empty-postbox.jpg` + mưa mờ + dissolve + VO `43.m4a`. |

#### Chương 4 — *Ngày 30/10 & 31/10/1968* (`32..45`, cộng `+19` vào bảng index bên dưới)

| Index | Phân cảnh | Nguồn / File | Cơ chế, Minh họa & Giọng đọc |
| :---: | :--- | :--- | :--- |
| `13` | **Ngày 30/10/1968** (`0:9`) | `src/components/SceneOpening.tsx` | Cuộn từ `3.6.2` sang có *Dip to Black*; hiện chữ trước, cuộn mới parallax hiện ảnh tư liệu TNXP (cuộn sớm sẽ hiện hết chữ ngay). |
| `14, 15, 16` | **Bữa cơm trong lán nghỉ** (`4.1.1`) | `src/components/SceneMealDialogue.tsx` | Khung hình 1440:816 cố định; 3 nhịp cuộn đổi bóng thoại + VO `45.m4a` (beat 2) & `46.m4a` (beat 3). |
| `17` | **Căn hầm trú ẩn — Tự sự** (`4.2.1`) | `src/components/SceneBunkerLetter.tsx` | Tự sự An viết thư cuối dưới ánh đèn pin + VO `ch4-4-2-1.m4a` (`47.m4a`). |
| `18` | **Căn hầm tối & Thư tay** (`4.2.1` + `0:190`) | `src/components/SceneBunkerLetter.tsx` | Nền `#252F27` rọi đèn pin theo chuột. Bấm trang sổ nghiêng `-7.14deg` mở `<dialog>` **Thư tay** soi đèn pin + VO `ch4-4-2-1-letter.m4a` (`48.m4a`) kèm phụ đề chạy dưới đáy thư (**nhấp đúp** / **giữ `420ms`** bật sáng cả trang; **chạm ngoài** hoặc **`Esc`** đóng). |
| `19` | **Hốc đá gửi thư** (`4.2.2`) | `src/components/SceneRockPostbox.tsx` | Tranh màu nước tối giản `scene-4-2-postbox.jpg` + Ken Burns nhẹ + lời dẫn đáy. |
| `20` | **Ngày 31/10/1968** (`4.3.1 → 4.3.2`) | `src/components/SceneOct31Sequence.tsx` | Hiện dần tiêu đề (`3s`) trên nền giấy sáng, giữ `1s` rồi **tự chuyển** sang `21`. |
| `21` | **Trận bom B-52** (`4.3.3`) | `src/components/SceneOct31Sequence.tsx` | Phát `public/assets/video/video-nem-bom.mp4` đồng bộ nút Tắt tiếng toàn cục (ảnh dự phòng `scene-4-3-bombing.png`). Hết video **tự chuyển** sang `22`. |
| `22` | **Khói bụi nuốt chửng hốc đá** (`S08.5`) | `src/components/SceneOct31Sequence.tsx` | Tranh màu nước tối giản `scene-4-3-smoke-postbox.jpg` + rung nhẹ + khói trôi (`4.5s`) rồi **tự chuyển** sang `23`. |
| `23` | **Màn hình đen im lặng** (`4.3.4`) | `src/components/SceneOct31Sequence.tsx` | Hòa tan chậm `5s ease-out` về `#000` + **đủ `3s` im lặng tuyệt đối** (`8000ms`) rồi **tự chuyển** sang `24`. |
| `43` | **Minh quay lại bên gốc cây mua** (`S10`) | `src/components/SceneAftermath.tsx` | Tranh màu nước tối giản `scene-4-4-minh-returns.jpg` + VO `ch4-s10-s11.m4a` (`0.8–37.9s`), tự sự ở đáy & câu `“Em đợi anh.”` phóng to chính giữa màn hình. |
| `44` | **Chiếc lược bạc dưới đất đỏ** (`S11`) | `src/components/SceneAftermath.tsx` | Tranh màu nước tối giản `scene-4-5-comb-soil.jpg` + ánh lấp lánh + VO `38.0–81.3s`, câu mở ở đáy & đoạn *"O An và đồng đội..."* phóng to chính giữa màn hình. |
| `26` | **Tưởng niệm 13 liệt sĩ & Bà Trần Thị Thông** (`0:199`) | `src/components/SceneMemorial.tsx` | Cuộn nội bộ: tự sự, 2 ảnh tư liệu (`mix-blend-mode: multiply`), ghi chú ranh giới hư cấu/sự thật & nguồn tham khảo. |

---

## 3. Cấu trúc thư mục chính

```text
├── context.md                          # Ngữ cảnh đầy đủ từ báo cáo giữa kỳ (32 trang)
├── HANDOFF.md                          # File tóm tắt chuyển máy này
├── index.html                          # Nhúng Google Fonts (Gelasio, Crimson Text, Corinthia, Dancing Script)
├── package.json                        # React 19, Vite 6, TypeScript 5.7
├── vite.config.ts                      # base: '/Ngh-thu-t-k-chuy-n-a-ph-ng-ti-n/'
├── public/assets/
│   ├── audio/                          # 15 file giọng đọc .m4a (ch3-*, ch4-*)
│   ├── icons/                          # divider-line.svg, nut-bam.svg, open-envelope.svg
│   ├── images/
│   │   ├── bg-parchment-dark.jpg       # Nền giấy cũ viền tối (Chương 4)
│   │   ├── bg-parchment-light.png      # Nền giấy sáng (31/10/1968)
│   │   ├── ch3-parchment-bg.jpg        # Nền giấy vàng kem màu nước (dùng chung Chương 3 & Chương 4: .parchment-ch3)
│   │   ├── ch3-hero-bg.png             # Nền mở đầu Chương 3 (Figma)
│   │   ├── ch3-flying-letters.png      # Sprite 4 lá thư bay (Figma)
│   │   ├── ch3-doc-*.png               # 4 ảnh tư liệu TNXP (VnExpress 2018)
│   │   ├── ch3-letter-vo-thi-tan.png   # Lá thư liệt sĩ Võ Thị Tần (Tiền Phong)
│   │   ├── ch3-scene-3-4-2-bg.png      # Nền 3.4.2 (Figma)
│   │   ├── ch3-letter-paper-bg.png     # Nền giấy modal Đọc thư (Figma)
│   │   ├── ch3-3-2-2-barracks.jpg      # Tranh màu nước tối giản (3.2.2)
│   │   ├── ch3-3-4-1-bunker-writing.jpg# Tranh màu nước tối giản (3.4.1)
│   │   ├── ch3-3-5-1-letter-hoamua.jpg # Tranh màu nước tối giản (3.5.1)
│   │   ├── ch3-3-6-2-empty-postbox.jpg # Tranh màu nước tối giản (3.6.2)
│   │   ├── scene-4-0-tnxp.png          # Ảnh tư liệu TNXP (4.0)
│   │   ├── char-an.png, char-ban-cua-an.png, prop-bep-an.png, bubble-left.png, bubble-right.png
│   │   ├── scene-4-2-bunker.png        # Ảnh căn hầm tối + cuốn sổ
│   │   ├── letter-handwritten.png      # Ảnh thư tay gốc Figma
│   │   ├── scene-4-2-postbox.jpg       # Tranh màu nước tối giản: gửi thư vào hốc đá (4.2.2)
│   │   ├── scene-4-3-bombing.png       # Ảnh dự phòng trận bom (4.3.3)
│   │   ├── scene-4-3-smoke-postbox.jpg # Tranh màu nước tối giản: khói bụi hốc đá (S08.5)
│   │   ├── scene-4-4-minh-returns.jpg  # Tranh màu nước tối giản: Minh nhặt thư (S10)
│   │   ├── scene-4-5-comb-soil.jpg     # Tranh màu nước tối giản: chiếc lược dưới đất đỏ (S11)
│   │   ├── memorial-13-martyrs.png     # Bộ chân dung 13 liệt sĩ
│   │   └── memorial-tran-thi-thong.png # Chân dung Bà Trần Thị Thông
│   └── video/
│       └── video-nem-bom.mp4           # Video trận bom thật (4.3.3)
└── src/
    ├── App.tsx                         # AudioSettingsProvider + 25 lớp DOM cho 27 trạng thái
    ├── main.tsx
    ├── context/
    │   └── AudioSettingsContext.tsx    # Quản lý Mute toàn cục & mở khóa Autoplay
    ├── data/
    │   └── voiceoverCues.ts            # Mốc thời gian từng câu khớp 15 file .m4a + fallback
    ├── hooks/
    │   ├── useCinemaNavigation.ts      # Điều phối cuộn, chạm, phím cho 27 cảnh
    │   ├── useElementScrollProgress.ts # Đo tiến độ cuộn [0..1] cho Parallax trong .cinema-scroll-layer
    │   └── useSyncedTimeline.ts        # Đồng bộ đồng hồ audio.currentTime + fallback timer
    ├── utils/
    │   ├── assetUrl.ts                 # Helper xử lý BASE_URL cho GitHub Pages
    │   └── dialogHelpers.ts            # Đóng/mở <dialog> top-layer chuẩn Safari/Firefox/Chrome
    ├── styles/
    │   ├── tokens.css                  # Font, biến màu, nền giấy
    │   ├── motion.css                  # Animation <dialog> & keyframes
    │   └── scenes.css                  # Layout 100svh, Chương 3 & 4, nav tự ẩn, typewriter
    └── components/
        ├── CinemaNavRail.tsx           # Thanh tiến độ, top-nav tự ẩn, nút loa, 18 mốc phải
        ├── TimedTypewriterText.tsx     # Hiển thị chữ theo từng ký tự (Intl.Segmenter, không nhảy dòng)
        ├── SceneCh3Hero.tsx            # Cảnh 0: Đèn pin + lá thư bay parallax
        ├── SceneCh3DailyLife.tsx       # Cảnh 1..6 (3.1.1 – 3.3)
        ├── SceneCh3Letters.tsx         # Cảnh 7..8 (3.4.1 – 3.4.2) + Modal 2 lá thư
        ├── SceneCh3Longing.tsx         # Cảnh 9..12 (3.5.1 – 3.6.2)
        ├── SceneOpening.tsx            # Cảnh 13 (4.0)
        ├── SceneMealDialogue.tsx       # Cảnh 14..16 (4.1.1)
        ├── SceneBunkerLetter.tsx       # Cảnh 17..18 (4.2.1) + Modal soi đèn pin
        ├── SceneRockPostbox.tsx        # Cảnh 19 (4.2.2)
        ├── SceneOct31Sequence.tsx      # Cảnh 20..23 (4.3.1 – 4.3.4)
        ├── SceneAftermath.tsx          # Cảnh 24..25 (S10 – S11)
        └── SceneMemorial.tsx           # Cảnh 26 (Tưởng niệm)
```

---

## 4. Những việc đã xong & Việc có thể làm tiếp trên máy mới

### Đã hoàn tất trong phiên làm việc này
1. **Dựng toàn bộ Chương 3 (`0..12`)** nối liền trước Chương 4 theo trang **Nháp** trên Figma (`387:57` → `413:129`), thanh điều hướng chuyển chương phía trên tự ẩn khi không di chuột, hiệu ứng đèn pin + 4 lá thư bay parallax (Wix Hồi 4), 4 ảnh tư liệu TNXP `3.1.2` xuất hiện lần lượt từng bức, *Scale in* lán nghỉ, nút vàng **Đọc thư**, và *dissolve* cho các frame còn lại.
2. **Thống nhất phong cách tranh màu nước tối giản:** Tạo lại toàn bộ **4 bức tranh Chương 3** (`3.2.2`, `3.4.1`, `3.5.1`, `3.6.2`), **nền giấy vàng kem `.parchment-ch3`** (`ch3-parchment-bg.jpg?v=1`) cho các cảnh Chương 3 (`3.1.1`, `3.1.2`, `3.2.1`, `3.2.3`, `3.3`, `3.5.2`, `3.6.1`), và **4 bức tranh kể chuyện chính của Chương 4** (`4.2.2`, `S08.5`, `S10`, `S11` kèm `?v=watercolor2`) theo cùng phong cách màu nước loang nhẹ, ít chi tiết của hai bức mẫu. *(Riêng ảnh nền `4.2.1` `scene-4-2-bunker.png` hiện giữ bản gốc Figma do model tạo ảnh gặp lỗi quá tải máy chủ `HTTP 503` khi thử tạo lại.)*
3. **Giọng đọc & Chữ hiện từng ký tự đồng bộ:** Tích hợp **15 file giọng đọc `.m4a`** trong `public/assets/audio/` kèm engine `TimedTypewriterText` + `useSyncedTimeline` (chờ `1s` sau khi chuyển frame chính mới bắt đầu phát VO & chạy chữ; `0.5s` cho nhịp thoại con, frame con và popup *Đọc thư*).

### Việc còn lại (nếu triển khai tiếp toàn bộ dự án)
1. **Dựng giao diện Chương 1, Chương 2 (`S01–S07`) và phần Kết (`S12`):**
   - Trong bộ ghi âm gốc đã có sẵn **21 file `.m4a` chưa dùng tới** cho các phần này (chưa copy vào `public/assets/audio/` để giữ gọn repo):
     - **Chương 1 (`S01`):** `Ngõ 67 Phùng Khoang.m4a`, `2.m4a`, `16.m4a`, `21.m4a`
     - **Chương 1–2 (`S02–S04`):** `22.m4a` → `34.m4a` *(lưu ý file `30.m4a` bị vấp chữ `"Bỗng..."` ở cuối `~11.5s`, cần cắt ở `11.2s`)*
     - **Phần kết thời bình (`S12`):** `51.m4a`, `52.m4a`, `53.m4a`, `54.m4a`
2. **Âm thanh bổ sung (nhạc nền & SFX):** Có thể thêm lớp nhạc nền piano trầm ấm / tiếng mưa / gió đồi thông chạy nền dưới giọng đọc (có tự động hạ âm lượng *ducking* khi VO phát) và bổ sung giọng đọc riêng cho 2 lời thoại của Minh nếu muốn tách giọng nam – nữ ở `3.5.1` và `Ch3LettersModal`.

---

## 5. Lưu ý kỹ thuật khi chỉnh sửa tiếp

- **6 ảnh đang crop từ file Figma gốc:** `char-an.png`, `char-ban-cua-an.png`, `prop-bep-an.png`, `bubble-left.png`, `bubble-right.png` và `letter-handwritten.png` có lề trống thừa trong ảnh gốc nên `src/styles/scenes.css` đang phóng to/dịch `%` để cắt đúng vùng nhìn (4 sprite lá thư bay Chương 3 cũng dùng sprite sheet `ch3-flying-letters.png` theo tỷ lệ Figma).
- **`overflow-x: clip` trên `.cinema-scroll-layer`:** Giữ nguyên `overflow-x: clip` (không đổi về `overflow-x: hidden`) để `position: sticky` hoạt động trong `SceneCh3Hero`.
- **Trình duyệt chặn Autoplay có tiếng:** Khi người dùng mở trang lần đầu chưa chạm/click, âm thanh VO chưa thể tự phát; `useSyncedTimeline` sẽ tự động chạy chữ theo đồng hồ dự phòng để không bao giờ kẹt chữ, và khi người dùng chạm màn hình hoặc bấm nút góc dưới trái, giọng đọc sẽ tự khớp tiếp tại đúng vị trí đang đọc.
- **Thao tác nhanh với chữ đang chạy:** Người dùng có thể **click vào khối chữ** trên màn hình để hiện ngay phần văn bản còn lại mà không làm ngắt giọng đọc (trừ cảnh `18` Căn hầm tối vốn dùng click nền tối để chuyển cảnh).
- **Khi đổi tên/thêm cảnh mới:** Cập nhật đồng bộ `TOTAL_SCENES` & `CHAPTER_4_START_INDEX` trong `src/hooks/useCinemaNavigation.ts`, `MILESTONES` trong `src/components/CinemaNavRail.tsx` và hàm `getLayerForScene` trong `src/App.tsx`.
