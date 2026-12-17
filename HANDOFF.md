# HANDOFF.MD — TÓM TẮT DỰ ÁN ĐỂ CHUYỂN SANG MÁY KHÁC

> **Tên dự án:** *Những bức thư không dấu bưu điện* — Website Storytelling (**Chương 2**, **Chương 3** & **Chương 4**: Truông Bồn 1968)  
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

### Kiến trúc trải nghiệm (Cinema Deck toàn màn hình + Giọng đọc & Nhạc nền đồng bộ)
- Website chạy trong khung cố định `100vw × 100svh` theo kiểu **xem phim điện ảnh** (không phải trang web cuộn dọc thông thường).
- **Thao tác cuộn chuột / vuốt màn hình / phím `↑` `↓` (`Space`, `PageUp`, `PageDown`)** dùng để **kích hoạt chuyển cảnh tại chỗ** (*Cross-dissolve*, *Smart Animate* tại chỗ, *Scale in*, *Dissolve chậm 5s* về màn đen, và *Dip to Black* khi cuộn nối tiếp từ Chương 2 → Chương 3 (`18 → 19`) và Chương 3 → Chương 4 (`31 → 32`)).
- **7 frame cuộn nội bộ:** `7` (`2.4.1` tư liệu san lấp hố bom & họp bàn), `12` (`2.5.4` tư liệu đoàn xe + tự sự sticky), `16` (`2.6.3` dây ảnh kỷ vật TNXP), `19` (Mở đầu Chương 3 parallax lá thư bay), `21` (`3.1.2` tư liệu TNXP xuất hiện lần lượt từng ảnh), `32` (`4.0` Ngày 30/10/1968), `45` (`4.4` Tưởng niệm 13 liệt sĩ & Bà Trần Thị Thông). Các frame này cho phép cuộn hết nội dung bên trong rồi chạm đỉnh/đáy mới chuyển cảnh tiếp.
- **Hiển thị chữ từng ký tự đồng bộ giọng đọc:** Mọi đoạn tự sự, lời thoại và trích dẫn thư đều dùng `TimedTypewriterText` + `useSyncedTimeline` để chữ hiện ra từng cụm ký tự tiếng Việt (`Intl.Segmenter`) khớp đồng hồ `audio.currentTime` mà **không xô lệch dòng** (click vào văn bản để hiện nhanh toàn bộ nếu cần).
  - Độ trễ đồng bộ: **`1s`** khi vừa chuyển sang frame chính; **`0.5s`** cho nhịp thoại con, frame con và popup *Đọc thư*.
  - Giọng đọc phát trọn đến sự kiện `ended` tự nhiên khi không đặt `clipEnd`, tránh bị cụt chữ cuối câu.
- **Nhạc nền (BGM) & SFX:**
  - Bộ phát nhạc nền tự động (`useBackgroundMusic` + `src/data/bgmConfig.ts`, file `public/assets/audio/bgm-main.mp3`, `version: 3`) chạy liên tục & lặp mượt kể cả khi người xem dừng đọc, tự *auto-ducking* (`0.28` xuống `0.11`) khi có giọng đọc, và **im lặng hoàn toàn** ở các cảnh cao trào `40..42`. Nút **`🎵 Thử nhạc`** chỉ hiển thị ở chế độ `dev` để test nhanh file nhạc cục bộ.
  - Hiệu ứng âm thanh sột soạt mở thư (`public/assets/audio/sfx-letter-open.mp3` qua `src/utils/playSfx.ts`) phát khi bấm mở thư ở `3.4.1`, `3.4.2` và `4.2.1`.
- **Font tiêu đề chữ ký:** Font `NVN-Motherland-Signature-1.ttf` được đóng gói trong `src/assets/fonts/` (`--font-title-signature`) áp dụng cho 4 tiêu đề lớn (`Mùa hè đỏ lửa`, `Những lá thư / dưới ánh đèn pin` gọn đúng **2 dòng**, `30/10/1968`, `31/10/1968`).
- **Giao diện tối giản:**
  - **Thanh tiến độ `3px`** trên cùng.
  - **Thanh điều hướng chuyển chương phía trên** (tự ẩn hoàn toàn, chỉ trượt xuống khi di chuột lên mép trên màn hình).
  - **Nút bật/tắt giọng đọc** ở góc dưới trái (`Giọng đọc: Bật/Tắt`, tự mở khóa khi trình duyệt chặn autoplay).
  - **Thanh chấm dọc bên phải** (`27` mốc điều hướng cho Chương 2, Chương 3 và Chương 4, hover hiện tên cảnh trên Desktop, click nhảy thẳng tới từng cảnh).

### Bản đồ 46 trạng thái phân cảnh (`0..45`)

#### Chương 2 — *Mùa hè đỏ lửa, Đường 15A* (`0..18`)

| Index | Phân cảnh | Nguồn / File | Cơ chế, Minh họa & Giọng đọc |
| :---: | :--- | :--- | :--- |
| `0` | **Bìa mở đầu** (`2.1`) | `src/components/SceneCh2Intro.tsx` | Bìa sạch `ch2-hero-bg.png` + khói trôi + tiêu đề *"Mùa hè đỏ lửa"* (`--font-title-signature`). |
| `1` | **Đoàn xe qua Khe Giao** (`2.2`) | `src/components/SceneCh2Intro.tsx` | Nền núi rừng Khe Giao (`ch2-khe-giao-bg.png`) + khói trôi + ảnh tư liệu nghiêng `ch2-doc-khe-giao.png` góc trái dưới. |
| `2` | **Bản đồ Đường 15A** (`1.1`) | `src/components/SceneCh2Intro.tsx` | Bản đồ tương tác 4 mốc đỏ (`01 Km 0`, `02 QL15A`, `03 Trọng điểm`, `04 Cửa ngõ`) mở thẻ thông tin + đổi ảnh góc trái dưới + VO `ch2-2-0-road.m4a`. |
| `3` | **Chân dung An & Mẹ** (`2.3`) | `src/components/SceneCh2Intro.tsx` | Chân dung An hiện dần → hình ảnh mẹ trao vở + VO `ch2-2-1-an-notebook.m4a`. |
| `4` | **Cuốn vở mở phóng to** (`2.3.1`) | `src/components/SceneCh2Intro.tsx` | Cảnh riêng phóng to và mở trang cuốn vở trắng `ch2-notebook-open.png`. |
| `5` | **Tư liệu đôi TNXP** (`2.3.2`) | `src/components/SceneCh2Intro.tsx` | 2 thẻ Polaroid nghiêng: cọc tiêu TNXP (`A04`) & áo mũ cối TNXP. |
| `6` | **Đêm sửa đường** (`2.4`) | `src/components/SceneCh2Meeting.tsx` | Tranh `ch2-night-road.png` + VO `ch2-2-2-night-and-truck.m4a` (`0.8–13.15s`). |
| `7` | **Tư liệu parallax 1** (`2.4.1`) | `src/components/SceneCh2ParallaxDocs.tsx` | Cuộn nội bộ parallax lần lượt 2 ảnh: `A03` san lấp hố bom → `A02` họp bàn bảo vệ Truông Bồn. |
| `8` | **Xe tải sa lầy & Zoom bánh xe** (`2.5`) | `src/components/SceneCh2Meeting.tsx` | Xe tải trượt từ phải sang trái rồi dừng, zoom cận cảnh bánh xe lún bùn + VO `ch2-2-2-night-and-truck.m4a` (`13.15s–hết`). |
| `9` | **Thoại kêu gọi** (`2.5.1`) | `src/components/SceneCh2Meeting.tsx` | 2 bóng thoại so le (cậu lái xe Minh & o An) kèm chú thích người nói. |
| `10` | **Hợp sức đẩy xe** (`2.5.2`) | `src/components/SceneCh2Meeting.tsx` | Minh họa An & đồng đội xúm lại đẩy xe rung nhẹ rồi tiến lên + chữ *"MỘT – HAI – BA – DÔ!"* sáng lần lượt + VO `ch2-2-3-push-truck.m4a`. |
| `11` | **Thoại làm quen An & Minh** (`2.5.3`) | `src/components/SceneCh2Meeting.tsx` | 3 bóng thoại so le trên nền giấy vàng kem + VO `ch2-2-4-an-name.m4a`. |
| `12` | **Những chuyến xe sau đó** (`2.5.4`) | `src/components/SceneCh2ParallaxDocs.tsx` | Cuộn nội bộ chia 2 cột: phải neo tự sự sticky + VO `ch2-2-4-minh-kept-word.m4a`, trái cuộn parallax ảnh đoàn xe `A09` & `A12`. |
| `13` | **Minh trao chiếc lược nhôm** (`2.6`) | `src/components/SceneCh2CombAndPostbox.tsx` | Tranh `ch2-comb-scene.png` + tự sự mở đầu + VO `ch2-2-5-comb-intro.m4a`. |
| `14` | **Cận cảnh chiếc lược** (`2.6.1`) | `src/components/SceneCh2CombAndPostbox.tsx` | Phóng to chính giữa màn hình vào chiếc lược nhôm làm từ xác máy bay. |
| `15` | **Thoại trêu & Cất lược** (`2.6.2`) | `src/components/SceneCh2CombAndPostbox.tsx` | 2 bóng thoại Minh – An (`ch2-2-5-an-tease.m4a`) + tự sự cất lược vào túi áo (`ch2-2-5-comb-pocket.m4a`). |
| `16` | **Dây ảnh kỷ vật** (`2.6.3`) | `src/components/SceneCh2Clothesline.tsx` | Cuộn nội bộ trượt ngang phải → trái 4 ảnh kỷ vật TNXP treo trên dây (`CH2_GALLERY_2_CARDS`). |
| `17` | **Hốc đá bên bụi mua** (`2.7`) | `src/components/SceneCh2CombAndPostbox.tsx` | Hốc đá rõ dần + lá thư trượt vào trong hốc đá + VO `ch2-2-6-postbox-intro.m4a`. |
| `18` | **Bưu điện riêng & Lời kết Chương 2** (`2.7.1`) | `src/components/SceneCh2CombAndPostbox.tsx` | 3 bóng thoại + khung lời kết Chương 2 + huy hiệu **`BƯU ĐIỆN RIÊNG`** (`ch2-2-6-an-postbox.m4a`, `ch2-2-6-no-stamp.m4a`, `ch2-2-7-closing.m4a`) → *Dip to Black* sang `19`. |

#### Chương 3 — *Những lá thư dưới ánh đèn pin* (`19..31`)

| Index | Phân cảnh | Nguồn / File | Cơ chế, Minh họa & Giọng đọc |
| :---: | :--- | :--- | :--- |
| `19` | **Mở đầu Chương 3** (`387:57`) | `src/components/SceneCh3Hero.tsx` | Cuộn nội bộ: 4 mảnh thư chụm giữa rồi bung dạt ra bốn phía khi cuộn, tiêu đề *"Những lá thư / dưới ánh đèn pin"* hiện gọn đúng **2 dòng** trong luồng đèn pin. |
| `20` | **Bưu điện hốc đá** (`3.1.1`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + VO `ch3-3-1-1.m4a`. |
| `21` | **Tư liệu TNXP** (`3.1.2`) | `src/components/SceneCh3DailyLife.tsx` | Cuộn nội bộ parallax 4 ảnh VnExpress 2018 xuất hiện **lần lượt từng bức một** (`1/4 → 4/4`). |
| `22` | **Cuộc sống trong lán** (`3.2.1`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + VO `ch3-3-2-1-and-3-2-3-lead.m4a`. |
| `23` | **Sinh hoạt lán nghỉ** (`3.2.2`) | `src/components/SceneCh3DailyLife.tsx` | Tranh màu nước tối giản `ch3-3-2-2-barracks.jpg` + **Scale in** mở rộng khung hình. |
| `24` | **Chiếc lược & Tiếng cười** (`3.2.3`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + 4 nhịp nối tiếp: đọc dẫn → bóng thoại PNG co gọn vừa chữ (chờ VO đọc xong mới hiện) → đáp `ch3-3-2-3-an-no-ai.m4a` → kết `ch3-3-2-3-outro.m4a`. |
| `25` | **Thư liệt sĩ Võ Thị Tần** (`3.3`) | `src/components/SceneCh3DailyLife.tsx` | Dissolve + ảnh hiện vật Bảo tàng Ngã ba Đồng Lộc (*Tư liệu lịch sử xác thực*). |
| `26` | **Viết thư trong hầm** (`3.4.1`) | `src/components/SceneCh3Letters.tsx` | Tranh màu nước `ch3-3-4-1-bunker-writing.jpg` + VO `ch3-3-4-1.m4a`; hiện hết chữ mới hiện nút **Đọc thư** mở thẳng thư An + SFX sột soạt (`sfx-letter-open.mp3`). |
| `27` | **Những chuyện kể trong thư** (`3.4.2`) | `src/components/SceneCh3Letters.tsx` | Tranh gốc Figma `ch3-scene-3-4-2-bg.png` + VO `ch3-3-4-2.m4a`; hiện hết chữ mới hiện nút **Đọc thư** mở thẳng thư Minh (`ch3-3-4-2-letter.m4a` / **Chữ in dễ đọc**) + SFX sột soạt. |
| `28` | **Lời hẹn hòa bình** (`3.5.1`) | `src/components/SceneCh3Longing.tsx` | Tranh màu nước `ch3-3-5-1-letter-hoamua.jpg` + dissolve + câu đáp đồng bộ `ch3-3-5-and-3-6.m4a`. |
| `29` | **Ép cánh hoa mua** (`3.5.2`) | `src/components/SceneCh3Longing.tsx` | Dissolve + VO `ch3-3-5-and-3-6.m4a`. |
| `30` | **Những tuần mưa lũ** (`3.6.1`) | `src/components/SceneCh3Longing.tsx` | Dissolve + 2 đoạn nối tiếp đồng bộ `ch3-3-5-and-3-6.m4a` + `ch3-3-6-2-rain.m4a`. |
| `31` | **Hốc đá trống dưới mưa** (`3.6.2`) | `src/components/SceneCh3Longing.tsx` | Tranh màu nước `ch3-3-6-2-empty-postbox.jpg` + mưa mờ + VO `ch3-3-6-2-rain.m4a` → *Dip to Black* sang `32`. |

#### Chương 4 — *Ngày 30/10 & 31/10/1968* (`32..45`)

| Index | Phân cảnh | Nguồn / File | Cơ chế, Minh họa & Giọng đọc |
| :---: | :--- | :--- | :--- |
| `32` | **Ngày 30/10/1968** (`4.0`) | `src/components/SceneOpening.tsx` | Cuộn nội bộ: hiện hết chữ (gồm tự sự VO `ch4-4-0.m4a`) trước rồi cuộn mới parallax hiện ảnh tư liệu TNXP (nếu cuộn sớm sẽ tự hoàn tất chữ ngay). |
| `33, 34, 35` | **Bữa cơm trong lán nghỉ** (`4.1.1`) | `src/components/SceneMealDialogue.tsx` | Khung hình 1440:816 cố định; 3 nhịp cuộn đổi bóng thoại + VO `ch4-4-1-1-beat2.m4a` (nhịp `34`) & `ch4-4-1-1-beat3.m4a` (nhịp `35`). |
| `36` | **Căn hầm trú ẩn — Tự sự** (`4.2.1`) | `src/components/SceneBunkerLetter.tsx` | Tự sự An viết thư cuối dưới ánh đèn pin + VO `ch4-4-2-1.m4a`. |
| `37` | **Căn hầm tối & Thư tay** (`4.2.1`) | `src/components/SceneBunkerLetter.tsx` | Nền `#252F27` rọi đèn pin theo chuột. Bấm trang sổ nghiêng `-7.14deg` phát `sfx-letter-open.mp3` & mở `<dialog>` **Thư tay** soi đèn pin + VO `ch4-4-2-1-letter.m4a` (**nhấp đúp** / **giữ `420ms`** bật sáng cả trang; **chạm ngoài** hoặc **`Esc`** đóng). |
| `38` | **Hốc đá gửi thư** (`4.2.2`) | `src/components/SceneRockPostbox.tsx` | Tranh màu nước tối giản `scene-4-2-postbox.jpg?v=watercolor2` + Ken Burns nhẹ + lời dẫn đáy. |
| `39` | **Ngày 31/10/1968** (`4.3.1 → 4.3.2`) | `src/components/SceneOct31Sequence.tsx` | Hiện dần tiêu đề (`--font-title-signature`) trên nền giấy sáng rồi **tự chuyển** sang `40`. |
| `40` | **Trận bom B-52** (`4.3.3`) | `src/components/SceneOct31Sequence.tsx` | Tắt nhạc nền, phát `public/assets/video/video-nem-bom.mp4` (ảnh dự phòng `scene-4-3-bombing.png`). Hết video **tự chuyển** sang `41`. |
| `41` | **Khói bụi nuốt chửng hốc đá** (`S08.5`) | `src/components/SceneOct31Sequence.tsx` | Giữ im nhạc nền, tranh màu nước tối giản `scene-4-3-smoke-postbox.jpg?v=watercolor2` + rung nhẹ + khói trôi (`4.5s`) rồi **tự chuyển** sang `42`. |
| `42` | **Màn hình đen im lặng** (`4.3.4`) | `src/components/SceneOct31Sequence.tsx` | Giữ im nhạc nền, hòa tan chậm `5s ease-out` về `#000` + **đủ `3s` im lặng tuyệt đối** (`8000ms`) rồi **tự chuyển** sang `43`. |
| `43` | **Minh quay lại bên gốc cây mua** (`S10`) | `src/components/SceneAftermath.tsx` | Tranh màu nước `scene-4-4-minh-returns.jpg?v=watercolor2` + VO `ch4-s10-s11.m4a` (`0.8–37.9s`), tự sự ở đáy & câu `“Em đợi anh.”` phóng to chính giữa màn hình. |
| `44` | **Chiếc lược bạc dưới đất đỏ** (`S11`) | `src/components/SceneAftermath.tsx` | Tranh màu nước `scene-4-5-comb-soil.jpg?v=watercolor2` + ánh lấp lánh + VO `38.0s–hết`, câu mở ở đáy & đoạn *"O An và đồng đội..."* phóng to chính giữa màn hình. |
| `45` | **Tưởng niệm 13 liệt sĩ & Bà Trần Thị Thông** (`4.4`) | `src/components/SceneMemorial.tsx` | Cuộn nội bộ: tự sự, 2 ảnh tư liệu (`mix-blend-mode: multiply`), ghi chú ranh giới hư cấu/sự thật & nguồn tham khảo. |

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
