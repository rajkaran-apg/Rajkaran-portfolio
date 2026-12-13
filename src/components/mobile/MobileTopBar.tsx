import React from 'react';
import { Volume2, VolumeX, Terminal } from 'lucide-react';
import portraitImg from '../../assets/rajkaran-portrait.jpg';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

interface MobileTopBarProps {
  onOpenSecret: () => void;
  onJumpTop: () => void;
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({ onOpenSecret, onJumpTop }) => {
  const { lang, toggleLang, t } = useLanguage();
  const { enabled: soundEnabled, toggleSound, play } = useSound();

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#ECE8E1]/10 bg-[#080A0D]/92 px-3.5 backdrop-blur-md">
      {/* Left Agent Mini-Badge */}
      <button
        type="button"
        onClick={() => {
          play('nav');
          onJumpTop();
        }}
        className="flex min-w-0 items-center gap-2.5 text-left"
      >
        <div className="clip-tactical-sm h-8 w-8 shrink-0 overflow-hidden border border-[#FF4655]/60">
          <img
            src={portraitImg}
            alt="Rajkaran"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-display text-base font-bold tracking-wider text-[#ECE8E1]">
              RAJKARAN
            </span>
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#22C55E]" />
          </div>
          <p className="truncate font-mono-tech text-[9px] tracking-[0.14em] text-[#9AA4B2]">
            FULL STACK DEV
          </p>
        </div>
      </button>

      {/* Right Touch Utility Controls */}
      <div className="flex shrink-0 items-center gap-1.5">
        {/* Touch Easter Egg Trigger */}
        <button
          type="button"
          onClick={() => {
            play('protocol');
            onOpenSecret();
          }}
          aria-label={t.controls.protocolHintMobile}
          className="inline-flex h-9 items-center gap-1 border border-[#FF4655]/35 bg-[#FF4655]/10 px-2 font-mono-tech text-[10px] font-semibold text-[#FF4655] active:scale-95"
        >
          <Terminal className="h-3 w-3" />
          <span className="hidden min-[380px]:inline">SYS.L4</span>
        </button>

        {/* Bilingual Pill */}
        <button
          type="button"
          onClick={() => {
            play('click');
            toggleLang();
          }}
          aria-label="Switch Language"
          className="inline-flex h-9 items-center justify-center border border-[#ECE8E1]/15 bg-[#151A22] px-2.5 font-mono-tech text-[10px] font-bold text-[#ECE8E1] active:scale-95"
        >
          {lang === 'en' ? 'हिंदी' : 'EN'}
        </button>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? t.controls.soundOn : t.controls.soundOff}
          className={`inline-flex h-9 w-9 items-center justify-center border active:scale-95 ${
            soundEnabled
              ? 'border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E]'
              : 'border-[#ECE8E1]/15 bg-[#151A22] text-[#9AA4B2]'
          }`}
        >
          {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
};
