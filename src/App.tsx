import React, { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { SoundProvider, useSound } from './context/SoundContext';
import { useIsDesktop } from './hooks/usePlatformMode';
import { TacticalBootSequence } from './components/shared/TacticalBootSequence';
import { SecretProtocolModal } from './components/shared/SecretProtocolModal';

const DesktopExperience = lazy(() =>
  import('./components/desktop/DesktopExperience').then((m) => ({ default: m.DesktopExperience }))
);
const MobileExperience = lazy(() =>
  import('./components/mobile/MobileExperience').then((m) => ({ default: m.MobileExperience }))
);

const BOOT_SESSION_KEY = 'rajkaran_boot_seen';

const PortfolioShell: React.FC = () => {
  const isDesktop = useIsDesktop(1024);
  const { play } = useSound();

  const [bootComplete, setBootComplete] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(BOOT_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [secretOpen, setSecretOpen] = useState(false);

  const handleBootComplete = () => {
    setBootComplete(true);
    try {
      sessionStorage.setItem(BOOT_SESSION_KEY, '1');
    } catch {
      // Ignore storage error
    }
  };

  // Desktop-only keyboard Easter egg ('X' key) — ignores inputs, textareas, modifiers
  useEffect(() => {
    if (!isDesktop) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const active = document.activeElement as HTMLElement | null;
      const tag = active?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        active?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        play('protocol');
        setSecretOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDesktop, play]);

  return (
    <>
      {!bootComplete && (
        <TacticalBootSequence isDesktop={isDesktop} onComplete={handleBootComplete} />
      )}

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#080A0D] font-mono-tech text-xs tracking-[0.2em] text-[#9AA4B2]">
            LOADING INTERFACE...
          </div>
        }
      >
        {isDesktop ? (
          <DesktopExperience onOpenSecret={() => setSecretOpen(true)} />
        ) : (
          <MobileExperience onOpenSecret={() => setSecretOpen(true)} />
        )}
      </Suspense>

      <SecretProtocolModal
        open={secretOpen}
        isDesktop={isDesktop}
        onClose={() => setSecretOpen(false)}
      />
    </>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <SoundProvider>
          <PortfolioShell />
        </SoundProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
