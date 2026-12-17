import { assetUrl } from './assetUrl';

export function playLetterRustleSfx(isMuted: boolean): void {
  if (isMuted) return;
  try {
    const audio = new Audio(assetUrl('assets/audio/sfx-letter-open.mp3'));
    audio.volume = 0.65;
    void audio.play().catch(() => {
      // Ignore autoplay rejection
    });
  } catch {
    // Ignore audio errors
  }
}
