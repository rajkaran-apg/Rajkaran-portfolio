import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

export type SoundEffect =
  | 'click'
  | 'nav'
  | 'hover'
  | 'boot'
  | 'unlock'
  | 'denied'
  | 'protocol';

interface SoundContextValue {
  enabled: boolean;
  toggleSound: () => void;
  play: (effect: SoundEffect) => void;
}

const SOUND_STORAGE_KEY = 'rajkaran_dossier_sfx';

const SoundContext = createContext<SoundContextValue | null>(null);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Strictly OFF by default per brief requirement; persists user choice once toggled.
  const [enabled, setEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SOUND_STORAGE_KEY) === 'on';
    } catch {
      return false;
    }
  });

  const audioCtxRef = useRef<AudioContext | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctor();
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const synthesize = useCallback(
    (effect: SoundEffect, force = false) => {
      if (!enabled && !force) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      const tone = (
        freqStart: number,
        freqEnd: number,
        duration: number,
        type: OscillatorType,
        peakGain: number,
        delay = 0
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now + delay);
        if (freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + delay + duration);
        }
        gain.gain.setValueAtTime(0.0001, now + delay);
        gain.gain.linearRampToValueAtTime(peakGain, now + delay + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + duration + 0.01);
      };

      switch (effect) {
        case 'click':
          tone(720, 420, 0.045, 'triangle', 0.05);
          break;
        case 'hover':
          tone(980, 1120, 0.025, 'sine', 0.018);
          break;
        case 'nav':
          tone(480, 680, 0.06, 'sine', 0.04);
          tone(840, 840, 0.04, 'triangle', 0.025, 0.035);
          break;
        case 'boot':
          tone(280, 560, 0.14, 'sine', 0.045);
          tone(760, 1020, 0.12, 'triangle', 0.03, 0.08);
          break;
        case 'unlock':
          tone(520, 780, 0.08, 'triangle', 0.05);
          tone(780, 1170, 0.12, 'sine', 0.045, 0.07);
          break;
        case 'denied':
          tone(220, 140, 0.12, 'sawtooth', 0.035);
          tone(180, 120, 0.12, 'sawtooth', 0.03, 0.11);
          break;
        case 'protocol':
          tone(340, 680, 0.09, 'triangle', 0.045);
          tone(680, 920, 0.1, 'sine', 0.04, 0.06);
          tone(1140, 1280, 0.12, 'sine', 0.03, 0.13);
          break;
      }
    },
    [enabled, ensureContext]
  );

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignore storage error
      }
      if (next) {
        // Unlock AudioContext directly inside user click/tap gesture (critical for mobile browsers)
        synthesize('unlock', true);
      }
      return next;
    });
  }, [synthesize]);

  const play = useCallback(
    (effect: SoundEffect) => {
      synthesize(effect, false);
    },
    [synthesize]
  );

  return (
    <SoundContext.Provider value={{ enabled, toggleSound, play }}>
      {children}
    </SoundContext.Provider>
  );
};

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used within SoundProvider');
  return ctx;
}
