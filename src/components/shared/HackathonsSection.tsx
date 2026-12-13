import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flag, Eye, Users, Calendar } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { HackathonItem, hackathonsData } from '../../data/dossierData';
import { CredentialPreviewModal, SectionHeader } from './HUDPrimitives';

interface HackathonsSectionProps {
  compact?: boolean;
}

export const HackathonsSection: React.FC<HackathonsSectionProps> = ({ compact = false }) => {
  const { t, lang } = useLanguage();
  const { play } = useSound();
  const [preview, setPreview] = useState<HackathonItem | null>(null);

  return (
    <div>
      <SectionHeader
        code={t.hackathons.sectionCode}
        title={t.hackathons.title}
        subtitle={t.hackathons.subtitle}
        compact={compact}
      />

      <div
        className={`grid gap-4 ${
          compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {hackathonsData.map((hack, idx) => (
          <motion.article
            key={hack.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.05, 0.2) }}
            className="clip-tactical flex flex-col justify-between border border-[#ECE8E1]/10 bg-[#0F1318] p-5 transition hover:border-[#FF4655]/50"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#FF4655]">
                  <Flag className="h-3.5 w-3.5" />
                  {hack.code}
                </span>
                <span className="inline-flex items-center gap-1 border border-[#ECE8E1]/15 bg-[#151A22] px-2 py-0.5 font-mono-tech text-[10px] text-[#9AA4B2]">
                  <Calendar className="h-3 w-3" />
                  {hack.year}
                </span>
              </div>

              <h3 className="font-tactical text-xl font-bold text-[#ECE8E1]">{hack.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9AA4B2] sm:text-sm">
                {lang === 'hi' ? hack.summaryHi : hack.summary}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-1.5 border-t border-[#ECE8E1]/10 pt-3 font-mono-tech text-[11px] sm:grid-cols-2">
                <p className="text-[#9AA4B2]">
                  <span className="text-[#636E7B]">{t.hackathons.organizerLabel}: </span>
                  {hack.organizer}
                </p>
                <p className="inline-flex items-center gap-1.5 text-[#9AA4B2]">
                  <Users className="h-3 w-3 text-[#FF4655]" />
                  <span>{hack.team}</span>
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#ECE8E1]/10 pt-3">
              <span className="font-mono-tech text-[10px] tracking-wider text-[#636E7B]">
                {lang === 'hi' ? hack.scopeHi : hack.scope}
              </span>
              <button
                type="button"
                onClick={() => {
                  play('click');
                  setPreview(hack);
                }}
                className="clip-tactical-sm inline-flex items-center gap-1.5 border border-[#FF4655]/45 bg-[#FF4655]/15 px-3.5 py-2 font-mono-tech text-[11px] font-semibold text-[#ECE8E1] transition hover:bg-[#FF4655]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{t.hackathons.viewProofBtn}</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {preview && (
          <CredentialPreviewModal
            fileUrl={preview.fileUrl}
            fileType={preview.fileType}
            title={preview.name}
            subtitle={`${preview.organizer} · ${preview.team}`}
            closeLabel={t.certifications.closePreview}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
