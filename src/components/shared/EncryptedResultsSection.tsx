import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, KeyRound, Eye, EyeOff, FileCheck2, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import {
  decryptSemesterVault,
  SemesterDetails,
  semesterSummaries,
} from '../../data/dossierData';
import { CredentialPreviewModal, SectionHeader } from './HUDPrimitives';

interface EncryptedResultsSectionProps {
  compact?: boolean;
}

export const EncryptedResultsSection: React.FC<EncryptedResultsSectionProps> = ({
  compact = false,
}) => {
  const { t, lang } = useLanguage();
  const { play } = useSound();

  const [unlockedMap, setUnlockedMap] = useState<Record<number, SemesterDetails> | null>(() => {
    try {
      const savedKey = sessionStorage.getItem('rajkaran_vault_key');
      return savedKey ? decryptSemesterVault(savedKey) : null;
    } catch {
      return null;
    }
  });

  const [showKeyForm, setShowKeyForm] = useState(false);
  const [passphrase, setPassphrase] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedSem, setSelectedSem] = useState<number>(4);
  const [showMarksheetModal, setShowMarksheetModal] = useState<number | null>(null);

  const isUnlocked = unlockedMap !== null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const decrypted = decryptSemesterVault(passphrase);
    if (!decrypted) {
      play('denied');
      setErrorMsg(t.academics.invalidKeyError);
      return;
    }
    play('unlock');
    setUnlockedMap(decrypted);
    setErrorMsg('');
    setShowKeyForm(false);
    setPassphrase('');
    try {
      sessionStorage.setItem('rajkaran_vault_key', '2005');
    } catch {
      // Ignore
    }
  };

  const handleLock = () => {
    play('click');
    setUnlockedMap(null);
    setShowMarksheetModal(null);
    try {
      sessionStorage.removeItem('rajkaran_vault_key');
    } catch {
      // Ignore
    }
  };

  const activeSummary = semesterSummaries.find((s) => s.sem === selectedSem) ?? semesterSummaries[0];
  const activeDetails = isUnlocked ? unlockedMap[selectedSem] : null;

  return (
    <div>
      <SectionHeader
        code={t.academics.sectionCode}
        title={t.academics.title}
        subtitle={t.academics.subtitle}
        compact={compact}
      />

      {/* Security Control Strip */}
      <div className="clip-tactical mb-6 border border-[#ECE8E1]/12 bg-[#0F1318] p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center border ${
                isUnlocked
                  ? 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]'
                  : 'border-[#FF4655]/40 bg-[#FF4655]/10 text-[#FF4655]'
              }`}
            >
              {isUnlocked ? <Unlock className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
            </div>
            <div>
              <p
                className={`font-mono-tech text-[11px] font-semibold tracking-[0.18em] ${
                  isUnlocked ? 'text-[#22C55E]' : 'text-[#FF4655]'
                }`}
              >
                {isUnlocked ? t.academics.decryptedBadge : t.academics.encryptedBadge}
              </p>
              <p className="mt-1 text-xs text-[#9AA4B2]">
                {isUnlocked
                  ? 'RGPV Bhopal · B.Tech CSE (Cyber Security) · Full Transcript Decrypted'
                  : t.academics.lockedNotice}
              </p>
            </div>
          </div>

          {!isUnlocked ? (
            <button
              type="button"
              onClick={() => {
                play('click');
                setShowKeyForm((prev) => !prev);
                setErrorMsg('');
              }}
              className="clip-tactical-sm inline-flex shrink-0 items-center justify-center gap-2 bg-[#FF4655] px-4 py-2.5 font-mono-tech text-xs font-semibold tracking-wider text-white transition hover:bg-[#FF2E42]"
            >
              <KeyRound className="h-4 w-4" />
              <span>{t.academics.unlockBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleLock}
              className="clip-tactical-sm inline-flex shrink-0 items-center justify-center gap-2 border border-[#ECE8E1]/20 bg-[#151A22] px-4 py-2.5 font-mono-tech text-xs font-semibold tracking-wider text-[#ECE8E1] transition hover:border-[#FF4655] hover:text-[#FF4655]"
            >
              <Lock className="h-4 w-4" />
              <span>{t.academics.lockBtn}</span>
            </button>
          )}
        </div>

        {/* Decryption Key Input Bar */}
        <AnimatePresence>
          {showKeyForm && !isUnlocked && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleUnlock}
              className="overflow-hidden"
            >
              <div className="mt-4 border-t border-[#ECE8E1]/10 pt-4">
                <p className="mb-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#636E7B]">
                  {t.academics.hintText}
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    value={passphrase}
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={t.academics.passphrasePlaceholder}
                    className="flex-1 border border-[#ECE8E1]/20 bg-[#080A0D] px-3.5 py-2.5 font-mono-tech text-base text-[#ECE8E1] placeholder-[#636E7B] focus:border-[#FF4655] focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="clip-tactical-sm bg-[#FF4655] px-5 py-2.5 font-mono-tech text-xs font-bold tracking-[0.16em] text-white transition hover:bg-[#FF2E42]"
                  >
                    {t.academics.submitKeyBtn}
                  </button>
                </div>
                {errorMsg && (
                  <div className="mt-2.5 flex items-center gap-2 font-mono-tech text-xs text-[#FF4655]">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* 4 Semester Summary Cards (Locked: ONLY SGPA & CGPA shown per semester) */}
      <div className={`grid gap-3.5 ${compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'}`}>
        {semesterSummaries.map((item) => {
          const isSelected = selectedSem === item.sem && isUnlocked;
          return (
            <button
              key={item.sem}
              type="button"
              onClick={() => {
                play('click');
                setSelectedSem(item.sem);
                if (!isUnlocked) {
                  setShowKeyForm(true);
                }
              }}
              className={`clip-tactical group relative border p-4 text-left transition ${
                isSelected
                  ? 'border-[#FF4655] bg-[#151A22]'
                  : 'border-[#ECE8E1]/10 bg-[#0F1318] hover:border-[#ECE8E1]/30'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#FF4655]">
                  {t.academics.semesterWord} 0{item.sem}
                </span>
                {isUnlocked ? (
                  <FileCheck2 className="h-4 w-4 text-[#22C55E]" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-[#636E7B]" />
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-[#ECE8E1]/10 pt-3">
                <div>
                  <p className="font-mono-tech text-[10px] text-[#636E7B]">{t.academics.sgpaLabel}</p>
                  <p className="font-display text-2xl font-bold text-[#ECE8E1] sm:text-3xl">
                    {item.sgpa}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] text-[#636E7B]">{t.academics.cgpaLabel}</p>
                  <p className="font-display text-2xl font-bold text-[#FF4655] sm:text-3xl">
                    {item.cgpa}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between font-mono-tech text-[10px] text-[#9AA4B2]">
                <span>{lang === 'hi' ? item.sessionHi : item.session}</span>
                {!isUnlocked && <span className="text-[#636E7B]">LOCKED</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Decrypted Detailed Subject Breakdown & Official Marksheet Viewer (ONLY rendered when unlocked with 2005) */}
      <AnimatePresence>
        {isUnlocked && activeDetails && (
          <motion.div
            key={selectedSem}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22 }}
            className="clip-tactical mt-5 border border-[#FF4655]/30 bg-[#0F1318] p-4 sm:p-6"
          >
            <div className="mb-4 flex flex-col gap-3 border-b border-[#ECE8E1]/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#22C55E]">
                  DECRYPTED // {t.academics.semesterWord} 0{activeSummary.sem} ·{' '}
                  {lang === 'hi' ? activeSummary.sessionHi : activeSummary.session}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-4 font-mono-tech text-xs text-[#9AA4B2]">
                  <span>
                    {t.academics.creditsLabel}: <strong className="text-[#ECE8E1]">{activeSummary.credits}</strong>
                  </span>
                  <span>
                    {t.academics.resultLabel}: <strong className="text-[#22C55E]">{activeSummary.status}</strong>
                  </span>
                  <span>TYPE: {activeSummary.regStatus}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  play('click');
                  setShowMarksheetModal(selectedSem);
                }}
                className="clip-tactical-sm inline-flex items-center justify-center gap-2 border border-[#FF4655]/50 bg-[#FF4655]/15 px-4 py-2 font-mono-tech text-xs font-semibold text-[#ECE8E1] transition hover:bg-[#FF4655]"
              >
                {showMarksheetModal === selectedSem ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                <span>{t.academics.viewMarksheetBtn}</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#ECE8E1]/10 font-mono-tech text-[10px] tracking-[0.16em] text-[#636E7B]">
                    <th className="py-2 pr-3">{t.academics.codeCol}</th>
                    <th className="py-2 pr-3">{t.academics.subjectCol}</th>
                    <th className="py-2 pr-3 text-right">{t.academics.creditCol}</th>
                    <th className="py-2 text-right">{t.academics.gradeCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE8E1]/5 text-xs sm:text-sm">
                  {activeDetails.subjects.map((sub) => (
                    <tr key={sub.code} className="hover:bg-[#151A22]/70">
                      <td className="py-2.5 pr-3 font-mono-tech text-[11px] text-[#FF4655]">
                        {sub.code}
                      </td>
                      <td className="py-2.5 pr-3 text-[#ECE8E1]">{sub.name}</td>
                      <td className="py-2.5 pr-3 text-right font-mono-tech text-[#9AA4B2]">
                        {sub.credit}
                      </td>
                      <td className="py-2.5 text-right font-mono-tech font-bold text-[#ECE8E1]">
                        {sub.grade}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Marksheet Image Modal (only accessible when decrypted) */}
      <AnimatePresence>
        {isUnlocked && showMarksheetModal !== null && unlockedMap[showMarksheetModal] && (
          <CredentialPreviewModal
            fileUrl={unlockedMap[showMarksheetModal].marksheetUrl}
            fileType="image"
            title={`RGPV ${t.academics.semesterWord} 0${showMarksheetModal} — Statement of Grades`}
            subtitle={`SGPA ${semesterSummaries[showMarksheetModal - 1]?.sgpa} · CGPA ${semesterSummaries[showMarksheetModal - 1]?.cgpa}`}
            closeLabel={t.certifications.closePreview}
            onClose={() => setShowMarksheetModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
