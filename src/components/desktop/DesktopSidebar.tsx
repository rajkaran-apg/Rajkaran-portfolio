import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Terminal, Globe } from 'lucide-react';
import portraitImg from '../../assets/rajkaran-portrait.jpg';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

export interface NavItem {
  id: string;
  code: string;
  label: string;
}

interface DesktopSidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenSecret: () => void;
  navItems: NavItem[];
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeSection,
  onNavigate,
  onOpenSecret,
  navItems,
}) => {
  const { lang, setLang, t } = useLanguage();
  const { enabled: soundEnabled, toggleSound, play } = useSound();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col justify-between border-r border-[#ECE8E1]/10 bg-[#0B0E12]/95 px-5 py-5 backdrop-blur-md">
      {/* SECTION 01: AGENT IDENTITY (Click to return to Command Center) */}
      <div>
        <button
          type="button"
          onClick={() => {
            play('nav');
            onNavigate('command');
          }}
          title={t.sectorNav.returnHomeHint}
          className="clip-tactical group w-full border border-[#ECE8E1]/12 bg-[#11161D] p-3.5 text-left transition hover:border-[#FF4655]/60 focus:outline-none"
        >
          <div className="flex items-center gap-3.5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="clip-tactical-sm relative h-16 w-16 shrink-0 overflow-hidden border border-[#FF4655]/50 bg-[#080A0D]"
            >
              <img
                src={portraitImg}
                alt="Rajkaran — Full Stack Developer"
                className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-[#FF4655]/60"
              />
            </motion.div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#22C55E]">
                  {t.identity.statusOnline}
                </span>
              </div>
              <h1 className="mt-1 truncate font-display text-2xl font-bold tracking-[0.06em] text-[#ECE8E1] transition group-hover:text-[#FF4655]">
                {t.identity.codename}
              </h1>
              <p className="font-mono-tech text-[10px] tracking-[0.06em] text-[#FF4655] uppercase">
                {t.identity.role}
              </p>
            </div>
          </div>

          <p className="mt-3 border-t border-[#ECE8E1]/10 pt-2.5 text-[11px] leading-relaxed text-[#9AA4B2]">
            {t.identity.tagline}
          </p>
        </button>

        {/* Tactical Navigation Rail */}
        <nav aria-label="Primary Tactical Navigation" className="mt-5 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  play('nav');
                  onNavigate(item.id);
                }}
                onMouseEnter={() => play('hover')}
                className={`group relative flex w-full items-center justify-between px-3 py-2 text-left transition ${
                  isActive ? 'text-[#ECE8E1]' : 'text-[#9AA4B2] hover:text-[#ECE8E1]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="clip-tactical-sm absolute inset-0 border-l-2 border-[#FF4655] bg-[#151A22]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <span
                    className={`font-mono-tech text-[10px] ${
                      isActive ? 'text-[#FF4655]' : 'text-[#636E7B] group-hover:text-[#FF4655]'
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="font-tactical text-sm font-bold tracking-[0.1em] uppercase">
                    {item.label}
                  </span>
                </span>
                <span
                  className={`relative z-10 h-1.5 w-1.5 transition ${
                    isActive ? 'bg-[#FF4655]' : 'bg-transparent group-hover:bg-[#ECE8E1]/30'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Dock */}
      <div className="space-y-2.5 border-t border-[#ECE8E1]/10 pt-4">
        {/* Language Protocol Switcher */}
        <div className="flex items-center justify-between border border-[#ECE8E1]/10 bg-[#11161D] px-2.5 py-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#636E7B]">
            <Globe className="h-3.5 w-3.5 text-[#FF4655]" />
            {t.controls.languageLabel}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                play('click');
                setLang('en');
              }}
              className={`px-2 py-0.5 font-mono-tech text-[10px] font-bold transition ${
                lang === 'en' ? 'bg-[#FF4655] text-white' : 'text-[#9AA4B2] hover:text-[#ECE8E1]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => {
                play('click');
                setLang('hi');
              }}
              className={`px-2 py-0.5 font-mono-tech text-[10px] font-bold transition ${
                lang === 'hi' ? 'bg-[#FF4655] text-white' : 'text-[#9AA4B2] hover:text-[#ECE8E1]'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Audio & Secret Protocol Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className={`flex items-center justify-center gap-1.5 border px-2.5 py-2 font-mono-tech text-[10px] font-semibold transition ${
              soundEnabled
                ? 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]'
                : 'border-[#ECE8E1]/12 bg-[#11161D] text-[#9AA4B2] hover:border-[#ECE8E1]/30'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? t.controls.soundOn : t.controls.soundOff}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              play('protocol');
              onOpenSecret();
            }}
            title={t.controls.protocolHintDesktop}
            className="flex items-center justify-center gap-1.5 border border-[#ECE8E1]/12 bg-[#11161D] px-2.5 py-2 font-mono-tech text-[10px] font-semibold text-[#9AA4B2] transition hover:border-[#FF4655] hover:text-[#FF4655]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#FF4655]" />
            <span>KEY [X]</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
