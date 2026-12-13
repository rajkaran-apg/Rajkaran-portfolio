import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { useSound } from '../../context/SoundContext';

interface SectionHeaderProps {
  code: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ code, title, subtitle, compact }) => (
  <div className={compact ? 'mb-5' : 'mb-8'}>
    <div className="mb-2 flex items-center gap-2.5">
      <span className="inline-block h-2 w-2 bg-[#FF4655]" />
      <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#FF4655] uppercase">
        {code}
      </span>
      <span className="h-[1px] flex-1 bg-gradient-to-r from-[#FF4655]/40 to-transparent" />
    </div>
    <h2
      className={`font-display font-bold tracking-[0.06em] text-[#ECE8E1] uppercase ${
        compact ? 'text-2xl leading-tight' : 'text-4xl lg:text-5xl leading-none'
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-2.5 max-w-2xl text-[#9AA4B2] ${compact ? 'text-xs leading-relaxed' : 'text-sm leading-relaxed'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

interface CredentialModalProps {
  fileUrl: string;
  fileType: 'pdf' | 'image';
  title: string;
  subtitle?: string;
  closeLabel: string;
  onClose: () => void;
}

export const CredentialPreviewModal: React.FC<CredentialModalProps> = ({
  fileUrl,
  fileType,
  title,
  subtitle,
  closeLabel,
  onClose,
}) => {
  const { play } = useSound();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A0D]/90 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="clip-tactical flex h-[86vh] w-full max-w-4xl flex-col border border-[#ECE8E1]/15 bg-[#0F1318] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#ECE8E1]/10 bg-[#151A22] px-4 py-3 sm:px-6">
          <div className="min-w-0 pr-3">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4655] uppercase">
              VERIFIED ARTIFACT
            </p>
            <h3 className="truncate font-tactical text-base font-bold tracking-wide text-[#ECE8E1] sm:text-lg">
              {title}
            </h3>
            {subtitle && <p className="truncate font-mono-tech text-[11px] text-[#9AA4B2]">{subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => play('click')}
              className="clip-tactical-sm inline-flex items-center gap-1.5 border border-[#ECE8E1]/20 bg-[#1D2430] px-3 py-1.5 font-mono-tech text-[11px] text-[#ECE8E1] transition hover:border-[#FF4655] hover:text-[#FF4655]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">RAW FILE</span>
            </a>
            <button
              type="button"
              onClick={() => {
                play('click');
                onClose();
              }}
              aria-label={closeLabel}
              className="clip-tactical-sm inline-flex items-center gap-1 border border-[#FF4655]/50 bg-[#FF4655]/15 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#ECE8E1] transition hover:bg-[#FF4655]"
            >
              <X className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{closeLabel}</span>
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto bg-[#080A0D] p-2 sm:p-4">
          {fileType === 'image' ? (
            <img
              src={fileUrl}
              alt={title}
              className="mx-auto max-h-full w-auto border border-[#ECE8E1]/10 object-contain"
            />
          ) : (
            <iframe
              src={`${fileUrl}#view=FitH`}
              title={title}
              className="h-full min-h-[60vh] w-full border border-[#ECE8E1]/10 bg-white"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
