import { MapPin } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../data/boutique';

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
      <div className="flex flex-col">
        <a
          href="#top"
          className="font-title text-[20px] font-semibold leading-[24px] tracking-tight text-on-surface"
        >
          {BOUTIQUE_CONFIG.shortName}
        </a>
        <span className="font-label text-[11px] uppercase leading-[16px] tracking-[0.04em] text-on-surface-variant">
          {BOUTIQUE_CONFIG.location}
        </span>
      </div>
      <a
        href="#store-location"
        className="inline-flex min-h-[44px] items-center gap-1 px-2 font-label text-[12px] uppercase tracking-[0.04em] text-on-surface transition-colors duration-150 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <MapPin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        <span>Visit</span>
      </a>
    </header>
  );
}
