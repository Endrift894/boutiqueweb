import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone, X } from 'lucide-react';
import { BOUTIQUE_CONFIG, buildTelUrl, buildWhatsAppUrl } from '../data/boutique';

export interface EnquiryPayload {
  title: string;
  code: string;
  message: string;
  mode: 'whatsapp' | 'call' | 'visit';
}

interface EnquiryModalProps {
  enquiry: EnquiryPayload | null;
  onClose: () => void;
}

const OCCASION_OPTIONS = [
  'Wedding / Bridal',
  'Haldi / Mehndi',
  'Festive Gathering',
  'Custom Trousseau',
];

export function EnquiryModal({ enquiry, onClose }: EnquiryModalProps) {
  const [draftMessage, setDraftMessage] = useState('');
  const [occasion, setOccasion] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!enquiry) return;
    setDraftMessage(enquiry.message);
    setOccasion('');
    setVisitDate('');
    setCopied(false);
  }, [enquiry]);

  useEffect(() => {
    if (!enquiry) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enquiry, onClose]);

  if (!enquiry) return null;

  const isCall = enquiry.mode === 'call';
  const isVisit = enquiry.mode === 'visit';
  const isConfirmed = BOUTIQUE_CONFIG.contactsConfirmed;

  const composedMessage = (() => {
    if (isCall) return draftMessage;
    const extras: string[] = [];
    if (occasion) extras.push(`Occasion: ${occasion}`);
    if (visitDate) extras.push(`Preferred visit date: ${visitDate}`);
    if (extras.length === 0) return draftMessage;
    return `${draftMessage}\n\n${extras.join(' · ')}`;
  })();

  const primaryWhatsappUrl = buildWhatsAppUrl(composedMessage, BOUTIQUE_CONFIG.whatsappNumber);
  const primaryTelUrl = buildTelUrl(BOUTIQUE_CONFIG.storePhone);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-deep-charcoal/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-5"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-t-md border border-outline bg-surface p-6 shadow-xl sm:rounded-sm sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] tracking-[0.04em] text-secondary tabular-nums">
              Ref: {enquiry.code}
            </span>
            <h3
              id="enquiry-modal-title"
              className="font-headline text-[24px] font-semibold leading-tight text-on-surface"
            >
              {enquiry.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry preview"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {isCall ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-sm border border-outline-variant bg-surface-container-low p-4">
              <p className="font-body text-[14px] leading-relaxed text-on-surface">
                {isConfirmed
                  ? `Call Aman Sandhu Boutique directly on ${BOUTIQUE_CONFIG.storePhone} for pricing, availability, and fitting appointments.`
                  : 'The published contact number below is pending owner confirmation before enabling direct customer call redirects.'}
              </p>
            </div>

            <div className="flex flex-col rounded-sm border border-outline-variant bg-surface">
              <div className="flex items-center justify-between gap-3 p-3.5">
                <div className="flex flex-col">
                  <span className="font-label text-[11px] text-on-surface-variant">
                    Published WhatsApp / Contact
                  </span>
                  <span className="font-label text-[14px] text-on-surface tabular-nums">
                    {BOUTIQUE_CONFIG.storePhone}
                  </span>
                </div>
                {primaryTelUrl && (
                  <a
                    href={primaryTelUrl}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-outline bg-surface-container-low px-3.5 py-2 text-[13px] font-bold text-on-surface transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Call</span>
                  </a>
                )}
              </div>
            </div>

            {!isConfirmed && (
              <p className="font-label text-[12px] leading-relaxed text-on-surface-variant">
                Note: Public listings also show Sector 71, Mohali and Amritsar stores. Confirm the Sector 17, Chandigarh number with the owner before launch.
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-primary px-5 py-2 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {isVisit && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] text-on-surface-variant">Occasion</span>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="min-h-[44px] rounded-sm border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="">Select (optional)</option>
                    {OCCASION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] text-on-surface-variant">
                    Preferred Date
                  </span>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="min-h-[44px] rounded-sm border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
              </div>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] text-on-surface-variant">
                Message Preview (editable)
              </span>
              <textarea
                rows={4}
                value={draftMessage}
                onChange={(e) => setDraftMessage(e.target.value)}
                className="w-full resize-none rounded-sm border border-outline-variant bg-surface-container-low p-3.5 font-body text-[14px] leading-relaxed text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            {isConfirmed && primaryWhatsappUrl ? (
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={primaryWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-outline bg-surface px-5 py-2.5 text-[14px] font-bold text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:min-w-[120px]"
                >
                  {copied ? 'Copied' : 'Copy Text'}
                </button>
              </div>
            ) : (
              <>
                <div className="rounded-sm border border-outline-variant bg-surface-container-low p-3.5">
                  <p className="font-label text-[11px] leading-relaxed text-on-surface-variant">
                    Awaiting owner confirmation: Verify the published number below belongs to Sector 17, Chandigarh before enabling automatic redirects.
                  </p>
                  <div className="mt-3 flex flex-col border-t border-outline-variant">
                    {primaryWhatsappUrl && (
                      <div className="flex items-center justify-between gap-2 pt-2.5">
                        <span className="font-label text-[12px] text-on-surface tabular-nums">
                          {BOUTIQUE_CONFIG.storePhone}
                          <span className="ml-2 text-on-surface-variant">· Published</span>
                        </span>
                        <a
                          href={primaryWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-label text-[12px] text-secondary hover:underline"
                        >
                          <span>Chat</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        <span>Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-outline bg-surface px-5 py-2.5 text-[14px] font-bold text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:min-w-[110px]"
                  >
                    Done
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
