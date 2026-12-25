import { Bookmark, MessageCircle } from 'lucide-react';
import { LookItem } from '../data/boutique';
import { ResilientImage } from './ResilientImage';

interface LookCardProps {
  look: LookItem;
  isSaved: boolean;
  alternateSurface?: boolean;
  onToggleSave: (id: string) => void;
  onInspect: (look: LookItem) => void;
  onEnquire: (look: LookItem) => void;
}

export function LookCard({
  look,
  isSaved,
  alternateSurface = false,
  onToggleSave,
  onInspect,
  onEnquire,
}: LookCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-sm border border-outline-variant transition-transform duration-200 ease-editorial hover:-translate-y-0.5 ${
        alternateSurface ? 'bg-surface-container-low' : 'bg-surface'
      }`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onInspect(look)}
          aria-label={`View details for ${look.title}`}
          className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
        >
          <ResilientImage
            src={look.imageUrl}
            alt={look.imageAlt}
            objectPosition={look.objectPosition}
            fallbackLabel={look.title}
            containerClassName="aspect-[4/5] w-full"
            className="transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(look.id)}
          aria-label={
            isSaved ? `Remove ${look.title} from shortlist` : `Save ${look.title} to shortlist`
          }
          aria-pressed={isSaved}
          className={`absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
            isSaved
              ? 'border-secondary bg-surface text-secondary'
              : 'border-outline-variant/80 bg-surface/90 text-on-surface hover:bg-surface'
          }`}
        >
          <Bookmark
            className={`h-4 w-4 ${isSaved ? 'fill-secondary' : ''}`}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-label text-[12px] tabular-nums">
          <span className="text-on-surface-variant">Code: {look.code}</span>
          <span className={look.isClientLook ? 'text-on-surface-variant' : 'text-secondary'}>
            {look.priceLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onInspect(look)}
          className="flex flex-col gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <h3 className="font-title text-[21px] font-semibold leading-snug text-on-surface transition-colors duration-150 group-hover:text-secondary">
            {look.title}
          </h3>
          <p className="font-body text-[14px] leading-relaxed text-on-surface-variant">
            {look.shortDescription}
          </p>
        </button>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={() => onEnquire(look)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="whitespace-nowrap">Ask Price / Availability</span>
          </button>
        </div>
      </div>
    </article>
  );
}
