import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/**
 * Chế độ hiển thị chữ:
 * - 'typewriter': chữ chạy từng ký tự khớp với giọng đọc (mặc định)
 * - 'instant': mỗi câu hiện đủ ngay khi tới lượt (giống hội thoại trong game)
 */
export type TextMode = 'typewriter' | 'instant';

const TEXT_MODE_STORAGE_KEY = 'nbt-text-mode';

function readStoredTextMode(): TextMode {
  try {
    return window.localStorage.getItem(TEXT_MODE_STORAGE_KEY) === 'instant'
      ? 'instant'
      : 'typewriter';
  } catch {
    return 'typewriter';
  }
}

interface AudioSettingsContextValue {
  textMode: TextMode;
  toggleTextMode: () => void;
  isMuted: boolean;
  toggleMuted: () => void;
  isAutoplayBlocked: boolean;
  reportAutoplayBlocked: () => void;
  clearAutoplayBlocked: () => void;
  unlockRevision: number;
  isVoiceoverActive: boolean;
  registerVoiceoverActive: () => () => void;
  previewBgmUrl: string | null;
  previewBgmName: string | null;
  setPreviewBgmFile: (file: File | null) => void;
}

const AudioSettingsContext = createContext<AudioSettingsContextValue | null>(null);

export function AudioSettingsProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const [isAutoplayBlocked, setIsAutoplayBlocked] = useState(false);
  const [unlockRevision, setUnlockRevision] = useState(0);
  const [isVoiceoverActive, setIsVoiceoverActive] = useState(false);
  const activeVoiceoverCountRef = useRef(0);
  const [previewBgmUrl, setPreviewBgmUrl] = useState<string | null>(null);
  const [previewBgmName, setPreviewBgmName] = useState<string | null>(null);
  const previewBgmUrlRef = useRef<string | null>(null);
  const [textMode, setTextMode] = useState<TextMode>(readStoredTextMode);

  const toggleTextMode = useCallback(() => {
    setTextMode((prev) => {
      const next: TextMode = prev === 'instant' ? 'typewriter' : 'instant';
      try {
        window.localStorage.setItem(TEXT_MODE_STORAGE_KEY, next);
      } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage (chế độ ẩn danh...)
      }
      return next;
    });
  }, []);

  const setPreviewBgmFile = useCallback((file: File | null) => {
    if (previewBgmUrlRef.current) {
      URL.revokeObjectURL(previewBgmUrlRef.current);
      previewBgmUrlRef.current = null;
    }

    if (!file) {
      setPreviewBgmUrl(null);
      setPreviewBgmName(null);
      return;
    }

    const url = URL.createObjectURL(file);
    previewBgmUrlRef.current = url;
    setPreviewBgmUrl(url);
    setPreviewBgmName(file.name);
    setIsMuted(false);
    setIsAutoplayBlocked(false);
    setUnlockRevision((r) => r + 1);
  }, []);

  useEffect(() => {
    return () => {
      if (previewBgmUrlRef.current) {
        URL.revokeObjectURL(previewBgmUrlRef.current);
        previewBgmUrlRef.current = null;
      }
    };
  }, []);

  const registerVoiceoverActive = useCallback(() => {
    activeVoiceoverCountRef.current += 1;
    setIsVoiceoverActive(true);
    let released = false;
    return () => {
      if (released) return;
      released = true;
      activeVoiceoverCountRef.current = Math.max(0, activeVoiceoverCountRef.current - 1);
      setIsVoiceoverActive(activeVoiceoverCountRef.current > 0);
    };
  }, []);

  const reportAutoplayBlocked = useCallback(() => {
    setIsAutoplayBlocked(true);
  }, []);

  const clearAutoplayBlocked = useCallback(() => {
    setIsAutoplayBlocked(false);
    setUnlockRevision((r) => r + 1);
  }, []);

  const toggleMuted = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next) {
        setIsAutoplayBlocked(false);
        setUnlockRevision((r) => r + 1);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isAutoplayBlocked) return;

    const handleFirstGesture = () => {
      setIsAutoplayBlocked(false);
      setUnlockRevision((r) => r + 1);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [isAutoplayBlocked]);

  return (
    <AudioSettingsContext.Provider
      value={{
        textMode,
        toggleTextMode,
        isMuted,
        toggleMuted,
        isAutoplayBlocked,
        reportAutoplayBlocked,
        clearAutoplayBlocked,
        unlockRevision,
        isVoiceoverActive,
        registerVoiceoverActive,
        previewBgmUrl,
        previewBgmName,
        setPreviewBgmFile,
      }}
    >
      {children}
    </AudioSettingsContext.Provider>
  );
}

export function useAudioSettings(): AudioSettingsContextValue {
  const ctx = useContext(AudioSettingsContext);
  if (!ctx) {
    throw new Error('useAudioSettings must be used inside AudioSettingsProvider');
  }
  return ctx;
}
