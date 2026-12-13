import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Crosshair,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  MapPin,
  Radio,
  Shield,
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
import { DesktopSidebar, NavItem } from './DesktopSidebar';
import { TacticalCursor } from './TacticalCursor';
import { SectionHeader } from '../shared/HUDPrimitives';
import { EncryptedResultsSection } from '../shared/EncryptedResultsSection';
import { CertificationsSection } from '../shared/CertificationsSection';
import { HackathonsSection } from '../shared/HackathonsSection';
import { TacticalAimGame } from '../shared/TacticalAimGame';
import { ContactForm } from '../shared/ContactForm';

interface DesktopExperienceProps {
  onOpenSecret: () => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 56 : -56,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -56 : 56,
  }),
};

export const DesktopExperience: React.FC<DesktopExperienceProps> = ({ onOpenSecret }) => {
  const { t, lang } = useLanguage();
  const { play } = useSound();
  const reducedMotion = usePrefersReducedMotion();

  const [activeSection, setActiveSection] = useState('command');
  const [direction, setDirection] = useState(1);
  const [selectedMissionId, setSelectedMissionId] = useState(projectsData[0].id);
  const [rapidResqView, setRapidResqView] = useState<'hero' | 'map'>('hero');
  const [contactPrefill, setContactPrefill] = useState<string | undefined>(undefined);

  const gridRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] = [
    { id: 'command', code: '01', label: t.nav.command },
    { id: 'dossier', code: '02', label: t.nav.dossier },
    { id: 'academics', code: '03', label: t.nav.academics },
    { id: 'certifications', code: '04', label: t.nav.certifications },
    { id: 'hackathons', code: '05', label: t.nav.hackathons },
    { id: 'range', code: '06', label: t.nav.range },
    { id: 'missions', code: '07', label: t.nav.missions },
    { id: 'transmit', code: '08', label: t.nav.transmit },
    { id: 'network', code: '09', label: t.nav.network },
  ];

  const navigateToSection = (targetId: string) => {
    if (targetId === activeSection) {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const prevIdx = navItems.findIndex((item) => item.id === activeSection);
    const nextIdx = navItems.findIndex((item) => item.id === targetId);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveSection(targetId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRequestResume = () => {
    play('click');
    setContactPrefill(t.contact.resumePrefill);
    navigateToSection('transmit');
  };

  // Subtle ambient GSAP grid drift on desktop
  useEffect(() => {
    if (reducedMotion || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current,
        { backgroundPosition: '0px 0px' },
        {
          backgroundPosition: '48px 48px',
          duration: 18,
          repeat: -1,
          ease: 'none',
        }
      );
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  const activeIdx = navItems.findIndex((n) => n.id === activeSection);
  const prevItem = activeIdx > 0 ? navItems[activeIdx - 1] : null;
  const nextItem = activeIdx < navItems.length - 1 ? navItems[activeIdx + 1] : null;
  const activeMission = projectsData.find((p) => p.id === selectedMissionId) ?? projectsData[0];

  return (
    <div className="relative min-h-screen bg-[#080A0D] text-[#ECE8E1]">
      <TacticalCursor />

      <DesktopSidebar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenSecret={onOpenSecret}
        navItems={navItems}
      />

      {/* Main Content Stage */}
      <main className="relative ml-[280px] flex min-h-screen flex-col justify-between overflow-x-hidden">
        {/* Background HUD Layer */}
        <div
          ref={gridRef}
          aria-hidden="true"
          className="bg-tactical-grid pointer-events-none fixed inset-y-0 right-0 left-[280px] opacity-85"
        />
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="animate-scan-beam pointer-events-none fixed right-0 left-[280px] z-10 h-[1px] bg-gradient-to-r from-transparent via-[#FF4655]/45 to-transparent"
          />
        )}

        {/* Sliding Sector Stage */}
        <div className="relative z-20 mx-auto w-full max-w-6xl flex-1 px-10 pt-10 pb-8 xl:px-14">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSection}
              custom={direction}
              variants={reducedMotion ? undefined : slideVariants}
              initial={reducedMotion ? false : 'enter'}
              animate="center"
              exit={reducedMotion ? undefined : 'exit'}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Crimson Tactical Slide Wipe Bar */}
              {!reducedMotion && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="mb-6 h-[2px] w-full origin-left bg-gradient-to-r from-[#FF4655] via-[#FF4655]/40 to-transparent"
                />
              )}

              {/* =========================================================
                  01: HOME / COMMAND CENTER
                 ========================================================= */}
              {activeSection === 'command' && (
                <section id="command" className="flex min-h-[74vh] flex-col justify-center">
                  <div className="grid grid-cols-12 items-center gap-10">
                    {/* Left Hero Narrative */}
                    <div className="col-span-7">
                      <div className="mb-5 inline-flex items-center gap-2.5 border border-[#FF4655]/35 bg-[#FF4655]/10 px-3 py-1.5">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
                        <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#ECE8E1]">
                          {t.identity.availability}
                        </span>
                      </div>

                      <p className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-[#FF4655]">
                        {t.hero.clearanceBadge}
                      </p>

                      <h2 className="font-display mt-2 text-7xl leading-[0.88] font-extrabold tracking-[0.04em] text-[#ECE8E1] xl:text-8xl">
                        RAJKARAN
                      </h2>
                      <p className="font-tactical mt-3 text-2xl font-bold tracking-[0.22em] text-[#FF4655] uppercase">
                        // {t.hero.designation}
                      </p>

                      <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9AA4B2]">
                        {t.hero.intro}
                      </p>

                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            play('nav');
                            navigateToSection('missions');
                          }}
                          className="clip-tactical-sm inline-flex items-center gap-2.5 bg-[#FF4655] px-7 py-3.5 font-mono-tech text-xs font-bold tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-[#FF2E42]"
                        >
                          <span>{t.hero.ctaMissions}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            play('nav');
                            navigateToSection('transmit');
                          }}
                          className="clip-tactical-sm inline-flex items-center gap-2.5 border border-[#ECE8E1]/25 bg-[#11161D] px-6 py-3.5 font-mono-tech text-xs font-bold tracking-[0.18em] text-[#ECE8E1] transition hover:-translate-y-0.5 hover:border-[#FF4655] hover:text-[#FF4655]"
                        >
                          <Radio className="h-4 w-4 text-[#FF4655]" />
                          <span>{t.hero.ctaContact}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            play('nav');
                            navigateToSection('range');
                          }}
                          className="clip-tactical-sm inline-flex items-center gap-2 border border-[#FF4655]/35 bg-[#11161D] px-5 py-3.5 font-mono-tech text-xs font-bold tracking-[0.16em] text-[#FF4655] transition hover:-translate-y-0.5 hover:bg-[#FF4655]/15"
                        >
                          <Crosshair className="h-4 w-4" />
                          <span>{t.nav.range}</span>
                        </button>
                      </div>

                      <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#ECE8E1]/10 pt-5 font-mono-tech text-[11px] tracking-[0.14em] text-[#636E7B]">
                        <span>{t.hero.telemetryMode}</span>
                        <span>{t.hero.telemetryFocus}</span>
                        <span>{t.hero.telemetryCity}</span>
                      </div>
                    </div>

                    {/* Right Tactical Portrait & Command Telemetry Card */}
                    <div className="col-span-5">
                      <div className="clip-tactical-lg relative border border-[#ECE8E1]/15 bg-[#0F1318] p-4 shadow-2xl">
                        <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#9AA4B2]">
                          <span className="text-[#FF4655]">AGENT_FRAME // 01</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-[#FF4655]" />
                            {t.identity.location}
                          </span>
                        </div>

                        <div className="clip-tactical relative aspect-[4/4.4] overflow-hidden border border-[#ECE8E1]/10 bg-[#080A0D]">
                          <img
                            src={portraitImg}
                            alt="Rajkaran Studio Portrait"
                            className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.02]"
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/55 to-transparent p-4">
                            <div className="flex items-end justify-between">
                              <div>
                                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4655]">
                                  B.TECH CSE (CYBER SECURITY)
                                </p>
                                <p className="font-tactical text-lg font-bold text-[#ECE8E1]">
                                  AITR INDORE · 2024–2028
                                </p>
                              </div>
                              <span className="border border-[#22C55E]/40 bg-[#22C55E]/15 px-2 py-0.5 font-mono-tech text-[10px] text-[#22C55E]">
                                READY
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-2 font-mono-tech text-[10px]">
                          <button
                            type="button"
                            onClick={() => {
                              play('nav');
                              navigateToSection('missions');
                            }}
                            className="border border-[#ECE8E1]/10 bg-[#151A22] p-2.5 text-left transition hover:border-[#FF4655]"
                          >
                            <p className="text-[#636E7B]">PROJECTS</p>
                            <p className="mt-0.5 font-display text-xl font-bold text-[#ECE8E1]">02</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              play('nav');
                              navigateToSection('certifications');
                            }}
                            className="border border-[#ECE8E1]/10 bg-[#151A22] p-2.5 text-left transition hover:border-[#FF4655]"
                          >
                            <p className="text-[#636E7B]">CERTS</p>
                            <p className="mt-0.5 font-display text-xl font-bold text-[#ECE8E1]">08</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              play('nav');
                              navigateToSection('hackathons');
                            }}
                            className="border border-[#ECE8E1]/10 bg-[#151A22] p-2.5 text-left transition hover:border-[#FF4655]"
                          >
                            <p className="text-[#636E7B]">HACKATHONS</p>
                            <p className="mt-0.5 font-display text-xl font-bold text-[#FF4655]">05</p>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* =========================================================
                  02: ABOUT / AGENT DOSSIER
                 ========================================================= */}
              {activeSection === 'dossier' && (
                <section id="dossier">
                  <SectionHeader
                    code={t.dossier.sectionCode}
                    title={t.dossier.title}
                    subtitle={t.dossier.subtitle}
                  />

                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-7 space-y-6">
                      <div className="clip-tactical border border-[#ECE8E1]/10 bg-[#0F1318] p-6">
                        <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#FF4655]">
                          <Shield className="h-4 w-4" />
                          <span>{t.dossier.bioHeading}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#ECE8E1]/90">
                          {t.dossier.bioParagraph1}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                          {t.dossier.bioParagraph2}
                        </p>

                        <div className="mt-5 border-t border-[#ECE8E1]/10 pt-4">
                          <p className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#FF4655]">
                            {t.dossier.approachHeading}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#9AA4B2]">
                            {t.dossier.approachBody}
                          </p>
                        </div>
                      </div>

                      <div className="clip-tactical border border-[#ECE8E1]/10 bg-[#0F1318] p-6">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#FF4655]">
                            <Cpu className="h-4 w-4" />
                            <span>{t.dossier.stackHeading}</span>
                          </div>
                          <button
                            type="button"
                            onClick={handleRequestResume}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#ECE8E1] underline decoration-[#FF4655]/60 underline-offset-4 hover:text-[#FF4655]"
                          >
                            <FileText className="h-3.5 w-3.5 text-[#FF4655]" />
                            <span>{t.dossier.requestResumeBtn}</span>
                          </button>
                        </div>

                        <div className="space-y-4">
                          {skillGroups.map((group) => (
                            <div key={group.id}>
                              <p className="mb-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#636E7B] uppercase">
                                {lang === 'hi' ? group.categoryHi : group.category}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                  <span
                                    key={skill}
                                    className="border border-[#ECE8E1]/12 bg-[#151A22] px-2.5 py-1 font-mono-tech text-xs text-[#ECE8E1] transition hover:border-[#FF4655]/60"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-span-5 space-y-6">
                      <div className="clip-tactical border border-[#ECE8E1]/10 bg-[#0F1318] p-6">
                        <div className="mb-4 flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#FF4655]">
                          <GraduationCap className="h-4 w-4" />
                          <span>{t.dossier.educationHeading}</span>
                        </div>
                        <div className="space-y-4">
                          {educationTimeline.map((edu) => (
                            <div
                              key={edu.period + edu.degree}
                              className="border-l-2 border-[#FF4655]/60 pl-3.5"
                            >
                              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4655]">
                                {edu.period}
                              </span>
                              <h3 className="mt-0.5 font-tactical text-base font-bold text-[#ECE8E1]">
                                {lang === 'hi' ? edu.degreeHi : edu.degree}
                              </h3>
                              <p className="text-xs text-[#9AA4B2]">{edu.institution}</p>
                              <p className="mt-1 font-mono-tech text-[10px] text-[#636E7B]">
                                {lang === 'hi' ? edu.detailHi : edu.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="clip-tactical border border-[#ECE8E1]/10 bg-[#0F1318] p-6">
                        <p className="mb-3 font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#FF4655]">
                          {t.dossier.interestsHeading}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {technicalInterests[lang].map((interest) => (
                            <span
                              key={interest}
                              className="border border-[#FF4655]/30 bg-[#FF4655]/10 px-2.5 py-1 font-mono-tech text-[11px] text-[#ECE8E1]"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>

                        <p className="mt-5 mb-2.5 border-t border-[#ECE8E1]/10 pt-4 font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#FF4655]">
                          {t.dossier.accoladesHeading}
                        </p>
                        <ul className="space-y-2 text-xs text-[#9AA4B2]">
                          {accoladesList[lang].map((acc) => (
                            <li key={acc} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF4655]" />
                              <span>{acc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* =========================================================
                  03: ENCRYPTED ACADEMIC RESULTS
                 ========================================================= */}
              {activeSection === 'academics' && (
                <section id="academics">
                  <EncryptedResultsSection />
                </section>
              )}

              {/* =========================================================
                  04: CERTIFICATIONS
                 ========================================================= */}
              {activeSection === 'certifications' && (
                <section id="certifications">
                  <CertificationsSection />
                </section>
              )}

              {/* =========================================================
                  05: HACKATHONS PARTICIPATED
                 ========================================================= */}
              {activeSection === 'hackathons' && (
                <section id="hackathons">
                  <HackathonsSection />
                </section>
              )}

              {/* =========================================================
                  06: TACTICAL AIM RANGE (MINI SHOOTING GAME)
                 ========================================================= */}
              {activeSection === 'range' && (
                <section id="range">
                  <TacticalAimGame />
                </section>
              )}

              {/* =========================================================
                  07: WORK / MISSION ARCHIVES
                 ========================================================= */}
              {activeSection === 'missions' && (
                <section id="missions">
                  <SectionHeader
                    code={t.missions.sectionCode}
                    title={t.missions.title}
                    subtitle={t.missions.subtitle}
                  />

                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-4 space-y-3">
                      {projectsData.map((mission) => {
                        const selected = mission.id === activeMission.id;
                        return (
                          <button
                            key={mission.id}
                            type="button"
                            onClick={() => {
                              play('click');
                              setSelectedMissionId(mission.id);
                            }}
                            className={`clip-tactical w-full border p-4 text-left transition ${
                              selected
                                ? 'border-[#FF4655] bg-[#151A22]'
                                : 'border-[#ECE8E1]/10 bg-[#0F1318] hover:border-[#ECE8E1]/30'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono-tech text-xs font-bold text-[#FF4655]">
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
                            <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-[#ECE8E1]">
                              {mission.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#9AA4B2]">
                              {lang === 'hi' ? mission.subtitleHi : mission.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="col-span-8">
                      <div className="clip-tactical-lg border border-[#ECE8E1]/12 bg-[#0F1318] p-6">
                        {activeMission.screenshots ? (
                          <div>
                            <div className="mb-3 flex items-center justify-between">
                              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4655]">
                                LIVE DEPLOYMENT CAPTURE // {activeMission.name.toUpperCase()}
                              </span>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    play('click');
                                    setRapidResqView('hero');
                                  }}
                                  className={`px-3 py-1 font-mono-tech text-[10px] font-semibold transition ${
                                    rapidResqView === 'hero'
                                      ? 'bg-[#FF4655] text-white'
                                      : 'border border-[#ECE8E1]/15 bg-[#151A22] text-[#9AA4B2]'
                                  }`}
                                >
                                  {lang === 'hi'
                                    ? activeMission.screenshots.primaryLabelHi
                                    : activeMission.screenshots.primaryLabel}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    play('click');
                                    setRapidResqView('map');
                                  }}
                                  className={`px-3 py-1 font-mono-tech text-[10px] font-semibold transition ${
                                    rapidResqView === 'map'
                                      ? 'bg-[#FF4655] text-white'
                                      : 'border border-[#ECE8E1]/15 bg-[#151A22] text-[#9AA4B2]'
                                  }`}
                                >
                                  {lang === 'hi'
                                    ? activeMission.screenshots.secondaryLabelHi
                                    : activeMission.screenshots.secondaryLabel}
                                </button>
                              </div>
                            </div>

                            <div className="clip-tactical overflow-hidden border border-[#ECE8E1]/15 bg-[#080A0D]">
                              <img
                                src={
                                  rapidResqView === 'hero'
                                    ? activeMission.screenshots.primary
                                    : activeMission.screenshots.secondary
                                }
                                alt={`${activeMission.name} ${rapidResqView} view`}
                                className={`aspect-[16/10] w-full ${
                                  rapidResqView === 'map' &&
                                  activeMission.screenshots.secondaryFit === 'contain'
                                    ? 'object-contain py-2'
                                    : 'object-cover object-top'
                                }`}
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="clip-tactical flex aspect-[16/8] flex-col items-center justify-center border border-dashed border-[#ECE8E1]/20 bg-[#080A0D] p-6 text-center">
                            <Layers className="mb-3 h-10 w-10 text-[#FF4655]/70" />
                            <p className="font-mono-tech text-xs tracking-[0.2em] text-[#FF4655]">
                              {t.missions.placeholderBadge}
                            </p>
                            <p className="mt-2 font-display text-2xl font-bold text-[#ECE8E1]">
                              {t.missions.placeholderTitle}
                            </p>
                          </div>
                        )}

                        <div className="mt-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-3xl font-bold tracking-wide text-[#ECE8E1]">
                              {activeMission.number} // {activeMission.name}
                            </h3>
                            <span className="font-mono-tech text-xs text-[#9AA4B2]">
                              {activeMission.duration}
                            </span>
                          </div>

                          <p className="mt-1 font-mono-tech text-xs text-[#FF4655]">
                            {t.missions.roleLabel}: {activeMission.role}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                            {lang === 'hi' ? activeMission.descriptionHi : activeMission.description}
                          </p>

                          <ul className="mt-4 space-y-1.5 text-xs text-[#ECE8E1]/90">
                            {(lang === 'hi'
                              ? activeMission.highlightsHi
                              : activeMission.highlights
                            ).map((hl) => (
                              <li key={hl} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF4655]" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {activeMission.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="border border-[#ECE8E1]/12 bg-[#151A22] px-2.5 py-1 font-mono-tech text-[11px] text-[#ECE8E1]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {(activeMission.liveUrl || activeMission.githubUrl) && (
                            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#ECE8E1]/10 pt-5">
                              {activeMission.liveUrl && (
                                <a
                                  href={activeMission.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => play('click')}
                                  className="clip-tactical-sm inline-flex items-center gap-2 bg-[#FF4655] px-5 py-2.5 font-mono-tech text-xs font-bold tracking-wider text-white transition hover:bg-[#FF2E42]"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  <span>{t.missions.liveDemoBtn}</span>
                                </a>
                              )}
                              {activeMission.githubUrl && (
                                <a
                                  href={activeMission.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => play('click')}
                                  className="clip-tactical-sm inline-flex items-center gap-2 border border-[#ECE8E1]/20 bg-[#151A22] px-5 py-2.5 font-mono-tech text-xs font-bold tracking-wider text-[#ECE8E1] transition hover:border-[#FF4655] hover:text-[#FF4655]"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  <span>{t.missions.sourceCodeBtn}</span>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* =========================================================
                  08: CONTACT / SECURE TRANSMISSION
                 ========================================================= */}
              {activeSection === 'transmit' && (
                <section id="transmit">
                  <SectionHeader
                    code={t.contact.sectionCode}
                    title={t.contact.title}
                    subtitle={t.contact.subtitle}
                  />
                  <ContactForm prefillMessage={contactPrefill} />
                </section>
              )}

              {/* =========================================================
                  09: CONNECT / AGENT NETWORK
                 ========================================================= */}
              {activeSection === 'network' && (
                <section id="network">
                  <SectionHeader
                    code={t.network.sectionCode}
                    title={t.network.title}
                    subtitle={t.network.subtitle}
                  />

                  <div className="grid grid-cols-3 gap-5">
                    {socialChannels.map((ch) => (
                      <a
                        key={ch.id}
                        href={ch.url}
                        target={ch.url.startsWith('http') ? '_blank' : undefined}
                        rel={ch.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        onClick={() => play('click')}
                        className="clip-tactical group flex flex-col justify-between border border-[#ECE8E1]/10 bg-[#0F1318] p-5 transition hover:-translate-y-1 hover:border-[#FF4655]"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4655]">
                              {ch.code}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-[#636E7B] transition group-hover:text-[#FF4655]" />
                          </div>
                          <h3 className="mt-3 font-display text-2xl font-bold text-[#ECE8E1]">
                            {ch.label}
                          </h3>
                          <p className="mt-0.5 truncate font-mono-tech text-xs text-[#FF4655]">
                            {ch.handle}
                          </p>
                          <p className="mt-3 text-xs leading-relaxed text-[#9AA4B2]">
                            {lang === 'hi' ? ch.descHi : ch.descEn}
                          </p>
                        </div>
                        <span className="mt-4 inline-block font-mono-tech text-[11px] font-semibold text-[#ECE8E1] group-hover:text-[#FF4655]">
                          {t.network.connectAction} →
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Sector Pager & Footer */}
        <footer className="relative z-20 mx-auto w-full max-w-6xl px-10 pb-8 xl:px-14">
          <div className="flex items-center justify-between border-t border-[#ECE8E1]/10 pt-5">
            {prevItem ? (
              <button
                type="button"
                onClick={() => {
                  play('nav');
                  navigateToSection(prevItem.id);
                }}
                className="clip-tactical-sm inline-flex items-center gap-2 border border-[#ECE8E1]/15 bg-[#0F1318] px-4 py-2 font-mono-tech text-[11px] text-[#9AA4B2] transition hover:border-[#FF4655] hover:text-[#ECE8E1]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#FF4655]" />
                <span>
                  {t.sectorNav.prev}: {prevItem.label}
                </span>
              </button>
            ) : (
              <span className="font-mono-tech text-[11px] text-[#636E7B]">
                RAJKARAN // TACTICAL DOSSIER © {new Date().getFullYear()}
              </span>
            )}

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  play('protocol');
                  onOpenSecret();
                }}
                className="hidden items-center gap-1.5 font-mono-tech text-[11px] text-[#636E7B] transition hover:text-[#FF4655] xl:inline-flex"
              >
                <Terminal className="h-3.5 w-3.5 text-[#FF4655]" />
                <span>{t.controls.protocolHintDesktop}</span>
              </button>

              {nextItem && (
                <button
                  type="button"
                  onClick={() => {
                    play('nav');
                    navigateToSection(nextItem.id);
                  }}
                  className="clip-tactical-sm inline-flex items-center gap-2 bg-[#FF4655] px-4 py-2 font-mono-tech text-[11px] font-bold text-white transition hover:bg-[#FF2E42]"
                >
                  <span>
                    {t.sectorNav.next}: {nextItem.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};
