import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Eye, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { CertificationItem, certificationsData } from '../../data/dossierData';
import { CredentialPreviewModal, SectionHeader } from './HUDPrimitives';

interface CertificationsSectionProps {
  compact?: boolean;
}

type CertFilter = 'all' | 'security' | 'cloud-data' | 'core';

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  compact = false,
}) => {
  const { t, lang } = useLanguage();
  const { play } = useSound();
  const [filter, setFilter] = useState<CertFilter>('all');
  const [preview, setPreview] = useState<CertificationItem | null>(null);

  const visibleCerts =
    filter === 'all'
      ? certificationsData
      : certificationsData.filter((c) => c.category === filter);

  const filterTabs: { id: CertFilter; label: string }[] = [
    { id: 'all', label: t.certifications.filterAll },
    { id: 'security', label: t.certifications.filterSecurity },
    { id: 'cloud-data', label: t.certifications.filterCloudData },
    { id: 'core', label: t.certifications.filterCore },
  ];

  return (
    <div>
      <SectionHeader
        code={t.certifications.sectionCode}
        title={t.certifications.title}
        subtitle={t.certifications.subtitle}
        compact={compact}
      />

      {/* Category Filter Rail */}
      <div className="mb-5 flex flex-wrap gap-2">
        {filterTabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                play('click');
                setFilter(tab.id);
              }}
              className={`clip-tactical-sm border px-3.5 py-2 font-mono-tech text-[11px] font-semibold tracking-wider transition ${
                active
                  ? 'border-[#FF4655] bg-[#FF4655] text-white'
                  : 'border-[#ECE8E1]/15 bg-[#0F1318] text-[#9AA4B2] hover:border-[#ECE8E1]/35 hover:text-[#ECE8E1]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Certifications Grid */}
      <div
        className={`grid gap-4 ${
          compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
        }`}
      >
        {visibleCerts.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.2) }}
            className="clip-tactical flex flex-col justify-between border border-[#ECE8E1]/10 bg-[#0F1318] p-4 transition hover:border-[#FF4655]/50 sm:p-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 border border-[#FF4655]/40 bg-[#FF4655]/10 px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-[#FF4655]">
                  <ShieldCheck className="h-3 w-3" />
                  {cert.badge}
                </span>
                <span className="font-mono-tech text-[10px] text-[#636E7B]">{cert.date}</span>
              </div>

              <h3 className="font-tactical text-lg font-bold leading-snug text-[#ECE8E1]">
                {lang === 'hi' ? cert.titleHi : cert.title}
              </h3>

              <div className="mt-3 space-y-1.5 font-mono-tech text-[11px]">
                <p className="text-[#9AA4B2]">
                  <span className="text-[#636E7B]">{t.certifications.issuerLabel}: </span>
                  {cert.issuer}
                </p>
                <p className="truncate text-[#9AA4B2]">
                  <span className="text-[#636E7B]">{t.certifications.idLabel}: </span>
                  {cert.credentialId}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                play('click');
                setPreview(cert);
              }}
              className="clip-tactical-sm mt-4 inline-flex w-full items-center justify-center gap-2 border border-[#ECE8E1]/15 bg-[#151A22] px-3 py-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-[#ECE8E1] transition hover:border-[#FF4655] hover:bg-[#FF4655]/15 hover:text-[#FF4655]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{t.certifications.inspectBtn}</span>
              <Award className="h-3.5 w-3.5 opacity-60" />
            </button>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {preview && (
          <CredentialPreviewModal
            fileUrl={preview.fileUrl}
            fileType={preview.fileType}
            title={lang === 'hi' ? preview.titleHi : preview.title}
            subtitle={`${preview.issuer} · ${preview.credentialId}`}
            closeLabel={t.certifications.closePreview}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
