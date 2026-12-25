import { useEffect } from 'react';
import { Bookmark, MessageCircle, X } from 'lucide-react';
import { LookItem } from '../data/boutique';
import { ResilientImage } from './ResilientImage';

interface LookDetailModalProps {
  look: LookItem | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onEnquire: (look: LookItem) => void;
}

export function LookDetailModal({
  look,
  isSaved,
  onToggleSave,
  onClose,
  onEnquire,
}: LookDetailModalProps) {
  useEffect(() => {
    if (!look) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [look, onClose]);

  if (!look) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="look-detail-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-deep-charcoal/65 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-[840px] overflow-y-auto rounded-t-md border border-outline bg-surface sm:rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 md:items-stretch">
          <div className="relative md:col-span-6">
            <ResilientImage
              src={look.imageUrl}
              alt={look.imageAlt}
              objectPosition={look.objectPosition}
              fallbackLabel={look.title}
              containerClassName="aspect-[4/5] w-full md:aspect-auto md:h-full md:min-h-[480px]"
              className={look.imageClassName}
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close look details"
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface/95 text-on-surface transition-colors duration-150 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:hidden"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-6 p-6 md:col-span-6 md:p-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-label text-[12px] text-on-surface-variant tabular-nums">
                  <span>{look.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{look.categoryLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close look details"
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:inline-flex"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3
                  id="look-detail-title"
                  className="font-headline text-[30px] font-medium leading-[1.15] text-on-surface text-balance"
                >
                  {look.title}
                </h3>
                <span className="font-label text-[13px] text-secondary tabular-nums">
                  {look.priceLabel}
                </span>
              </div>

              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                {look.detailNote}
              </p>

              <dl className="mt-1 flex flex-col border-t border-outline-variant text-[14px]">
                <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant py-3">
                  <dt className="font-label text-[11px] text-on-surface-variant">Fabric</dt>
                  <dd className="text-right font-body text-on-surface">{look.fabric}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant py-3">
                  <dt className="font-label text-[11px] text-on-surface-variant">Craft</dt>
                  <dd className="text-right font-body text-on-surface">{look.embroidery}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant py-3">
                  <dt className="font-label text-[11px] text-on-surface-variant">Order Notes</dt>
                  <dd className="text-right font-body text-on-surface-variant">{look.leadTime}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onEnquire(look)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Ask Price / Availability</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(look.id)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-outline bg-surface px-5 py-2 text-[14px] font-bold text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'fill-secondary text-secondary' : ''}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved to Shortlist' : 'Save to Shortlist'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
