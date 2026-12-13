import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, X, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

interface SecretProtocolModalProps {
  open: boolean;
  isDesktop: boolean;
  onClose: () => void;
}

interface LogLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_COMMANDS = ['help', 'whoami', 'stack', 'rapidresq', 'note', 'clear', 'exit'];

export const SecretProtocolModal: React.FC<SecretProtocolModalProps> = ({
  open,
  isDesktop,
  onClose,
}) => {
  const { t, lang } = useLanguage();
  const { play } = useSound();
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogLine[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setLogs([
        {
          id: 1,
          kind: 'accent',
          text:
            lang === 'hi'
              ? 'PROTOCOL_X डिक्रिप्शन सक्रिय // कमांड के लिए "help" चुनें।'
              : 'PROTOCOL_X OVERRIDE ENGAGED // Type or tap "help" for telemetry commands.',
        },
      ]);
      if (isDesktop) {
        window.setTimeout(() => inputRef.current?.focus(), 120);
      }
    }
  }, [open, isDesktop, lang]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        play('click');
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, play]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    play('click');

    const nextLines: LogLine[] = [
      ...logs,
      { id: Date.now(), kind: 'cmd', text: `${t.secret.promptLabel} ${cmd}` },
    ];

    if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    if (cmd === 'exit' || cmd === 'close') {
      onClose();
      return;
    }

    const responses: Record<string, string[]> = {
      help: [
        'AVAILABLE COMMANDS:',
        '  whoami     -> Agent profile & active clearance',
        '  stack      -> Core engineering toolchain & runtime',
        '  rapidresq  -> Live architecture telemetry',
        '  note       -> Personal message from Rajkaran',
        '  clear      -> Reset terminal buffer',
        '  exit       -> Terminate secret session',
      ],
      whoami: [
        'AGENT: RAJKARAN // FULL STACK DEVELOPER',
        'INSTITUTION: AITR INDORE (B.TECH CSE - CYBER SECURITY)',
        'CERTIFICATIONS: FORTINET NSE 1 & 2, ISEA, GOOGLE CLOUD, NPTEL',
        'AVAILABILITY: OPEN TO FREELANCE & FULL-TIME ROLES (PAN-INDIA)',
      ],
      stack: [
        'UI LAYER: React 19 + TypeScript + Vite + Tailwind + Framer Motion + GSAP',
        'BACKEND : Node.js + Express + PostgreSQL + Socket.IO + REST APIs',
        'MOBILE  : Capacitor (Android) + Dedicated Mobile-First Viewport Shell',
        'SECURITY: Cyber Hygiene, Threat Landscape, Encrypted Academic Vault (key: 2005)',
      ],
      rapidresq: [
        'MISSION 01: RapidResQ — Real-Time Emergency Incident Reporting & Response',
        'ROLE      : Technical Lead (Backend & System Architecture)',
        'FEATURES  : 1-Tap SOS, 5-Step Wizard, MapLibre GIS, Socket.IO, Gemini Triage',
        'ENDPOINT  : https://rapidresq-fullstack.onrender.com/',
      ],
      note: [t.secret.personalNote],
    };

    const output = responses[cmd];
    if (output) {
      output.forEach((line, i) => {
        nextLines.push({ id: Date.now() + i + 1, kind: 'out', text: line });
      });
    } else {
      nextLines.push({
        id: Date.now() + 1,
        kind: 'accent',
        text: `Unknown command "${cmd}". Run "help" to list valid commands.`,
      });
    }

    setLogs(nextLines);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-[#080A0D]/85 p-0 backdrop-blur-sm lg:items-center lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t.secret.title}
        >
          <motion.div
            initial={isDesktop ? { opacity: 0, scale: 0.95, y: 12 } : { y: '100%' }}
            animate={isDesktop ? { opacity: 1, scale: 1, y: 0 } : { y: 0 }}
            exit={isDesktop ? { opacity: 0, scale: 0.95, y: 12 } : { y: '100%' }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className={`flex w-full flex-col border border-[#FF4655]/40 bg-[#0F1318] shadow-2xl ${
              isDesktop
                ? 'clip-tactical-lg max-h-[82vh] max-w-3xl'
                : 'max-h-[88vh] rounded-t-2xl border-b-0'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#ECE8E1]/10 bg-[#151A22] px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center border border-[#FF4655]/50 bg-[#FF4655]/15 text-[#FF4655]">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#FF4655]">
                    {t.secret.badge}
                  </p>
                  <h3 className="font-display text-lg font-bold tracking-wider text-[#ECE8E1] sm:text-xl">
                    {t.secret.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  play('click');
                  onClose();
                }}
                aria-label={t.secret.closeBtn}
                className="clip-tactical-sm inline-flex items-center gap-1.5 border border-[#ECE8E1]/20 bg-[#1D2430] px-3 py-1.5 font-mono-tech text-[11px] text-[#ECE8E1] transition hover:border-[#FF4655] hover:bg-[#FF4655]"
              >
                <X className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.secret.closeBtn}</span>
              </button>
            </div>

            {/* Personal Note Banner */}
            <div className="border-b border-[#ECE8E1]/10 bg-[#12171E] px-4 py-3 sm:px-6">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#22C55E]">
                {t.secret.personalNoteTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#ECE8E1]/90 sm:text-sm">
                {t.secret.personalNote}
              </p>
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-[#ECE8E1]/10 bg-[#0B0E12] px-4 py-2.5 sm:px-6">
              <span className="mr-1 font-mono-tech text-[10px] tracking-wider text-[#636E7B]">
                {t.secret.quickCommandsLabel}:
              </span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="border border-[#ECE8E1]/15 bg-[#151A22] px-2.5 py-1 font-mono-tech text-[11px] text-[#ECE8E1] transition hover:border-[#FF4655] hover:text-[#FF4655]"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Log */}
            <div className="min-h-[190px] flex-1 space-y-1.5 overflow-y-auto bg-[#080A0D] p-4 font-mono-tech text-xs sm:p-6">
              {logs.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.kind === 'cmd'
                      ? 'text-[#FF4655]'
                      : line.kind === 'accent'
                        ? 'text-[#22C55E]'
                        : 'whitespace-pre-wrap text-[#9AA4B2]'
                  }
                >
                  {line.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Command Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeCommand(input);
              }}
              className="flex items-center gap-2 border-t border-[#ECE8E1]/10 bg-[#151A22] px-4 py-3 sm:px-6"
            >
              <Terminal className="h-4 w-4 shrink-0 text-[#FF4655]" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.secret.inputPlaceholder}
                className="w-full bg-transparent font-mono-tech text-sm text-[#ECE8E1] placeholder-[#636E7B] focus:outline-none sm:text-xs"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="clip-tactical-sm inline-flex shrink-0 items-center gap-1 bg-[#FF4655] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-white transition hover:bg-[#FF2E42]"
              >
                <Send className="h-3 w-3" />
                <span>RUN</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
