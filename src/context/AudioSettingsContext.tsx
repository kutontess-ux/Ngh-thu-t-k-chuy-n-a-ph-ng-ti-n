import { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface AudioSettingsContextValue {
  isMuted: boolean;
  toggleMuted: () => void;
  isAutoplayBlocked: boolean;
  reportAutoplayBlocked: () => void;
  clearAutoplayBlocked: () => void;
  unlockRevision: number;
}

const AudioSettingsContext = createContext<AudioSettingsContextValue | null>(null);

export function AudioSettingsProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const [isAutoplayBlocked, setIsAutoplayBlocked] = useState(false);
  const [unlockRevision, setUnlockRevision] = useState(0);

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
        isMuted,
        toggleMuted,
        isAutoplayBlocked,
        reportAutoplayBlocked,
        clearAutoplayBlocked,
        unlockRevision,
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
