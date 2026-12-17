/**
 * Cấu hình Nhạc nền (Background Music) — chỉ cần chỉnh file này để bật/tắt hoặc thay nhạc.
 *
 * Cách sử dụng nhanh:
 * 1. Bỏ file nhạc nền vào `public/assets/audio/bgm-main.mp3` (hoặc đổi tên file bên dưới).
 * 2. Đổi `enabled: false` thành `enabled: true`.
 * 3. Nếu muốn thay nhạc khác về sau: ghi đè file nhạc mới và tăng `version` lên +1 để xóa cache trình duyệt.
 */
export const BGM_CONFIG = {
  /** Đặt thành `true` sau khi đã có file nhạc trong `public/assets/audio/` */
  enabled: false,

  /** Tăng số này mỗi khi bạn thay file nhạc mới cùng tên để tránh trình duyệt giữ cache cũ */
  version: 1,

  /** Nhạc nền chính (chạy từ Chương 3 đến trước cảnh trận bom Chương 4) */
  mainTrack: 'assets/audio/bgm-main.mp3',

  /**
   * Nhạc nền riêng cho phần Hậu trận bom & Tưởng niệm (từ cảnh 24 S10 trở đi).
   * Để `null` nếu muốn dùng chung 1 bản `mainTrack` cho toàn bộ web.
   */
  memorialTrack: null as string | null,

  /** Âm lượng khi không có giọng đọc (0.0 -> 1.0) */
  normalVolume: 0.28,

  /** Âm lượng khi có giọng đọc đang phát — tự hạ xuống để không át lời thoại */
  duckedVolume: 0.11,

  /** Thời gian chuyển mượt âm lượng (mili-giây) */
  fadeMs: 650,

  /** Các cảnh giữ im lặng hoàn toàn cho nhạc nền: 21 (Trận bom B-52), 22 (Khói bụi), 23 (Màn đen 3s) */
  silentSceneIndices: [21, 22, 23] as readonly number[],

  /** Index bắt đầu chuyển sang nhạc Tưởng niệm (nếu `memorialTrack` khác `null`) */
  memorialStartIndex: 24,
} as const;
