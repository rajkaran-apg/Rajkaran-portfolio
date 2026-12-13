import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send, AlertTriangle, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { CONTACT_EMAIL } from '../../data/dossierData';

interface ContactFormProps {
  prefillMessage?: string;
  compact?: boolean;
}

export const ContactForm: React.FC<ContactFormProps> = ({ prefillMessage, compact = false }) => {
  const { t } = useLanguage();
  const { play } = useSound();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'activation' | 'error'>(
    'idle'
  );
  const [relayDetail, setRelayDetail] = useState('');
  const [fieldError, setFieldError] = useState('');

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
    }
  }, [prefillMessage]);

  const handleCopyEmail = async () => {
    play('click');
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const validate = (): boolean => {
    if (name.trim().length < 2) {
      setFieldError(t.contact.validationName);
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setFieldError(t.contact.validationEmail);
      return false;
    }
    if (message.trim().length < 10) {
      setFieldError(t.contact.validationMessage);
      return false;
    }
    setFieldError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      play('denied');
      return;
    }

    play('click');
    setStatus('sending');
    setRelayDetail('');

    const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();

    try {
      if (web3Key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            subject: `[RAJKARAN DOSSIER] Message from ${name.trim()}`,
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms relay error');
        }
        play('unlock');
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      // FormSubmit AJAX works natively on deployed HTTPS origins (e.g. Render / Vercel)
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `[RAJKARAN DOSSIER] Inquiry from ${name.trim()}`,
          _captcha: 'false',
        }),
      });

      const data = (await res.json()) as { success?: string | boolean; message?: string };
      const msgLower = (data.message || '').toLowerCase();

      if (msgLower.includes('activat')) {
        play('unlock');
        setStatus('activation');
        setRelayDetail(data.message || '');
        return;
      }

      if (!res.ok || (data.success !== 'true' && data.success !== true)) {
        throw new Error(data.message || 'FormSubmit AJAX unavailable');
      }

      play('unlock');
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      play('denied');
      setRelayDetail(err instanceof Error ? err.message : '');
      setStatus('error');
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${name || 'Hello Rajkaran'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className={`grid gap-6 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
      {/* Direct Channel Info */}
      <div className={compact ? '' : 'lg:col-span-5'}>
        <div className="clip-tactical flex h-full flex-col justify-between border border-[#ECE8E1]/10 bg-[#0F1318] p-5 sm:p-6">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4655]">
              {t.contact.directChannelLabel}
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <Mail className="h-5 w-5 shrink-0 text-[#FF4655]" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all font-mono-tech text-sm font-semibold text-[#ECE8E1] hover:text-[#FF4655]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="clip-tactical-sm mt-4 inline-flex items-center gap-2 border border-[#ECE8E1]/20 bg-[#151A22] px-3.5 py-2 font-mono-tech text-[11px] font-semibold text-[#ECE8E1] transition hover:border-[#FF4655] hover:text-[#FF4655]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#22C55E]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
            </button>
          </div>

          <div className="mt-6 border-t border-[#ECE8E1]/10 pt-4 font-mono-tech text-[11px] text-[#9AA4B2]">
            <p className="text-[#22C55E]">● {t.identity.availability}</p>
            <p className="mt-1.5 text-[#636E7B]">
              RELAY: {import.meta.env.VITE_WEB3FORMS_KEY ? 'WEB3FORMS LIVE' : 'FORMSUBMIT / WEB3FORMS'}
            </p>
            {!import.meta.env.VITE_WEB3FORMS_KEY && (
              <p className="mt-1 text-[10px] text-[#636E7B]">{t.contact.localhostHint}</p>
            )}
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className={compact ? '' : 'lg:col-span-7'}>
        <div className="clip-tactical border border-[#ECE8E1]/10 bg-[#0F1318] p-5 sm:p-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.16em] text-[#9AA4B2]"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full border border-[#ECE8E1]/15 bg-[#080A0D] px-3.5 py-2.5 text-base text-[#ECE8E1] placeholder-[#636E7B] focus:border-[#FF4655] focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.16em] text-[#9AA4B2]"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full border border-[#ECE8E1]/15 bg-[#080A0D] px-3.5 py-2.5 text-base text-[#ECE8E1] placeholder-[#636E7B] focus:border-[#FF4655] focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.16em] text-[#9AA4B2]"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full resize-y border border-[#ECE8E1]/15 bg-[#080A0D] px-3.5 py-2.5 text-base text-[#ECE8E1] placeholder-[#636E7B] focus:border-[#FF4655] focus:outline-none sm:text-sm"
              />
            </div>

            {fieldError && (
              <div className="flex items-center gap-2 border border-[#FF4655]/40 bg-[#FF4655]/10 px-3 py-2 font-mono-tech text-xs text-[#FF4655]">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{fieldError}</span>
              </div>
            )}

            {status === 'success' && (
              <div className="border border-[#22C55E]/40 bg-[#22C55E]/10 p-3.5">
                <p className="font-mono-tech text-xs font-bold tracking-wider text-[#22C55E]">
                  {t.contact.successTitle}
                </p>
                <p className="mt-1 text-xs text-[#ECE8E1]/90">{t.contact.successBody}</p>
              </div>
            )}

            {status === 'activation' && (
              <div className="border border-[#22C55E]/40 bg-[#22C55E]/10 p-3.5">
                <p className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[#22C55E]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{t.contact.activationNoticeTitle}</span>
                </p>
                <p className="mt-1 text-xs text-[#ECE8E1]/90">{t.contact.activationNoticeBody}</p>
                {relayDetail && (
                  <p className="mt-1 font-mono-tech text-[10px] text-[#9AA4B2]">{relayDetail}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="clip-tactical-sm inline-flex w-full items-center justify-center gap-2 bg-[#FF4655] px-6 py-3 font-mono-tech text-xs font-bold tracking-[0.18em] text-white transition hover:bg-[#FF2E42] disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'sending' ? t.contact.sendingBtn : t.contact.sendBtn}</span>
            </button>
          </form>

          {/* Direct Web Relay (works even from localhost without mailto app) */}
          {status === 'error' && (
            <div className="mt-4 border border-[#FF4655]/40 bg-[#FF4655]/10 p-3.5">
              <p className="font-mono-tech text-xs font-bold tracking-wider text-[#FF4655]">
                {t.contact.errorTitle}
              </p>
              <p className="mt-1 text-xs text-[#ECE8E1]/90">{t.contact.errorFallback}</p>
              {relayDetail && (
                <p className="mt-1 font-mono-tech text-[10px] text-[#9AA4B2]">{relayDetail}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <form
                  action={`https://formsubmit.co/${CONTACT_EMAIL}`}
                  method="POST"
                  target="_blank"
                >
                  <input type="hidden" name="name" value={name} />
                  <input type="hidden" name="email" value={email} />
                  <input type="hidden" name="message" value={message} />
                  <input
                    type="hidden"
                    name="_subject"
                    value={`[RAJKARAN DOSSIER] Inquiry from ${name}`}
                  />
                  <input type="hidden" name="_captcha" value="false" />
                  <button
                    type="submit"
                    className="clip-tactical-sm inline-flex items-center gap-2 bg-[#FF4655] px-3.5 py-2 font-mono-tech text-[11px] font-semibold text-white hover:bg-[#FF2E42]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.contact.webRelaySubmit}</span>
                  </button>
                </form>

                <a
                  href={mailtoHref}
                  className="clip-tactical-sm inline-flex items-center gap-2 border border-[#ECE8E1]/20 bg-[#151A22] px-3.5 py-2 font-mono-tech text-[11px] font-semibold text-[#ECE8E1] hover:border-[#FF4655]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{t.contact.openMailClient}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
