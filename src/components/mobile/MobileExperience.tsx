import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Crosshair,
  ExternalLink,
  FileText,
  Github,
  Layers,
  MapPin,
  Radio,
  Terminal,
} from 'lucide-react';
import portraitImg from '../../assets/rajkaran-portrait.jpg';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { usePrefersReducedMotion } from '../../hooks/usePlatformMode';
import {
  accoladesList,
  educationTimeline,
  projectsData,
  skillGroups,
  socialChannels,
  technicalInterests,
} from '../../data/dossierData';
import { MobileTopBar } from './MobileTopBar';
import { MobileBottomNav, MobileTabId } from './MobileBottomNav';
import { SectionHeader } from '../shared/HUDPrimitives';
import { EncryptedResultsSection } from '../shared/EncryptedResultsSection';
import { CertificationsSection } from '../shared/CertificationsSection';
import { HackathonsSection } from '../shared/HackathonsSection';
import { TacticalAimGame } from '../shared/TacticalAimGame';
import { ContactForm } from '../shared/ContactForm';

interface MobileExperienceProps {
  onOpenSecret: () => void;
}

type MobileSectionId =
  | 'm-command'
  | 'm-dossier'
  | 'm-academics'
  | 'm-certifications'
  | 'm-hackathons'
  | 'm-range'
  | 'm-missions'
  | 'm-transmit'
  | 'm-network';

const MOBILE_SECTION_ORDER: MobileSectionId[] = [
  'm-command',
  'm-dossier',
  'm-academics',
  'm-certifications',
  'm-hackathons',
  'm-range',
  'm-missions',
  'm-transmit',
  'm-network',
];

const SECTION_TO_TAB: Record<MobileSectionId, MobileTabId> = {
  'm-command': 'm-command',
  'm-dossier': 'm-dossier',
  'm-academics': 'm-academics',
  'm-certifications': 'm-academics',
  'm-hackathons': 'm-academics',
  'm-range': 'm-missions',
  'm-missions': 'm-missions',
  'm-transmit': 'm-transmit',
  'm-network': 'm-transmit',
};

const mobileSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 40 : -40,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -40 : 40,
  }),
};

export const MobileExperience: React.FC<MobileExperienceProps> = ({ onOpenSecret }) => {
  const { t, lang } = useLanguage();
  const { play } = useSound();
  const reducedMotion = usePrefersReducedMotion();

  const [activeSection, setActiveSection] = useState<MobileSectionId>('m-command');
  const [direction, setDirection] = useState(1);
  const [dossierTab, setDossierTab] = useState<'brief' | 'stack' | 'education'>('brief');
  const [missionViews, setMissionViews] = useState<Record<string, 'primary' | 'secondary'>>({});
  const [contactPrefill, setContactPrefill] = useState<string | undefined>(undefined);

  const navigateMobile = (target: MobileSectionId) => {
    if (target === activeSection) {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const prevIdx = MOBILE_SECTION_ORDER.indexOf(activeSection);
    const nextIdx = MOBILE_SECTION_ORDER.indexOf(target);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveSection(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRequestResume = () => {
    play('click');
    setContactPrefill(t.contact.resumePrefill);
    navigateMobile('m-transmit');
  };

  const activeTab = SECTION_TO_TAB[activeSection];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#080A0D] pb-24 text-[#ECE8E1]">
      <div aria-hidden="true" className="bg-tactical-grid pointer-events-none fixed inset-0 opacity-70" />

      <MobileTopBar
        onOpenSecret={onOpenSecret}
        onJumpTop={() => navigateMobile('m-command')}
      />

      <main className="relative z-10 px-4 pt-4">
        {/* Sub-sector Quick Switchers when inside Records, Work, or Link */}
        {activeTab === 'm-academics' && (
          <div className="mb-4 grid grid-cols-3 gap-1.5 border border-[#ECE8E1]/12 bg-[#0F1318] p-1">
            {(
              [
                { id: 'm-academics', label: t.nav.academics },
                { id: 'm-certifications', label: t.nav.certifications },
                { id: 'm-hackathons', label: t.nav.hackathons },
              ] as const
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  play('nav');
                  navigateMobile(sub.id);
                }}
                className={`py-2 font-mono-tech text-[10px] font-bold tracking-wider transition ${
                  activeSection === sub.id ? 'bg-[#FF4655] text-white' : 'text-[#9AA4B2]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'm-missions' && (
          <div className="mb-4 grid grid-cols-2 gap-1.5 border border-[#ECE8E1]/12 bg-[#0F1318] p-1">
            {(
              [
                { id: 'm-missions', label: t.nav.missions },
                { id: 'm-range', label: t.nav.range },
              ] as const
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  play('nav');
                  navigateMobile(sub.id);
                }}
                className={`py-2 font-mono-tech text-[10px] font-bold tracking-wider transition ${
                  activeSection === sub.id ? 'bg-[#FF4655] text-white' : 'text-[#9AA4B2]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'm-transmit' && (
          <div className="mb-4 grid grid-cols-2 gap-1.5 border border-[#ECE8E1]/12 bg-[#0F1318] p-1">
            {(
              [
                { id: 'm-transmit', label: t.nav.transmit },
                { id: 'm-network', label: t.nav.network },
              ] as const
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  play('nav');
                  navigateMobile(sub.id);
                }}
                className={`py-2 font-mono-tech text-[10px] font-bold tracking-wider transition ${
                  activeSection === sub.id ? 'bg-[#FF4655] text-white' : 'text-[#9AA4B2]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeSection}
            custom={direction}
            variants={reducedMotion ? undefined : mobileSlideVariants}
            initial={reducedMotion ? false : 'enter'}
            animate="center"
            exit={reducedMotion ? undefined : 'exit'}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* =========================================================
                01 & 02: MOBILE COMMAND CENTER
               ========================================================= */}
            {activeSection === 'm-command' && (
              <section
                id="m-command"
                className="flex min-h-[calc(100dvh-8.5rem)] flex-col justify-between gap-3.5"
              >
                <div className="clip-tactical border border-[#ECE8E1]/15 bg-[#0F1318] p-4">
                  <div className="flex items-center gap-3.5 border-b border-[#ECE8E1]/10 pb-4">
                    <div className="clip-tactical-sm h-20 w-20 shrink-0 overflow-hidden border border-[#FF4655]/60 bg-[#080A0D]">
                      <img
                        src={portraitImg}
                        alt="Rajkaran Studio Portrait"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 border border-[#22C55E]/35 bg-[#22C55E]/10 px-2 py-0.5">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
                        <span className="font-mono-tech text-[9px] font-semibold tracking-wider text-[#22C55E]">
                          {t.identity.statusOnline}
                        </span>
                      </div>
                      <h1 className="mt-1.5 font-display text-4xl leading-none font-extrabold tracking-wide text-[#ECE8E1]">
                        RAJKARAN
                      </h1>
                      <p className="mt-1 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#FF4655]">
                        {t.hero.designation}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px]">
                    <span className="inline-flex items-center gap-1 text-[#9AA4B2]">
                      <MapPin className="h-3 w-3 text-[#FF4655]" />
                      {t.identity.location}
                    </span>
                    <span className="text-[#22C55E]">PAN-INDIA // FREELANCE & ROLES</span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#9AA4B2]">{t.hero.intro}</p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        play('nav');
                        navigateMobile('m-missions');
                      }}
                      className="clip-tactical-sm flex h-12 w-full items-center justify-center gap-2 bg-[#FF4655] font-mono-tech text-xs font-bold tracking-[0.18em] text-white active:scale-[0.98]"
                    >
                      <span>{t.hero.ctaMissions}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        play('nav');
                        navigateMobile('m-transmit');
                      }}
                      className="clip-tactical-sm flex h-12 w-full items-center justify-center gap-2 border border-[#ECE8E1]/20 bg-[#151A22] font-mono-tech text-xs font-bold tracking-[0.18em] text-[#ECE8E1] active:scale-[0.98]"
                    >
                      <Radio className="h-4 w-4 text-[#FF4655]" />
                      <span>{t.hero.ctaContact}</span>
                    </button>
                  </div>

                  {/* Quick Sector Cards */}
                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#ECE8E1]/10 pt-3.5 text-center font-mono-tech text-[10px]">
                    <button
                      type="button"
                      onClick={() => {
                        play('nav');
                        navigateMobile('m-academics');
                      }}
                      className="border border-[#ECE8E1]/10 bg-[#151A22] py-2.5 text-[#ECE8E1] active:border-[#FF4655]"
                    >
                      <span className="block text-[9px] text-[#636E7B]">SEM 1–4</span>
                      <span className="font-bold text-[#FF4655]">RESULTS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        play('nav');
                        navigateMobile('m-certifications');
                      }}
                      className="border border-[#ECE8E1]/10 bg-[#151A22] py-2.5 text-[#ECE8E1] active:border-[#FF4655]"
                    >
                      <span className="block text-[9px] text-[#636E7B]">08 FILES</span>
                      <span className="font-bold">CERTS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        play('nav');
                        navigateMobile('m-hackathons');
                      }}
                      className="border border-[#ECE8E1]/10 bg-[#151A22] py-2.5 text-[#ECE8E1] active:border-[#FF4655]"
                    >
                      <span className="block text-[9px] text-[#636E7B]">05 EVENTS</span>
                      <span className="font-bold">HACKATHONS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        play('nav');
                        navigateMobile('m-range');
                      }}
                      className="border border-[#FF4655]/30 bg-[#FF4655]/10 py-2.5 text-[#ECE8E1] active:border-[#FF4655]"
                    >
                      <span className="inline-flex items-center gap-1 text-[9px] text-[#FF4655]">
                        <Crosshair className="h-3 w-3" />
                        MINI GAME
                      </span>
                      <span className="block font-bold">{t.nav.range}</span>
                    </button>
                  </div>
                </div>

                {/* Bottom Fill Panels — Core Stack & Featured Live Deployment */}
                <div className="space-y-3">
                  {/* Core Tech Telemetry Strip */}
                  <div className="clip-tactical border border-[#ECE8E1]/12 bg-[#0F1318] p-3.5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#FF4655]">
                        CORE STACK // READY
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          play('nav');
                          navigateMobile('m-dossier');
                        }}
                        className="font-mono-tech text-[10px] font-semibold text-[#ECE8E1] active:text-[#FF4655]"
                      >
                        {t.hero.ctaDossier} →
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'React',
                        'TypeScript',
                        'Node.js',
                        'PostgreSQL',
                        'Socket.IO',
                        'Tailwind CSS',
                        'Cyber Security',
                      ].map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#ECE8E1]/12 bg-[#151A22] px-2 py-0.5 font-mono-tech text-[10px] text-[#ECE8E1]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Featured Live Mission Strip */}
                  <button
                    type="button"
                    onClick={() => {
                      play('nav');
                      navigateMobile('m-missions');
                    }}
                    className="clip-tactical flex w-full items-center justify-between border border-[#ECE8E1]/12 bg-[#0F1318] p-3.5 text-left active:border-[#FF4655]"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
                        <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#22C55E]">
                          FEATURED DEPLOYMENT · LIVE
                        </span>
                      </div>
                      <p className="mt-1 truncate font-display text-lg font-bold tracking-wide text-[#ECE8E1]">
                        01 // RAPIDRESQ — EMERGENCY RESPONSE
                      </p>
                      <p className="truncate font-mono-tech text-[10px] text-[#9AA4B2]">
                        B.TECH CSE (CYBERSEC) · AITR INDORE · 2024–2028
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FF4655]" />
                  </button>
                </div>
              </section>
            )}

            {/* =========================================================
                03: SEGMENTED MOBILE DOSSIER
               ========================================================= */}
            {activeSection === 'm-dossier' && (
              <section id="m-dossier">
                <SectionHeader
                  code={t.dossier.sectionCode}
                  title={t.dossier.title}
                  subtitle={t.dossier.subtitle}
                  compact
                />

                <div className="mb-4 grid grid-cols-3 gap-1.5 border border-[#ECE8E1]/12 bg-[#0F1318] p-1">
                  {(
                    [
                      { id: 'brief', label: t.dossier.tabs.brief },
                      { id: 'stack', label: t.dossier.tabs.stack },
                      { id: 'education', label: t.dossier.tabs.education },
                    ] as const
                  ).map((tab) => {
                    const active = dossierTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          play('click');
                          setDossierTab(tab.id);
                        }}
                        className={`py-2 font-mono-tech text-[10px] font-bold tracking-wider transition ${
                          active ? 'bg-[#FF4655] text-white' : 'text-[#9AA4B2]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="clip-tactical border border-[#ECE8E1]/10 bg-[#0F1318] p-4">
                  {dossierTab === 'brief' && (
                    <div className="space-y-3">
                      <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4655]">
                        {t.dossier.bioHeading}
                      </p>
                      <p className="text-xs leading-relaxed text-[#ECE8E1]/90">
                        {t.dossier.bioParagraph1}
                      </p>
                      <p className="text-xs leading-relaxed text-[#9AA4B2]">
                        {t.dossier.bioParagraph2}
                      </p>
                      <div className="border-t border-[#ECE8E1]/10 pt-3">
                        <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4655]">
                          {t.dossier.approachHeading}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#9AA4B2]">
                          {t.dossier.approachBody}
                        </p>
                      </div>
                      <div className="border-t border-[#ECE8E1]/10 pt-3">
                        <p className="mb-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4655]">
                          {t.dossier.interestsHeading}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {technicalInterests[lang].map((item) => (
                            <span
                              key={item}
                              className="border border-[#FF4655]/30 bg-[#FF4655]/10 px-2 py-1 font-mono-tech text-[10px] text-[#ECE8E1]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {dossierTab === 'stack' && (
                    <div className="space-y-4">
                      {skillGroups.map((group) => (
                        <div key={group.id}>
                          <p className="mb-2 font-mono-tech text-[10px] tracking-[0.15em] text-[#FF4655] uppercase">
                            {lang === 'hi' ? group.categoryHi : group.category}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((skill) => (
                              <span
                                key={skill}
                                className="border border-[#ECE8E1]/12 bg-[#151A22] px-2.5 py-1 font-mono-tech text-[11px] text-[#ECE8E1]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={handleRequestResume}
                        className="clip-tactical-sm mt-2 flex h-11 w-full items-center justify-center gap-2 border border-[#FF4655]/50 bg-[#FF4655]/15 font-mono-tech text-[11px] font-bold text-[#ECE8E1]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#FF4655]" />
                        <span>{t.dossier.requestResumeBtn}</span>
                      </button>
                    </div>
                  )}

                  {dossierTab === 'education' && (
                    <div className="space-y-4">
                      {educationTimeline.map((edu) => (
                        <div key={edu.period + edu.degree} className="border-l-2 border-[#FF4655] pl-3">
                          <span className="font-mono-tech text-[10px] text-[#FF4655]">{edu.period}</span>
                          <h3 className="font-tactical text-sm font-bold text-[#ECE8E1]">
                            {lang === 'hi' ? edu.degreeHi : edu.degree}
                          </h3>
                          <p className="text-[11px] text-[#9AA4B2]">{edu.institution}</p>
                          <p className="mt-1 font-mono-tech text-[10px] text-[#636E7B]">
                            {lang === 'hi' ? edu.detailHi : edu.detail}
                          </p>
                        </div>
                      ))}
                      <div className="border-t border-[#ECE8E1]/10 pt-3">
                        <p className="mb-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#FF4655]">
                          {t.dossier.accoladesHeading}
                        </p>
                        <ul className="space-y-1.5 text-[11px] text-[#9AA4B2]">
                          {accoladesList[lang].map((acc) => (
                            <li key={acc} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF4655]" />
                              <span>{acc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* =========================================================
                04: ENCRYPTED ACADEMIC RESULTS
               ========================================================= */}
            {activeSection === 'm-academics' && (
              <section id="m-academics">
                <EncryptedResultsSection compact />
              </section>
            )}

            {/* =========================================================
                05: CERTIFICATIONS
               ========================================================= */}
            {activeSection === 'm-certifications' && (
              <section id="m-certifications">
                <CertificationsSection compact />
              </section>
            )}

            {/* =========================================================
                06: HACKATHONS
               ========================================================= */}
            {activeSection === 'm-hackathons' && (
              <section id="m-hackathons">
                <HackathonsSection compact />
              </section>
            )}

            {/* =========================================================
                07: TACTICAL AIM RANGE (MOBILE TOUCH SHOOTING GAME)
               ========================================================= */}
            {activeSection === 'm-range' && (
              <section id="m-range">
                <TacticalAimGame compact />
              </section>
            )}

            {/* =========================================================
                08: MOBILE PROJECT CARDS
               ========================================================= */}
            {activeSection === 'm-missions' && (
              <section id="m-missions">
                <SectionHeader
                  code={t.missions.sectionCode}
                  title={t.missions.title}
                  subtitle={t.missions.subtitle}
                  compact
                />

                <div className="space-y-5">
                  {projectsData.map((mission) => (
                    <article
                      key={mission.id}
                      className="clip-tactical border border-[#ECE8E1]/12 bg-[#0F1318] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono-tech text-[11px] font-bold text-[#FF4655]">
                          MISSION {mission.number}
                        </span>
                        <span
                          className={`font-mono-tech text-[10px] ${
                            mission.isPlaceholder ? 'text-[#9AA4B2]' : 'text-[#22C55E]'
                          }`}
                        >
                          {lang === 'hi' ? mission.statusHi : mission.status}
                        </span>
                      </div>

                      {mission.screenshots ? (
                        <div>
                          <div className="mb-2 grid grid-cols-2 gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                play('click');
                                setMissionViews((prev) => ({ ...prev, [mission.id]: 'primary' }));
                              }}
                              className={`py-2 font-mono-tech text-[10px] font-bold ${
                                (missionViews[mission.id] ?? 'primary') === 'primary'
                                  ? 'bg-[#FF4655] text-white'
                                  : 'border border-[#ECE8E1]/15 bg-[#151A22] text-[#9AA4B2]'
                              }`}
                            >
                              {lang === 'hi'
                                ? mission.screenshots.primaryLabelHi
                                : mission.screenshots.primaryLabel}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                play('click');
                                setMissionViews((prev) => ({ ...prev, [mission.id]: 'secondary' }));
                              }}
                              className={`py-2 font-mono-tech text-[10px] font-bold ${
                                (missionViews[mission.id] ?? 'primary') === 'secondary'
                                  ? 'bg-[#FF4655] text-white'
                                  : 'border border-[#ECE8E1]/15 bg-[#151A22] text-[#9AA4B2]'
                              }`}
                            >
                              {lang === 'hi'
                                ? mission.screenshots.secondaryLabelHi
                                : mission.screenshots.secondaryLabel}
                            </button>
                          </div>
                          <div className="overflow-hidden border border-[#ECE8E1]/12 bg-[#080A0D]">
                            <img
                              src={
                                (missionViews[mission.id] ?? 'primary') === 'primary'
                                  ? mission.screenshots.primary
                                  : mission.screenshots.secondary
                              }
                              alt={`${mission.name} preview`}
                              className={`aspect-[16/10] w-full ${
                                (missionViews[mission.id] ?? 'primary') === 'secondary' &&
                                mission.screenshots.secondaryFit === 'contain'
                                  ? 'object-contain py-1.5'
                                  : 'object-cover object-top'
                              }`}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center border border-dashed border-[#ECE8E1]/20 bg-[#080A0D] p-5 text-center">
                          <Layers className="mb-2 h-7 w-7 text-[#FF4655]/75" />
                          <p className="font-mono-tech text-[10px] text-[#FF4655]">
                            {t.missions.placeholderBadge}
                          </p>
                          <p className="mt-1 font-display text-lg font-bold text-[#ECE8E1]">
                            {t.missions.placeholderTitle}
                          </p>
                        </div>
                      )}

                      <h3 className="mt-4 font-display text-2xl font-bold text-[#ECE8E1]">
                        {mission.name}
                      </h3>
                      <p className="mt-0.5 font-mono-tech text-[10px] text-[#FF4655]">
                        {mission.role} · {mission.duration}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#9AA4B2]">
                        {lang === 'hi' ? mission.descriptionHi : mission.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {mission.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#ECE8E1]/10 bg-[#151A22] px-2 py-0.5 font-mono-tech text-[10px] text-[#ECE8E1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(mission.liveUrl || mission.githubUrl) && (
                        <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[#ECE8E1]/10 pt-3.5">
                          {mission.liveUrl && (
                            <a
                              href={mission.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => play('click')}
                              className="clip-tactical-sm flex h-11 items-center justify-center gap-2 bg-[#FF4655] font-mono-tech text-xs font-bold text-white"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>{t.missions.liveDemoBtn}</span>
                            </a>
                          )}
                          {mission.githubUrl && (
                            <a
                              href={mission.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => play('click')}
                              className="clip-tactical-sm flex h-11 items-center justify-center gap-2 border border-[#ECE8E1]/20 bg-[#151A22] font-mono-tech text-xs font-bold text-[#ECE8E1]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>{t.missions.sourceCodeBtn}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* =========================================================
                09: MOBILE SECURE TRANSMISSION
               ========================================================= */}
            {activeSection === 'm-transmit' && (
              <section id="m-transmit">
                <SectionHeader
                  code={t.contact.sectionCode}
                  title={t.contact.title}
                  subtitle={t.contact.subtitle}
                  compact
                />
                <ContactForm prefillMessage={contactPrefill} compact />
              </section>
            )}

            {/* =========================================================
                10: MOBILE AGENT NETWORK
               ========================================================= */}
            {activeSection === 'm-network' && (
              <section id="m-network">
                <SectionHeader
                  code={t.network.sectionCode}
                  title={t.network.title}
                  subtitle={t.network.subtitle}
                  compact
                />

                <div className="space-y-2.5">
                  {socialChannels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.url}
                      target={ch.url.startsWith('http') ? '_blank' : undefined}
                      rel={ch.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                      onClick={() => play('click')}
                      className="clip-tactical flex items-center justify-between border border-[#ECE8E1]/12 bg-[#0F1318] p-4 active:border-[#FF4655]"
                    >
                      <div className="min-w-0 pr-3">
                        <p className="font-mono-tech text-[10px] text-[#FF4655]">
                          {ch.code} · {ch.label}
                        </p>
                        <p className="truncate font-tactical text-base font-bold text-[#ECE8E1]">
                          {ch.handle}
                        </p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FF4655]" />
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#ECE8E1]/10 pt-4 font-mono-tech text-[10px] text-[#636E7B]">
                  <span>RAJKARAN // {new Date().getFullYear()}</span>
                  <button
                    type="button"
                    onClick={() => {
                      play('protocol');
                      onOpenSecret();
                    }}
                    className="inline-flex items-center gap-1.5 border border-[#FF4655]/30 bg-[#FF4655]/10 px-2.5 py-1 text-[#FF4655]"
                  >
                    <Terminal className="h-3 w-3" />
                    <span>{t.controls.protocolHintMobile}</span>
                  </button>
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <MobileBottomNav activeTab={activeTab} onSelect={(id) => navigateMobile(id)} />
    </div>
  );
};
