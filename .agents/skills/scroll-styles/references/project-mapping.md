# Bản đồ Áp dụng Scroll Styles vào Dự án

Tài liệu này ánh xạ **8 Scroll Styles** sang:
1. Các cảnh **Chương 4** đã triển khai (`src/components/*`, index `0..13`).
2. Các phân cảnh còn lại trong `context.md` (`S01–S07`, `S12`, và **Khu vực Tư liệu Lịch sử**).

---

## 1. Nâng cấp các cảnh Chương 4 hiện có (`0..13`)

| Index | Component hiện tại | Kỹ thuật phù hợp | Cách áp dụng cụ thể (giữ nguyên tinh thần điện ảnh) |
| :---: | :--- | :--- | :--- |
| `0` | `SceneOpening.tsx` *(cuộn dọc)* | **01 Fade up**<br>**05 Scale in**<br>**08 Progress bar** | • Tiêu đề `Ngày 30/10/1968` + đoạn văn tự sự dùng `.scroll-fade-up`.<br>• Ảnh tư liệu `scene-4-0-tnxp.png` dùng `.scroll-scale-in` mở rộng nhẹ khi vào tâm khung.<br>• Gửi tỷ lệ cuộn nội bộ lên `CinemaNavRail` để thanh tiến độ chạy mượt. |
| `1..3` | `SceneMealDialogue.tsx` *(cố định)* | **03 Sticky** *(tham chiếu)*<br>**02 Parallax** *(pointer)* | • Đã dùng cơ chế ghim khung `1440:816` đổi 3 nhịp thoại tại chỗ.<br>• Có thể thêm độ sâu pointer rất nhẹ (±6px đến ±10px) giữa lớp `char-ban-cua-an`, `prop-bep-an`, `char-an`. |
| `4` | `SceneBunkerText.tsx` *(cố định)* | **06 Text reveal** | • Chiếu sáng từng từ theo nhịp đọc chậm (timer ~3.5s) để dẫn người đọc vào không khí tĩnh lặng trước khi mở đèn pin. |
| `5` | `SceneBunkerLetter.tsx` *(cố định)* | *(Giữ nguyên)* | • **Không thêm scroll effect** làm nhiễu thao tác rê đèn pin và `<dialog>` top-layer. |
| `6` | `SceneRockPostbox.tsx` *(cố định)* | **02 Parallax** *(pointer)* | • Tách lớp nhẹ hoặc pointer-depth nhẹ kết hợp Ken Burns có sẵn. |
| `7..10` | `SceneOct31Sequence.tsx` *(tự chạy)* | *(Giữ nguyên)* | • **Tuyệt đối không can thiệp** nhịp 3s tiêu đề → video trận bom → khói → **5s hòa tan + 3s im lặng tuyệt đối**. |
| `11` | `SceneAftermath.tsx` (`SceneMinhReturns`) | **06 Text reveal** | • Nhấn mạnh câu kết *"Em đợi anh."* / dấu chấm lửng dừng lại cuối dòng. |
| `12` | `SceneAftermath.tsx` (`SceneCombInSoil`) | **02 Parallax** *(pointer)* | • Giữ ánh lấp lánh chiếc lược (`comb-silver-glint`) và 2 đoạn chữ hiện nối tiếp. |
| `13` | `SceneMemorial.tsx` *(cuộn dọc)* | **01 Fade up**<br>**05 Scale in**<br>**07 Stagger** | • Ảnh `memorial-13-martyrs.png` & `memorial-tran-thi-thong.png` dùng **05 Scale in** trang nghiêm.<br>• Danh sách `.editorial-sources` và khối thông tin dùng **07 Stagger** chậm, tiết chế. |
| `All` | `CinemaNavRail.tsx` | **08 Progress bar** | • Kết hợp `activeIndex` + `subProgress` (từ cảnh `0` và `13`) để thanh tiến độ `3px` trên cùng mượt liên tục. |

---

## 2. Thiết kế các phân cảnh còn thiếu (`S01–S07`, `S12`, Tư liệu Lịch sử)

Đối chiếu trực tiếp với `context.md` (mục 6 & mục 7.5) và `HANDOFF.md` (mục 4):

| Phân cảnh | Tên cảnh trong `context.md` | Kỹ thuật ưu tiên | Đặc tả trải nghiệm đề xuất |
| :--- | :--- | :--- | :--- |
| **`S01`** | Cuốn sổ cũ trên bàn gỗ mộc | **05 Scale in**<br>**07 Stagger**<br>**06 Text reveal** | Cuốn sổ sờn rách mở rộng theo thao tác cuộn; các mẩu giấy gấp tư rơi ra theo nhịp **Stagger**; lời dẫn *"Nắng Nghệ An bây giờ hiền lắm..."* sáng dần từng từ. |
| **`S02`** | Tháng Bảy 1968 ở Truông Bồn | **02 Parallax** *(đa lớp)* | **Khớp trực tiếp đặc tả `context.md`:** Tách 3 lớp tốc độ khác nhau khi cuộn — lớp xa (rừng thông đêm), lớp giữa (khói bụi & ánh pháo sáng), lớp gần (tiểu đội TNXP san lấp hố bom). |
| **`S03`** | Chiếc xe tải sa hố bom | **03 Sticky** | Ghim cố định khung dốc cao Truông Bồn; mỗi nhịp cuộn đổi bóng thoại Minh ↔ An và hiệu ứng xe chồm qua hố bom (*"Một, hai, ba... dô!"*). |
| **`S04–S05`** | Chiếc lược bạc & "Bưu điện" hốc đá | **03 Sticky**<br>**04 Horizontal scroll** | Ghim cùng góc cây mua già để chuyển nhịp ngày/đêm; dùng **Horizontal scroll** cho chuỗi lá thư trao tay qua hốc đá từ tháng 8 đến tháng 10/1968. |
| **`S06`** | Thư dưới ánh đèn pin che mũ tai bèo | **06 Text reveal** | Kết hợp tương tác lật giấy viết tay mực tím ↔ bản chữ in với **Text reveal** cho trích đoạn thư Minh về con đường thời bình. |
| **`S07`** | Những tuần mưa lũ tắc đường | **01 Fade up**<br>**02 Parallax** | Nhịp cuộn trì nặng, chậm rãi; lớp mưa rừng trôi theo Parallax nhẹ; nội dung An cắn bút viết thư lạc quan trồi lên từ tốn. |
| **`S12`** | Khép cuốn sổ bên con đường rực nắng | **05 Scale in**<br>**06 Text reveal** | Khung hình con đường nhựa Truông Bồn thời bình + hoa mua tím mở rộng **Scale in** toàn màn hình, chuyển tông nắng vàng mật ong và hiện lời kết *"mối tình không địa chỉ"*. |
| **Archive** | Khu vực Khám phá Tư liệu Lịch sử | **04 Horizontal scroll**<br>**07 Stagger** | Dòng thời gian / thư viện ảnh tư liệu thật (có chú thích nguồn, năm, bối cảnh) trượt ngang; 6 hình tượng biểu tượng & tài liệu tham khảo vào khung theo **Stagger**. |
