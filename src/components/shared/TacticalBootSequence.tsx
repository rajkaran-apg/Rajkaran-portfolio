import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, SkipForward } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { usePrefersReducedMotion } from '../../hooks/usePlatformMode';

interface TacticalBootSequenceProps {
  isDesktop: boolean;
  onComplete: () => void;
}

export const TacticalBootSequence: React.FC<TacticalBootSequenceProps> = ({
  isDesktop,
  onComplete,
}) => {
  const { t } = useLanguage();
  const { play } = useSound();
  const reducedMotion = usePrefersReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [granted, setGranted] = useState(false);

  const handleSkip = () => {
    play('click');
    onComplete();
  };

  useEffect(() => {
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => {
        onComplete();
      }, 280);
      return () => window.clearTimeout(quickTimer);
    }

    const totalSteps = t.boot.steps.length;
    const intervalMs = isDesktop ? 420 : 360;

    const timers: number[] = [];
    for (let i = 1; i < totalSteps; i++) {
      timers.push(
        window.setTimeout(() => {
          setStepIndex(i);
        }, i * intervalMs)
      );
    }

    timers.push(
      window.setTimeout(() => {
        setGranted(true);
        play('boot');
      }, totalSteps * intervalMs)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, totalSteps * intervalMs + 680)
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDesktop, onComplete, play, reducedMotion, t.boot.steps.length]);

  const progress = granted
    ? 100
    : Math.min(92, Math.round(((stepIndex + 1) / t.boot.steps.length) * 88));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.35 } }}
        className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#080A0D] p-5 sm:p-10"
        role="status"
        aria-live="polite"
        aria-label="System Initialization"
      >
        {/* Subtle tactical grid & red scan line */}
        <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-70" />
        {!reducedMotion && (
          <motion.div
            initial={{ y: '-10vh' }}
            animate={{ y: '110vh' }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF4655] to-transparent opacity-70"
          />
        )}

        {/* Top HUD Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#ECE8E1]/10 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 bg-[#FF4655]" />
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#9AA4B2]">
              RAJKARAN // BOOTLOADER v2.4
            </span>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="clip-tactical-sm inline-flex items-center gap-1.5 border border-[#ECE8E1]/20 bg-[#151A22] px-3 py-1.5 font-mono-tech text-[11px] font-medium tracking-wider text-[#ECE8E1] transition hover:border-[#FF4655] hover:text-[#FF4655]"
          >
            <SkipForward className="h-3.5 w-3.5" />
            <span>{t.controls.skipBoot}</span>
            {isDesktop && <span className="text-[#636E7B]">[ESC]</span>}
          </button>
        </div>

        {/* Center Terminal Readout */}
        <div className="relative z-10 mx-auto w-full max-w-2xl">
          <div className="clip-tactical border border-[#ECE8E1]/12 bg-[#0F1318]/95 p-5 sm:p-8">
            <div className="mb-5 flex items-center justify-between font-mono-tech text-[11px] text-[#636E7B]">
              <span>SEC-CHANNEL // TLS_HANDSHAKE</span>
              <span className="text-[#FF4655]">{progress}%</span>
            </div>

            <div className="space-y-2.5 font-mono-tech text-xs sm:text-sm">
              {t.boot.steps.slice(0, stepIndex + 1).map((line, idx) => {
                const isActive = idx === stepIndex && !granted;
                return (
                  <motion.div
                    key={line}
                    initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-2.5"
                  >
                    <span className={isActive ? 'text-[#FF4655]' : 'text-[#22C55E]'}>
                      {isActive ? '>' : '✓'}
                    </span>
                    <span
                      className={
                        isActive
                          ? 'animate-hud-glitch text-[#ECE8E1]'
                          : 'text-[#9AA4B2]'
                      }
                    >
                      {line}
                    </span>
                  </motion.div>
                );
              })}

              {granted && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 flex items-center gap-2.5 border-t border-[#ECE8E1]/10 pt-4 text-sm font-bold tracking-wider text-[#22C55E] sm:text-base"
                >
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                  <span>{t.boot.granted}</span>
                </motion.div>
              )}
            </div>

            {/* Tactical Progress Bar */}
            <div className="mt-6 h-1.5 w-full overflow-hidden bg-[#1D2430]">
              <motion.div
                className="h-full bg-[#FF4655]"
                initial={{ width: '10%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#636E7B]">
          <span>NODE: INDORE // IN</span>
          <span>{isDesktop ? 'PROFILE: DESKTOP COMMAND' : 'PROFILE: MOBILE TACTICAL'}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
