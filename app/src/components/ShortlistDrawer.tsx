import { useEffect } from 'react';
import { MessageCircle, Trash2, X } from 'lucide-react';
import { LookItem } from '../data/boutique';
import { ResilientImage } from './ResilientImage';

interface ShortlistDrawerProps {
  isOpen: boolean;
  items: LookItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onEnquireAll: (items: LookItem[]) => void;
}

export function ShortlistDrawer({
  isOpen,
  items,
  onClose,
  onRemove,
  onEnquireAll,
}: ShortlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-deep-charcoal/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[420px] flex-col border-l border-outline bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4">
          <div className="flex flex-col">
            <h3
              id="shortlist-drawer-title"
              className="font-headline text-[24px] font-semibold text-on-surface"
            >
              Saved Shortlist
            </h3>
            <span className="font-label text-[12px] text-on-surface-variant tabular-nums">
              {items.length} {items.length === 1 ? 'look' : 'looks'} selected
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 py-12 text-center">
              <p className="font-headline text-[22px] italic text-on-surface">
                Your shortlist is quiet for now.
              </p>
              <p className="max-w-[260px] font-body text-[14px] text-on-surface-variant">
                Bookmark pieces you love to send one combined enquiry on WhatsApp.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-outline-variant">
              {items.map((item) => (
                <li key={item.id} className="flex items-start gap-4 py-4 first:pt-0">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    objectPosition={item.objectPosition}
                    fallbackLabel={item.code}
                    containerClassName="aspect-[3/4] w-20 shrink-0 rounded-sm border border-outline-variant"
                    className={item.imageClassName}
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-label text-[11px] text-on-surface-variant tabular-nums">
                      {item.code} · {item.categoryLabel}
                    </span>
                    <h4 className="font-title text-[18px] font-semibold leading-snug text-on-surface">
                      {item.title}
                    </h4>
                    <span className="font-label text-[12px] text-secondary tabular-nums">
                      {item.priceLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.title} from shortlist`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-outline-variant bg-surface-container-low px-6 py-5">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => onEnquireAll(items)}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {items.length > 0
                ? `Enquire About ${items.length} ${items.length === 1 ? 'Look' : 'Looks'}`
                : 'Select Looks to Enquire'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
