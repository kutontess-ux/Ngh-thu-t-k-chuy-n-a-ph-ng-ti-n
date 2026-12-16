# HANDOFF.MD — TÓM TẮT DỰ ÁN ĐỂ CHUYỂN SANG MÁY KHÁC

> **Tên dự án:** *Những bức thư không dấu bưu điện* — Website Storytelling (Chương 4: Ngày 30/10 & 31/10/1968 tại Truông Bồn)  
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
3. Mở đường dẫn hiển thị trên terminal (mặc định `http://localhost:5173/`) để xem website.
4. Các lệnh kiểm tra khác:
   - Kiểm tra lỗi TypeScript: `npm run typecheck`
   - Build bản production (`dist/`): `npm run build`
   - Xem thử bản build production: `npm run preview`

---

## 2. Trạng thái hiện tại của Website

### Kiến trúc trải nghiệm (Cinema Deck toàn màn hình)
- Website chạy trong khung cố định `100vw × 100svh` theo kiểu **xem phim điện ảnh** (không phải trang web cuộn dọc thông thường).
- **Thao tác cuộn chuột / vuốt màn hình / phím `↑` `↓` (`Space`, `PageUp`, `PageDown`)** dùng để **kích hoạt chuyển cảnh tại chỗ** (*Cross-dissolve*, *Smart Animate* tại chỗ, *Dissolve chậm 5s* về màn đen).
- **Riêng 2 frame dài** (`0`: Mở đầu `Ngày 30/10/1968` và `13`: `Tưởng niệm 13 liệt sĩ & Bà Trần Thị Thông`) cho phép **cuộn nhẹ bên trong** để đọc hết nội dung và xem ảnh, chạm đáy/đỉnh rồi cuộn thêm 1 nhịp mới chuyển cảnh.
- **Giao diện tối giản (ẩn hết nút bấm thừa):** Chỉ hiển thị **thanh tiến độ `3px` trên cùng** và **thanh chấm dọc bên phải** (`10` mốc điều hướng, hover hiện tên cảnh trên Desktop, click nhảy thẳng tới từng cảnh).

### Bản đồ 14 trạng thái phân cảnh Chương 4 (`0..13`)

| Index | Phân cảnh | Nguồn / File | Cơ chế & Hiệu ứng |
| :---: | :--- | :--- | :--- |
| `0` | **Ngày 30/10/1968** (`0:9`) | `src/components/SceneOpening.tsx` | Cuộn nhẹ bên trong: tiêu đề, đoạn văn, ảnh tư liệu TNXP (`mix-blend-mode: multiply`). |
| `1, 2, 3` | **Bữa cơm trong lán nghỉ** (`4.1.1`) | `src/components/SceneMealDialogue.tsx` | Giữ cố định khung hình 1440:816; 3 nhịp cuộn đổi bóng thoại tại chỗ (*Smart Animate*). |
| `4` | **Căn hầm trú ẩn — Tự sự** (`4.2.1`) | `src/components/SceneBunkerLetter.tsx` | Văn bản giới thiệu An viết thư cuối dưới ánh đèn pin. |
| `5` | **Căn hầm tối & Thư tay** (`4.2.1` + `0:190`) | `src/components/SceneBunkerLetter.tsx` | Nền `#252F27` rọi đèn pin theo chuột. Bấm trang sổ nghiêng `-7.14deg` mở `<dialog>` **Thư tay** có **hiệu ứng Soi đèn pin** (kéo chuột/ngón tay để soi; **nhấp đúp** hoặc **nhấn giữ `420ms`** để bật/tắt sáng cả trang; **nhấn nền tối ngoài thư** hoặc **`Esc`** để đóng). Bấm nền hầm tối hoặc cuộn để sang cảnh `6`. |
| `6` | **Hốc đá gửi thư** (`4.2.2`) | `src/components/SceneRockPostbox.tsx` | Tranh minh họa 16:9 `scene-4-2-postbox.jpg` + Ken Burns nhẹ + lời dẫn ở đáy. |
| `7` | **Ngày 31/10/1968** (`4.3.1 → 4.3.2`) | `src/components/SceneOct31Sequence.tsx` | Hiện dần tiêu đề (`3s`) trên nền giấy sáng, giữ `1s` rồi **tự chuyển** sang `8`. |
| `8` | **Trận bom B-52** (`4.3.3`) | `src/components/SceneOct31Sequence.tsx` | Phát `public/assets/video/video-nem-bom.mp4` **có âm thanh** (`preload="auto"`, tự bật tiếng khi có tương tác; có ảnh dự phòng `scene-4-3-bombing.png`). Hết video **tự chuyển** sang `9`. |
| `9` | **Khói bụi nuốt chửng hốc đá** (`S08.5`) | `src/components/SceneOct31Sequence.tsx` | Tranh `scene-4-3-smoke-postbox.jpg` + rung nhẹ + khói trôi (`4.5s`) rồi **tự chuyển** sang `10`. |
| `10` | **Màn hình đen im lặng** (`4.3.4`) | `src/components/SceneOct31Sequence.tsx` | Hòa tan chậm `5s ease-out` về `#000` + **đủ `3s` im lặng tuyệt đối** (`8000ms`) rồi **tự chuyển** sang `11`. |
| `11` | **Minh quay lại bên gốc cây mua** (`S10`) | `src/components/SceneAftermath.tsx` | Tranh `scene-4-4-minh-returns.jpg` + lời dẫn khớp câu *"Em đợi anh."* |
| `12` | **Chiếc lược bạc dưới đất đỏ** (`S11`) | `src/components/SceneAftermath.tsx` | Tranh `scene-4-5-comb-soil.jpg` (chiếc lược nhôm có 1 răng cong) + ánh lấp lánh dịu + 2 đoạn chữ hiện chậm nối tiếp. |
| `13` | **Tưởng niệm 13 liệt sĩ & Bà Trần Thị Thông** (`0:199`) | `src/components/SceneMemorial.tsx` | Cuộn nhẹ bên trong: văn bản tưởng niệm, 2 ảnh tư liệu (`mix-blend-mode: multiply`), ghi chú ranh giới hư cấu/sự thật & nguồn tham khảo. |

---

## 3. Cấu trúc thư mục chính

```text
├── context.md                          # Ngữ cảnh đầy đủ từ báo cáo giữa kỳ (32 trang)
├── HANDOFF.md                          # File tóm tắt chuyển máy này
├── index.html                          # Nhúng Google Fonts (Gelasio & Crimson Text)
├── package.json                        # React 19, Vite 6, TypeScript 5.7
├── vite.config.ts
├── public/assets/
│   ├── icons/                          # divider-line.svg, nut-bam.svg (icon gốc Figma)
│   ├── images/
│   │   ├── bg-parchment-dark.jpg       # Nền giấy cũ viền tối
│   │   ├── bg-parchment-light.png      # Nền giấy sáng (31/10/1968)
│   │   ├── scene-4-0-tnxp.png          # Ảnh tư liệu TNXP (4.0)
│   │   ├── char-an.png, char-ban-cua-an.png, prop-bep-an.png, bubble-left.png, bubble-right.png
│   │   ├── scene-4-2-bunker.png        # Ảnh căn hầm tối + cuốn sổ
│   │   ├── letter-handwritten.png      # Ảnh thư tay gốc Figma
│   │   ├── scene-4-2-postbox.jpg       # Tranh Nano Banana: An bỏ thư vào hốc đá (4.2.2)
│   │   ├── scene-4-3-bombing.png       # Ảnh dự phòng trận bom (4.3.3)
│   │   ├── scene-4-3-smoke-postbox.jpg # Tranh Nano Banana: Khói bụi hốc đá (S08.5)
│   │   ├── scene-4-4-minh-returns.jpg  # Tranh Nano Banana: Minh nhặt thư (S10)
│   │   ├── scene-4-5-comb-soil.jpg     # Tranh Nano Banana: Chiếc lược dưới đất đỏ (S11)
│   │   ├── memorial-13-martyrs.png     # Bộ chân dung 13 liệt sĩ
│   │   └── memorial-tran-thi-thong.png # Chân dung Bà Trần Thị Thông
│   └── video/
│       └── video-nem-bom.mp4           # Video trận bom thật (đang dùng ở 4.3.3)
└── src/
    ├── App.tsx                         # Ghép 12 lớp DOM cho 14 trạng thái + thời lượng dissolve
    ├── main.tsx
    ├── hooks/useCinemaNavigation.ts    # Điều phối cuộn, chạm, phím và khóa chống trôi cảnh
    ├── utils/dialogHelpers.ts          # Đóng/mở <dialog> top-layer chuẩn Safari/Firefox/Chrome
    ├── styles/
    │   ├── tokens.css                  # Font, biến màu (--color-bunker-bg: #252f27), nền giấy
    │   ├── motion.css                  # Animation <dialog> & keyframes (Ken Burns, khói, ánh lược)
    │   └── scenes.css                  # Toàn bộ layout 100svh, crop ảnh Figma, rail, soi đèn pin
    └── components/
        ├── CinemaNavRail.tsx           # Thanh tiến độ trên cùng + 10 chấm điều hướng bên phải
        ├── SceneOpening.tsx            # Cảnh 0
        ├── SceneMealDialogue.tsx       # Cảnh 1..3
        ├── SceneBunkerLetter.tsx       # Cảnh 4, 5 + Modal Thư tay soi đèn pin
        ├── SceneRockPostbox.tsx        # Cảnh 6
        ├── SceneOct31Sequence.tsx      # Cảnh 7, 8, 9, 10
        ├── SceneAftermath.tsx          # Cảnh 11, 12
        └── SceneMemorial.tsx           # Cảnh 13
```

---

## 4. Những việc chưa làm / Có thể làm tiếp trên máy mới

1. **Giọng đọc & Âm thanh đa lớp:**
   - Hiện mới có âm thanh trong `video-nem-bom.mp4` ở cảnh `8` (`4.3.3`).
   - Chưa chèn file giọng đọc (VO), lời thoại tiếng Nghệ cảnh Bữa cơm (`4.1.1`), tiếng sột soạt giấy/đọc thư (`4.2.1`) và nhạc nền piano.
2. **Các chương còn lại của câu chuyện (ngoài Chương 4):**
   - Trong `context.md` có tổng 12 phân cảnh (`S01–S12`); hiện website mới triển khai chi tiết **Chương 4** (tương ứng cao trào `30/10 – 31/10/1968` + `S10–S11` + phần Tưởng niệm `13 liệt sĩ`). Các phần đầu (`S01–S07`: cựu chiến binh mở sổ thời bình, tháng 7/1968 đẩy xe sa hố bom, tặng lược, hốc đá tháng 8–10, tuần mưa lũ) và phần kết (`S12`: khép sổ thời bình) chưa dựng giao diện.

---

## 5. Lưu ý kỹ thuật khi chỉnh sửa tiếp

- **6 ảnh đang crop từ file Figma gốc:** `char-an.png`, `char-ban-cua-an.png`, `prop-bep-an.png`, `bubble-left.png`, `bubble-right.png` và `letter-handwritten.png` có lề trống thừa trong ảnh gốc nên `src/styles/scenes.css` đang phóng to/dịch `%` để cắt đúng vùng nhìn. Nếu thay bằng ảnh mới đã cắt gọn sát viền, cần chỉnh lại CSS `img` của phần tử đó về `inset: 0; width: 100%; height: 100%; object-fit: contain;`.
- **Trình duyệt chặn Autoplay có tiếng:** Trên các trình duyệt mới, nếu người dùng chỉ lăn chuột từ đầu đến cảnh `8` mà chưa từng click/chạm/nhấn phím nào trên trang, video `video-nem-bom.mp4` sẽ tự lùi về phát tắt tiếng và chỉ mở tiếng khi người dùng chạm/click. (Nếu người dùng đã click mở Thư tay ở cảnh `5` hoặc bấm chấm điều hướng, video ở cảnh `8` sẽ phát có tiếng bình thường.)
- **Khi đổi tên/thêm cảnh mới:** Nhớ cập nhật đồng bộ `TOTAL_SCENES` trong `src/hooks/useCinemaNavigation.ts`, `MILESTONES` trong `src/components/CinemaNavRail.tsx` và hàm `getLayerForScene` trong `src/App.tsx`.
