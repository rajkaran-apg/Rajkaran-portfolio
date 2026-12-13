import React from 'react';
import { motion } from 'framer-motion';
import { Home, UserCheck, ShieldCheck, Briefcase, Radio } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

export type MobileTabId = 'm-command' | 'm-dossier' | 'm-academics' | 'm-missions' | 'm-transmit';

interface MobileBottomNavProps {
  activeTab: MobileTabId;
  onSelect: (id: MobileTabId) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, onSelect }) => {
  const { t } = useLanguage();
  const { play } = useSound();

  const tabs: { id: MobileTabId; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'm-command', label: t.mobileNav.home, Icon: Home },
    { id: 'm-dossier', label: t.mobileNav.dossier, Icon: UserCheck },
    { id: 'm-academics', label: t.mobileNav.records, Icon: ShieldCheck },
    { id: 'm-missions', label: t.mobileNav.work, Icon: Briefcase },
    { id: 'm-transmit', label: t.mobileNav.contact, Icon: Radio },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ECE8E1]/12 bg-[#0B0E12]/96 px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg"
    >
      <div className="grid grid-cols-5 gap-1">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                play('nav');
                onSelect(id);
              }}
              className={`relative flex flex-col items-center justify-center py-2 transition active:scale-95 ${
                isActive ? 'text-[#ECE8E1]' : 'text-[#636E7B]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-bottom-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-2 top-0 h-[2px] bg-[#FF4655]"
                />
              )}
              <Icon className={`h-4 w-4 ${isActive ? 'text-[#FF4655]' : ''}`} />
              <span className="mt-1 font-mono-tech text-[9px] font-semibold tracking-wider">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
