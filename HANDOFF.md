# HANDOFF.MD — TÓM TẮT DỰ ÁN ĐỂ CHUYỂN SANG MÁY KHÁC

> **Tên dự án:** *Những bức thư không dấu bưu điện* — Website Storytelling (**Chương 1 → Chương 5**: Truông Bồn 1968)  
> **Học phần:** Nghệ thuật kể chuyện đa phương tiện (`MUL1398-20261-03`) — Nhóm 1, PTIT  
> **Tài liệu ngữ cảnh đầy đủ từ báo cáo giữa kỳ:** Xem [`context.md`](./context.md) và hướng dẫn tự thay tài nguyên tại [`README.md`](./README.md).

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

### Kiến trúc trải nghiệm (Cinema Deck toàn màn hình + Responsive đa màn hình + Giọng đọc & Nhạc nền đồng bộ)
- Website chạy trong khung cố định `100vw × 100svh` theo kiểu **xem phim điện ảnh**, hỗ trợ responsive khít chiều ngang trên các kích thước màn hình (`1920×1080`, `1440×810`, `1024×768`, `390×844`):
  - **Chương 1 & Chương 5 (`FigmaStage.tsx`):** Dùng `safeTop`/`safeBottom` để scale đồng nhất khít chiều ngang mà không cắt chữ/ảnh ở mọi tỷ lệ màn hình.
  - **Chương 4 (`.meal-stage`, `.bunker-stage`):** Phủ đầy chiều ngang, loại bỏ viền xanh hai bên ở cảnh Căn hầm (`4.2.1`) nhưng vẫn giữ hotspot cuốn sổ khớp tọa độ chính xác.
  - **Chương 2 (`2.0 → 2.11`):** Căn giữa chữ đối xứng trong khung giấy rách (`ch2-paper-strip.png`) và khung Polaroid (`ch2-polaroid-frame.png`), dây ảnh (`2.2`, `2.9`) trượt căn giữa chính xác bằng CSS, thêm thẻ thông tin di động `.ch2-map-mobile-card` ở `2.1` cho màn hình `<= 768px`.
- **Thao tác cuộn chuột / vuốt màn hình / phím `↑` `↓` (`Space`, `PageUp`, `PageDown`)** dùng để **kích hoạt chuyển cảnh tại chỗ** (*Cross-dissolve*, *Smart Animate* tại chỗ, *Scale in*, *Dissolve chậm 5s* về màn đen, và **4 lần *Dip to Black*** khi chuyển chương: Ch1→Ch2 `-1 → 0`, Ch2→Ch3 `12 → 13`, Ch3→Ch4 `25 → 26`, Ch4→Ch5 `39 → 40`).
- **Thanh chấm dọc bên phải (`.story-rail`):** `33` mốc điều hướng cho toàn bộ **5 chương (`49` trạng thái phân cảnh: `storyIndex -4..44`, `SCENE_INDEX_OFFSET = 4`)**.

### Bản đồ 49 trạng thái phân cảnh (`-4..44`, `SCENE_INDEX_OFFSET = 4`)

- **Chương 1 — *Miền ký ức giữa trang giấy cũ* (`-4..-1`):** Bìa tách bàn tay & Nắng Truông Bồn (`-4`), Cuốn sổ trên bàn gỗ (`-3`), Lá thư gấp tư & mở thư (`-2..-1`) — `src/components/SceneCh1Prologue.tsx`.

#### Chương 2 — *Bưu điện giữa tuyến lửa, Đường 15A* (`0..12`, thiết kế lại từ Figma `2.0 → 2.11`)

| Story Index | Phân cảnh | Nguồn / File | Cơ chế, Minh họa & Giọng đọc |
| :---: | :--- | :--- | :--- |
| `0` | **Bìa mở đầu & Tự sự** (`2.0 → 2.0.1`) | `src/components/SceneCh2Intro.tsx` | Nền Khe Giao (`ch2-khe-giao-bg.png`) + khói trôi + tiêu đề *"Bưu điện giữa tuyến lửa"* (`--font-title-signature`) + tự sự `ch2-2-0-road.m4a`. |
| `1` | **Bản đồ Đường 15A** (`2.1 → 2.1.4`) | `src/components/SceneCh2Intro.tsx` | Bản đồ tương tác hybrid cuộn/hover/chạm 4 mốc (`01 Km 0`, `02 QL15A`, `03 Trọng điểm`, `04 Cửa ngõ`), kèm `.ch2-map-mobile-card` cho màn hình `<= 768px`. |
| `2` | **Dây ảnh tuyến lửa 15A** (`2.2 → 2.2.3`) | `src/components/SceneCh2Clothesline.tsx` | Cuộn nội bộ trượt ngang phải → trái 4 ảnh tư liệu (`CH2_GALLERY_1_CARDS`) căn giữa chính xác từng thẻ. |
| `3` | **AN - 20 tuổi** (`2.3`) | `src/components/SceneCh2Intro.tsx` | Khung giấy rách `ch2-paper-strip.png` bọc cân đối chữ *"AN - 20 tuổi"* + chân dung `ch2-char-an.png` + VO `ch2-2-1-an-notebook.m4a`. |
| `4` | **Tư liệu TNXP** (`2.3.1`) | `src/components/SceneCh2Intro.tsx` | 2 thẻ Polaroid đối xứng `A04` & trang phục TNXP, chữ chú thích lọt lòng trong khung `ch2-polaroid-frame.png`. |
| `5` | **Đêm sửa đường** (`2.4`) | `src/components/SceneCh2ParallaxDocs.tsx` | Tự sự trên giấy rách (`ch2-2-2-night-and-truck.m4a` `0.8–13.15s`) + 2 ảnh Polaroid `A02`, `A03` parallax ngược chiều. |
| `6` | **Xe sa lầy (5 nhịp truyện)** (`2.5 → 2.5.4`) | `src/components/SceneCh2Meeting.tsx` | Cuộn mượt 5 nhịp (`ch2-comic-2-5-0..4`) + 2 bóng thoại Minh & An (`ch2-2-2-night-and-truck.m4a` `13.15s–hết`). |
| `7` | **Gặp Minh & Những chuyến xe** (`2.6 → 2.6.1`) | `src/components/SceneCh2Meeting.tsx` | Minh & An trượt từ hai bên vào; **chờ lời dẫn chạy xong mới hiện lần lượt các bóng thoại**, cuộn tiếp đổi lời hẹn `2/2` (`ch2-2-3-push-truck.m4a`, `ch2-2-4-an-name.m4a`). |
| `8` | **Minh giữ lời** (`2.7`) | `src/components/SceneCh2ParallaxDocs.tsx` | **Parallax hiện dọc lên dần** (`dx = 0`, `dy < 0`, tăng opacity tuần tự) cho 2 ảnh đoàn xe `A12` & `A09` + VO `ch2-2-4-minh-kept-word.m4a`. |
| `9` | **Trao chiếc lược nhôm** (`2.8 → 2.8.1`) | `src/components/SceneCh2CombAndPostbox.tsx` | Đôi tay Minh – An trao lược (`ch2-comb-hand-left/right.png`) + thoại & tự sự cất lược (`CH2_2_8_COMB_STEPS`). |
| `10` | **Dây ảnh kỷ vật TNXP** (`2.9 → 2.9.3`) | `src/components/SceneCh2Clothesline.tsx` | Cuộn nội bộ trượt ngang phải → trái 4 ảnh kỷ vật Đồng Lộc & Truông Bồn (`CH2_GALLERY_2_CARDS`). |
| `11` | **Hốc đá bên bụi mua** (`2.10 → 2.10.1`) | `src/components/SceneCh2CombAndPostbox.tsx` | Minh họa hốc đá & An – Minh đối diện + đủ 3 nhịp thoại nối tiếp (`CH2_2_10_POSTBOX_STEPS`). |
| `12` | **Kết Chương 2** (`2.11`) | `src/components/SceneCh2CombAndPostbox.tsx` | Hốc đá (`ch2-rock-crevice.png`) phóng lớn sát góc dưới trái + thẻ lời kết giấy rách góc trên phải (đã bỏ huy hiệu `BƯU ĐIỆN RIÊNG`) → *Dip to Black* sang `13`. |

- **Chương 3 — *Những lá thư dưới ánh đèn pin* (`13..26`):** Mở đầu đèn pin & 4 lá thư (`13`), Hốc đá (`14`), Tư liệu TNXP (`15`, cập nhật ảnh Đại đội 551 `ch3-doc-mo-duong-551.png`), Cuộc sống trong lán `3.2.1` (`16`), **Carousel hiện vật TNXP `3.2.2` (`17`, lướt ngang 4 thẻ `#c48e38` + nút mũi tên & chấm chuyển cảnh)**, Sinh hoạt lán nghỉ (`18`), Chiếc lược & Tiếng cười (`19`), Thư Võ Thị Tần (`20`), Viết thư trong hầm (`21–22`), Lời hẹn & Hoa mua (`23–24`), Mưa lũ & Hốc đá trống (`25–26`) → *Dip to Black* sang `27`.
- **Chương 4 — *Ngày 30/10 & 31/10/1968* (`27..40`):** Mở đầu 30/10 (`27`), Bữa cơm lán nghỉ 3 nhịp (`28–30`), Căn hầm & Thư tay (`31–32`), Hốc đá (`33`), Rạng sáng 31/10 (`34`), Trận bom B-52 (`35`, tắt nhạc nền), Khói bụi (`36`), Màn hình đen 3s im lặng (`37`), Minh trở lại (`38`), Chiếc lược bạc (`39`), Tưởng niệm 13 liệt sĩ (`40`) → *Dip to Black* sang `41`.
- **Chương 5 — *Mùa hoa nở từ đất đỏ* (`41..44`):** Mở đầu & Truông Bồn hôm nay (`41`), Minh khép cuốn sổ (`42`), Sắc hoa mua (`43`), Lời tri ân (`44`) — `src/components/SceneCh5Epilogue.tsx`.

---

## 3. Cấu trúc thư mục chính

```text
├── context.md                          # Ngữ cảnh đầy đủ từ báo cáo giữa kỳ (32 trang)
├── HANDOFF.md                          # File tóm tắt chuyển máy này
├── README.md                           # Hướng dẫn tự thay ảnh, nhạc nền, video & giọng đọc
├── index.html                          # Nhúng Google Fonts (Gelasio, Crimson Text, Corinthia, Dancing Script)
├── package.json                        # React 19, Vite 6, TypeScript 5.7
├── vite.config.ts                      # base: '/Ngh-thu-t-k-chuy-n-a-ph-ng-ti-n/'
├── public/assets/
│   ├── audio/
│   │   ├── bgm-main.mp3                # Nhạc nền chính (nén gọn, bật qua bgmConfig.ts)
│   │   ├── sfx-letter-open.mp3         # Hiệu ứng sột soạt mở thư (3.4.1, 3.4.2, 4.2.1)
│   │   └── ch2-*.m4a, ch3-*.m4a, ch4-*.m4a  # 28 file giọng đọc đồng bộ từng cảnh
│   ├── icons/                          # divider-line.svg, nut-bam.svg, open-envelope.svg
│   ├── images/
│   │   ├── ch2-*.png                   # 42 ảnh Chương 2 (cover, Khe Giao, bản đồ 15A, An, xe tải, lược, hốc đá, tư liệu)
│   │   ├── ch3-parchment-bg.jpg        # Nền giấy vàng kem màu nước dùng chung Chương 2, 3, 4 (.parchment-ch3)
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
│   │   ├── bg-parchment-dark.jpg       # Nền giấy cũ viền tối (Chương 4)
│   │   ├── bg-parchment-light.png      # Nền giấy sáng (31/10/1968)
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
    ├── App.tsx                         # AudioSettingsProvider + 44 lớp DOM cho 46 trạng thái + Dip-to-Black
    ├── main.tsx
    ├── assets/fonts/
    │   └── NVN-Motherland-Signature-1.ttf  # Font chữ ký cho 4 tiêu đề lớn
    ├── context/
    │   └── AudioSettingsContext.tsx    # Quản lý Mute, mở khóa Autoplay, Voiceover ducking & Dev BGM preview
    ├── data/
    │   ├── bgmConfig.ts                # Cấu hình nhạc nền, âm lượng ducking & silentSceneIndices [40, 41, 42]
    │   └── voiceoverCues.ts            # Mốc thời gian từng câu khớp 28 file .m4a + fallback
    ├── hooks/
    │   ├── useBackgroundMusic.ts       # Phát nhạc nền lặp mượt + auto-ducking + mute ở cảnh bom
    │   ├── useCinemaNavigation.ts      # Điều phối cuộn, chạm, phím cho 46 cảnh (Ch2 0..18, Ch3 19..31, Ch4 32..45)
    │   ├── useElementScrollProgress.ts # Đo tiến độ cuộn [0..1] cho Parallax trong .cinema-scroll-layer
    │   └── useSyncedTimeline.ts        # Đồng bộ đồng hồ audio.currentTime + delay 1s/0.5s + fallback timer
    ├── utils/
    │   ├── assetUrl.ts                 # Helper xử lý BASE_URL cho GitHub Pages
    │   ├── dialogHelpers.ts            # Đóng/mở <dialog> top-layer chuẩn Safari/Firefox/Chrome
    │   └── playSfx.ts                  # Phát hiệu ứng âm thanh ngắn (sfx-letter-open.mp3)
    ├── styles/
    │   ├── tokens.css                  # Font (@font-face chữ ký), biến màu, nền giấy
    │   ├── motion.css                  # Animation <dialog> & keyframes
    │   └── scenes.css                  # Layout 100svh, Chương 2, 3 & 4, bản đồ 15A, nav tự ẩn, typewriter
    └── components/
        ├── CinemaNavRail.tsx           # Thanh tiến độ, top-nav tự ẩn, nút loa, nút thử nhạc (dev), 27 mốc phải
        ├── TimedTypewriterText.tsx     # Hiển thị chữ theo từng ký tự (Intl.Segmenter, không nhảy dòng)
        ├── SceneCh2Intro.tsx           # Cảnh 0..5 (2.1, 2.2 Khe Giao, 1.1 Bản đồ 15A, 2.3 An, 2.3.1 Vở, 2.3.2 Tư liệu đôi)
        ├── SceneCh2ParallaxDocs.tsx    # Cảnh 7 (2.4.1 Parallax A03/A02) & Cảnh 12 (2.5.4 Sticky tự sự + Parallax A09/A12)
        ├── SceneCh2Meeting.tsx         # Cảnh 6, 8, 9, 10, 11 (2.4, 2.5 Xe sa lầy, 2.5.1, 2.5.2 Đẩy xe, 2.5.3)
        ├── SceneCh2CombAndPostbox.tsx  # Cảnh 13, 14, 15, 17, 18 (2.6, 2.6.1 Cận lược, 2.6.2, 2.7 Hốc đá, 2.7.1 Kết)
        ├── SceneCh2Clothesline.tsx     # Cảnh 16 (2.6.3 Dây ảnh kỷ vật TNXP)
        ├── SceneCh3Hero.tsx            # Cảnh 19: Đèn pin + lá thư bay parallax + tiêu đề 2 dòng
        ├── SceneCh3DailyLife.tsx       # Cảnh 20..25 (3.1.1 – 3.3)
        ├── SceneCh3Letters.tsx         # Cảnh 26..27 (3.4.1 – 3.4.2) + Modal 2 lá thư
        ├── SceneCh3Longing.tsx         # Cảnh 28..31 (3.5.1 – 3.6.2)
        ├── SceneOpening.tsx            # Cảnh 32 (4.0)
        ├── SceneMealDialogue.tsx       # Cảnh 33..35 (4.1.1)
        ├── SceneBunkerLetter.tsx       # Cảnh 36..37 (4.2.1) + Modal soi đèn pin
        ├── SceneRockPostbox.tsx        # Cảnh 38 (4.2.2)
        ├── SceneOct31Sequence.tsx      # Cảnh 39..42 (4.3.1 – 4.3.4)
        ├── SceneAftermath.tsx          # Cảnh 43..44 (S10 – S11)
        └── SceneMemorial.tsx           # Cảnh 45 (Tưởng niệm)
```

---

## 4. Những việc đã xong & Việc có thể làm tiếp trên máy mới

### Đã hoàn tất đến hiện tại (`e57fcec`)
1. **Hoàn thiện trọn vẹn Chương 2 (`0..18`) → Chương 3 (`19..31`) → Chương 4 (`32..45`):** Tổng cộng **46 cảnh**, chuyển chương mượt mà qua thanh điều hướng tự ẩn phía trên và hiệu ứng *Dip to Black* nối tiếp `Ch2 → Ch3` và `Ch3 → Ch4`.
2. **Cấu trúc Chương 2 mới theo Figma (19 frame `2.1` → `2.7.1`):** Gồm ảnh Khe Giao, **bản đồ tương tác Đường 15A (`1.1`)** với 4 điểm mốc + xem trước ảnh, khung cuốn vở mở phóng to (`2.3.1`), 2 cảnh cuộn parallax tư liệu (`2.4.1` và `2.5.4`), cảnh minh họa đồng đội đẩy xe *"MỘT – HAI – BA – DÔ!"* (`2.5.2`), cận cảnh chiếc lược (`2.6.1`), dây ảnh kỷ vật (`2.6.3`) và lời kết *Bưu điện riêng* (`2.7.1`).
3. **Đồng bộ tranh màu nước tối giản cho Chương 3 & Chương 4:** Toàn bộ tranh kể chuyện Chương 3 (`3.2.2`, `3.4.1`, `3.5.1`, `3.6.2`) và Chương 4 (`4.2.2`, `S08.5`, `S10`, `S11`) dùng chung nền giấy vàng kem `.parchment-ch3`. *(Riêng `4.2.1` `scene-4-2-bunker.png` vẫn giữ bản Figma gốc.)*
4. **Âm thanh, Nhạc nền, SFX & Font chữ ký:** Tích hợp **28 file `.m4a`** giọng đọc không cụt đuôi, nhạc nền `bgm-main.mp3` có *auto-ducking*, SFX mở thư `sfx-letter-open.mp3`, font chữ ký `NVN-Motherland-Signature-1.ttf`, và tài liệu tự thay thế chi tiết trong `README.md`.

### Việc còn lại (nếu mở rộng thêm về sau)
1. **Dựng giao diện Chương 1 (`S01`) và phần Kết thời bình (`S12`):**
   - Trong kho ghi âm gốc còn các file chưa dùng tới: **Chương 1 (`S01`)**: `Ngõ 67 Phùng Khoang.m4a`, `2.m4a`, `16.m4a`, `21.m4a`; **Phần kết (`S12`)**: `51.m4a`, `52.m4a`, `53.m4a`, `54.m4a`.
2. **Thay tranh màu nước đồng bộ cho Chương 2 & ảnh `4.2.1`:** Nếu muốn đồng bộ phong cách vẽ tay tối giản cho các ảnh Chương 2 (`ch2-*`), chỉ cần ghi đè file cùng tên trong `public/assets/images/` theo hướng dẫn trong `README.md`.

---

## 5. Lưu ý kỹ thuật khi chỉnh sửa tiếp

- **6 ảnh đang crop từ file Figma gốc:** `char-an.png`, `char-ban-cua-an.png`, `prop-bep-an.png`, `bubble-left.png`, `bubble-right.png` và `letter-handwritten.png` có lề trống thừa trong ảnh gốc nên `src/styles/scenes.css` đang phóng to/dịch `%` để cắt đúng vùng nhìn (4 sprite lá thư bay Chương 3 cũng dùng sprite sheet `ch3-flying-letters.png` theo tỷ lệ Figma).
- **`overflow-x: clip` trên `.cinema-scroll-layer`:** Giữ nguyên `overflow-x: clip` (không đổi về `overflow-x: hidden`) để `position: sticky` hoạt động trong `SceneCh3Hero`, `SceneCh2ConvoyDocsParallax` và `SceneCh2Clothesline`.
- **Trình duyệt chặn Autoplay có tiếng:** Khi người dùng mở trang lần đầu chưa chạm/click, âm thanh VO/BGM chưa thể tự phát; `useSyncedTimeline` sẽ tự động chạy chữ theo đồng hồ dự phòng để không bao giờ kẹt chữ, và khi người dùng chạm màn hình hoặc bấm nút góc dưới trái, giọng đọc sẽ tự khớp tiếp tại đúng vị trí đang đọc.
- **Thao tác nhanh với chữ đang chạy:** Người dùng có thể **click vào khối chữ** trên màn hình để hiện ngay phần văn bản còn lại mà không làm ngắt giọng đọc (trừ cảnh `37` Căn hầm tối vốn dùng click nền tối/sổ để tương tác và chuyển cảnh).
- **Khi thêm, xóa hoặc đổi thứ tự cảnh:** Luôn cập nhật đồng bộ:
  1. `TOTAL_SCENES`, `CHAPTER_2_START_INDEX`, `CHAPTER_3_START_INDEX`, `CHAPTER_4_START_INDEX` và logic `goPrev` (hiện skip `43 → 39` để bỏ qua chuỗi tự chạy trận bom) trong `src/hooks/useCinemaNavigation.ts`.
  2. `getLayerForScene`, `scrollRefs`, *Dip to Black*, `mealBeat` và các hàm `goTo(...)` trong `src/App.tsx`.
  3. `MILESTONES` trong `src/components/CinemaNavRail.tsx`.
  4. `silentSceneIndices` (`[40, 41, 42]`) và `memorialStartIndex` (`43`) trong `src/data/bgmConfig.ts`.
