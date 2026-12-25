import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Calendar,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  ATELIER_DETAIL_IMAGE_CLASS,
  ATELIER_DETAIL_IMAGE_URL,
  BOUTIQUE_CONFIG,
  buildTelUrl,
  buildWhatsAppUrl,
  CLIENT_LOOKS,
  COLLECTION_TABS,
  CRAFTSMANSHIP_PILLARS,
  HERO_IMAGE_CLASS,
  HERO_IMAGE_URL,
  LOOKBOOK_ITEMS,
  STOREFRONT_IMAGE_CLASS,
  STOREFRONT_IMAGE_URL,
  type CollectionCategory,
  type LookItem,
} from './data/boutique';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { EnquiryModal, type EnquiryPayload } from './components/EnquiryModal';
import { LookDetailModal } from './components/LookDetailModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';

const SHORTLIST_STORAGE_KEY = 'aman-sandhu-shortlist-v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<CollectionCategory>('bridal');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });
  const [activeEnquiry, setActiveEnquiry] = useState<EnquiryPayload | null>(null);
  const [inspectedLook, setInspectedLook] = useState<LookItem | null>(null);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [savedIds]);

  const visibleLooks = useMemo(
    () => LOOKBOOK_ITEMS.filter((item) => item.category === activeTab),
    [activeTab],
  );

  const savedLooks = useMemo(
    () => LOOKBOOK_ITEMS.filter((item) => savedIds.includes(item.id)),
    [savedIds],
  );

  const toggleSaveLook = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const openGeneralEnquiry = () => {
    setActiveEnquiry({
      title: 'General Lookbook Enquiry',
      code: 'ASB-LOOKBOOK',
      message:
        'Hello Aman Sandhu Boutique, I saw your digital lookbook and would like to enquire about your current bridal and festive collection.',
      mode: 'whatsapp',
    });
  };

  const openLookEnquiry = (look: LookItem) => {
    setInspectedLook(null);
    setActiveEnquiry({
      title: look.title,
      code: look.code,
      message: look.enquiryMessage,
      mode: 'whatsapp',
    });
  };

  const openVisitEnquiry = () => {
    setActiveEnquiry({
      title: 'Store Visit & Trial Request',
      code: 'VISIT-S17',
      message:
        'Hello Aman Sandhu Boutique, I’d like to enquire about booking a store visit / trial at your Sector 17, Chandigarh boutique. Please let me know the available options.',
      mode: 'visit',
    });
  };

  const openShortlistEnquiry = (items: LookItem[]) => {
    const summaryLines = items
      .map((item) => `• ${item.title} (${item.code})`)
      .join('\n');
    setIsShortlistOpen(false);
    setActiveEnquiry({
      title: `Shortlist Enquiry (${items.length} ${items.length === 1 ? 'Look' : 'Looks'})`,
      code: items.map((i) => i.code).join(', '),
      message: `Hello Aman Sandhu Boutique, I’m interested in the following pieces from your lookbook:\n${summaryLines}\n\nPlease share pricing, availability, and fitting options.`,
      mode: 'whatsapp',
    });
  };

  const handleTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + COLLECTION_TABS.length) % COLLECTION_TABS.length;
    setActiveTab(COLLECTION_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleClientLookClick = (code: string) => {
    const match = LOOKBOOK_ITEMS.find((item) => item.code === code);
    if (match) setInspectedLook(match);
  };

  return (
    <div id="top" className="min-h-screen bg-[#ECE4D9] text-on-surface">
      <div className="mx-auto flex min-h-screen max-w-[430px] flex-col bg-surface pb-24 sm:shadow-[0_0_0_1px_rgba(206,198,190,0.85)]">
        <Header />

        <main className="flex flex-1 flex-col">
          {/* 1. Hero / First Impression */}
          <section className="border-b border-outline-variant px-5 pb-8 pt-4">
            <div className="relative mb-4 aspect-[4/5] max-h-[420px] w-full overflow-hidden rounded-sm bg-surface-container">
              <ResilientImage
                src={HERO_IMAGE_URL}
                alt="Full-length yellow floral embroidered couture suit from Aman Sandhu Boutique"
                objectPosition="top"
                loading="eager"
                fetchPriority="high"
                fallbackLabel="Aman Sandhu Boutique"
                containerClassName="h-full w-full"
                className={HERO_IMAGE_CLASS}
              />
              <div className="absolute bottom-2 left-2 rounded-sm border border-outline-variant bg-surface/95 px-2 py-1">
                <span className="font-label text-[11px] uppercase tracking-[0.04em] text-on-surface">
                  {BOUTIQUE_CONFIG.location}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-[11px] uppercase tracking-[0.05em] text-secondary">
                {BOUTIQUE_CONFIG.tagline}
              </span>
              <h1 className="font-display text-[34px] font-medium leading-[38px] tracking-[-0.25px] text-on-surface text-balance">
                Aman Sandhu <span className="italic font-medium">Boutique</span>
              </h1>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant text-pretty">
                Bespoke Bridal &amp; Luxury Occasion Wear — curated looks made to order in our Sector 17 atelier.
              </p>

              <div className="flex flex-col gap-1.5 pt-2">
                <button
                  type="button"
                  onClick={openGeneralEnquiry}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-2 text-[14px] font-bold tracking-[0.25px] text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </button>
                <span className="text-center font-label text-[11px] text-on-surface-variant">
                  Direct boutique enquiry · No cart or account needed
                </span>
              </div>
            </div>
          </section>

          {/* Editorial Pull-Quote & Craftsmanship Strip */}
          <section className="flex flex-col gap-6 border-b border-outline-variant bg-surface-container-low px-5 py-6">
            <blockquote className="border-l-2 border-antique-gold pl-4">
              <p className="font-headline text-[22px] italic leading-[28px] text-on-surface text-pretty">
                “Hand-guided resham, sunlit silks, and unhurried fittings — crafted for celebrations that linger in memory.”
              </p>
            </blockquote>
            <div className="grid grid-cols-3 gap-2 border-t border-outline-variant pt-4">
              {CRAFTSMANSHIP_PILLARS.map((pillar) => (
                <div key={pillar.label} className="flex flex-col gap-1">
                  <span className="font-label text-[11px] tracking-[0.04em] text-secondary">
                    {pillar.label}
                  </span>
                  <span className="font-body text-[12px] leading-[17px] text-on-surface">
                    {pillar.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Curated Collections */}
          <section id="collections" className="border-b border-outline-variant px-5 py-8">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-headline text-[28px] font-medium leading-[32px] text-on-surface">
                Curated <span className="italic">Collections</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsShortlistOpen(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.04em] text-on-surface-variant transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-secondary text-secondary' : ''}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{savedIds.length > 0 ? `Saved (${savedIds.length})` : '3 Edits'}</span>
              </button>
            </div>

            {/* Tabs Component */}
            <div className="w-full">
              <div
                role="tablist"
                aria-label="Curated collections"
                className="no-scrollbar flex items-center gap-4 overflow-x-auto border-b border-outline-variant"
              >
                {COLLECTION_TABS.map((tab, index) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={isSelected}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-1 py-2 font-body text-[14px] font-bold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                        isSelected
                          ? 'border-primary text-on-surface'
                          : 'border-transparent text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Collection Panel */}
              <div
                role="tabpanel"
                id={`panel-${activeTab}`}
                aria-labelledby={`tab-${activeTab}`}
                tabIndex={0}
                className="flex flex-col gap-8 pt-6"
              >
                {visibleLooks.map((look, index) => {
                  const isSaved = savedIds.includes(look.id);
                  return (
                    <article
                      key={look.id}
                      className={`flex flex-col overflow-hidden rounded-sm border border-outline-variant ${
                        index % 2 === 1 ? 'bg-surface-container-low' : 'bg-surface'
                      }`}
                    >
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setInspectedLook(look)}
                          aria-label={`View details for ${look.title}`}
                          className="block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                        >
                          <ResilientImage
                            src={look.imageUrl}
                            alt={look.imageAlt}
                            objectPosition={look.objectPosition}
                            fallbackLabel={look.title}
                            containerClassName={`${look.aspectClass} w-full`}
                            className={look.imageClassName}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSaveLook(look.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${look.title} from shortlist`
                              : `Save ${look.title} to shortlist`
                          }
                          aria-pressed={isSaved}
                          className="absolute right-2.5 top-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface/90 text-on-surface transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <Bookmark
                            className={`h-4 w-4 ${isSaved ? 'fill-secondary text-secondary' : ''}`}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div className="flex flex-col gap-1.5 p-4">
                        <div className="flex items-center justify-between gap-2 font-label text-[12px] tabular-nums">
                          <span className="text-on-surface-variant">CODE: {look.code}</span>
                          <span className={look.isClientLook ? 'text-on-surface-variant' : 'text-secondary'}>
                            {look.priceLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setInspectedLook(look)}
                          className="flex flex-col gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <h3 className="font-title text-[21px] font-semibold leading-[26px] text-on-surface hover:text-secondary">
                            {look.title}
                          </h3>
                          <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
                            {look.shortDescription}
                          </p>
                        </button>

                        <footer className="pt-2">
                          <button
                            type="button"
                            onClick={() => openLookEnquiry(look)}
                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          >
                            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                            <span>Ask Price / Availability</span>
                          </button>
                        </footer>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 border-t border-outline-variant pt-3 font-label text-[11px] leading-[17px] text-on-surface-variant">
              {BOUTIQUE_CONFIG.priceDisclaimer}
            </p>
          </section>

          {/* 3. Custom Fitting & Trial */}
          <section className="border-b border-outline-variant bg-surface-container-low px-5 py-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <ResilientImage
                  src={ATELIER_DETAIL_IMAGE_URL}
                  alt="Hand-embroidered floral motif detail"
                  fallbackLabel="Embroidery Detail"
                  containerClassName="aspect-[4/3] w-28 shrink-0 rounded-sm border border-outline-variant"
                  className={ATELIER_DETAIL_IMAGE_CLASS}
                />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[11px] uppercase tracking-[0.04em] text-secondary">
                    Atelier Service
                  </span>
                  <h2 className="font-headline text-[26px] font-medium leading-[31px] text-on-surface">
                    Custom Fitting <span className="italic">&amp; Trials</span>
                  </h2>
                </div>
              </div>

              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant text-pretty">
                Every bridal lehenga and festive suit can be tailored to your measurements with in-store trials at our Sector 17, Chandigarh boutique (service details subject to owner confirmation).
              </p>

              <button
                type="button"
                onClick={openVisitEnquiry}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-outline bg-surface px-6 py-2 text-[14px] font-bold text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Calendar className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                <span>Book a Store Visit</span>
              </button>
            </div>
          </section>

          {/* Client & Atelier Gallery Strip */}
          <section className="flex flex-col gap-4 border-b border-outline-variant px-5 py-8">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[11px] uppercase tracking-[0.04em] text-secondary">
                  Real Celebrations
                </span>
                <h2 className="font-headline text-[26px] font-medium leading-[32px] text-on-surface">
                  Seen on <span className="italic">Clients</span>
                </h2>
              </div>
              <a
                href={BOUTIQUE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant hover:text-secondary"
              >
                <span>{BOUTIQUE_CONFIG.instagramHandle}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 items-start gap-4">
              {CLIENT_LOOKS.map((client, index) => (
                <figure key={client.id} className={`flex flex-col gap-1.5 ${index === 1 ? 'pt-6' : ''}`}>
                  <button
                    type="button"
                    onClick={() => handleClientLookClick(client.code)}
                    aria-label={`Inspect ${client.title}`}
                    className="block w-full overflow-hidden rounded-sm border border-outline-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <ResilientImage
                      src={client.imageUrl}
                      alt={client.imageAlt}
                      objectPosition={client.objectPosition}
                      fallbackLabel={client.title}
                      containerClassName="aspect-[3/4] w-full"
                      className={client.imageClassName}
                    />
                  </button>
                  <figcaption className="font-body text-[12px] leading-[17px] text-on-surface-variant">
                    <span className="font-headline text-[15px] italic text-on-surface">
                      {client.title}
                    </span>{' '}
                    — {client.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="font-label text-[11px] leading-[16px] text-on-surface-variant">
              Client photographs published only with owner &amp; customer consent before launch.
            </p>
          </section>

          {/* 4. Store Proof & Location */}
          <section id="store-location" className="border-b border-outline-variant px-5 py-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[11px] uppercase tracking-[0.04em] text-secondary">
                  Visit the Boutique
                </span>
                <h2 className="font-headline text-[26px] font-medium leading-[32px] text-on-surface">
                  {BOUTIQUE_CONFIG.location}
                </h2>
              </div>

              <ResilientImage
                src={STOREFRONT_IMAGE_URL}
                alt="Aman Sandhu Boutique brick storefront with potted plants in Sector 17, Chandigarh"
                fallbackLabel="Sector 17 Storefront"
                containerClassName="aspect-[16/10] w-full rounded-sm border border-outline-variant"
                className={STOREFRONT_IMAGE_CLASS}
              />

              {/* Business Details Card */}
              <div className="flex flex-col gap-2.5 rounded-sm border border-outline-variant bg-surface-container-low p-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-label text-[11px] uppercase text-on-surface-variant">
                    Demo Location
                  </span>
                  <span className="text-right font-body text-[14px] font-bold text-on-surface">
                    {BOUTIQUE_CONFIG.location}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-outline-variant pt-2.5">
                  <span className="font-label text-[11px] uppercase text-on-surface-variant">
                    Other Listings
                  </span>
                  <span className="text-right font-body text-[13px] text-on-surface-variant">
                    {BOUTIQUE_CONFIG.otherListedLocations.join(' · ')}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-outline-variant pt-2.5">
                  <span className="font-label text-[11px] uppercase text-on-surface-variant">
                    Bridal From
                  </span>
                  <span className="text-right font-body text-[13px] text-on-surface tabular-nums">
                    {BOUTIQUE_CONFIG.startingPriceNote}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-outline-variant pt-2.5">
                  <span className="font-label text-[11px] uppercase text-on-surface-variant">
                    WhatsApp
                  </span>
                  <a
                    href={buildWhatsAppUrl('Hello Aman Sandhu Boutique, I saw your digital lookbook and would like to enquire.') ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-[12px] text-on-surface tabular-nums hover:text-secondary"
                  >
                    <span>{BOUTIQUE_CONFIG.storePhone}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-outline-variant pt-2.5">
                  <span className="font-label text-[11px] uppercase text-on-surface-variant">
                    Instagram
                  </span>
                  <a
                    href={BOUTIQUE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-[12px] text-on-surface hover:text-secondary"
                  >
                    <span>{BOUTIQUE_CONFIG.instagramHandle}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Google Maps Link Card */}
              <a
                href={BOUTIQUE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-sm border border-outline bg-surface-container p-4 transition-colors duration-150 hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <MapPin className="h-5 w-5 shrink-0 text-secondary" strokeWidth={1.75} aria-hidden="true" />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-body text-[14px] font-bold text-on-surface">
                    Open in Google Maps
                  </span>
                  <span className="font-label text-[11px] leading-[16px] text-on-surface-variant">
                    Get directions to Aman Sandhu Boutique
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              </a>
            </div>
          </section>
        </main>

        {/* 5. Footer */}
        <footer className="flex flex-col gap-3 bg-surface-container-low px-5 py-8">
          <div className="flex flex-col gap-1">
            <span className="font-title text-[20px] font-semibold text-on-surface">
              {BOUTIQUE_CONFIG.brandName}
            </span>
            <p className="font-headline text-[14px] italic text-on-surface-variant">
              {BOUTIQUE_CONFIG.tagline} · {BOUTIQUE_CONFIG.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-label text-[11px] text-on-surface-variant">
            <a
              href={BOUTIQUE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-on-surface"
            >
              {BOUTIQUE_CONFIG.instagramHandle}
            </a>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <button type="button" onClick={openGeneralEnquiry} className="hover:text-on-surface">
              WhatsApp
            </button>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <a
              href={BOUTIQUE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-on-surface"
            >
              Directions
            </a>
          </div>
          <p className="border-t border-outline-variant pt-3 font-label text-[11px] text-on-surface-variant">
            © {BOUTIQUE_CONFIG.brandName} · Prototype lookbook with demo assets.
          </p>
        </footer>

        {/* 6. Sticky Mobile Action Bar */}
        <nav
          aria-label="Quick boutique contact"
          className="fixed bottom-0 left-0 right-0 z-40 mx-auto flex max-w-[430px] items-center gap-2 border-t border-outline-variant bg-surface px-5 pb-3 pt-2"
        >
          <button
            type="button"
            onClick={openGeneralEnquiry}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm bg-primary px-4 py-2 text-[14px] font-bold text-on-primary transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
          <a
            href={buildTelUrl() ?? '#'}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-outline bg-surface-container-low px-4 py-2 text-[14px] font-bold text-on-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            <span>Call Store</span>
          </a>
        </nav>

        <EnquiryModal enquiry={activeEnquiry} onClose={() => setActiveEnquiry(null)} />
        <LookDetailModal
          look={inspectedLook}
          isSaved={inspectedLook ? savedIds.includes(inspectedLook.id) : false}
          onToggleSave={toggleSaveLook}
          onClose={() => setInspectedLook(null)}
          onEnquire={openLookEnquiry}
        />
        <ShortlistDrawer
          isOpen={isShortlistOpen}
          items={savedLooks}
          onClose={() => setIsShortlistOpen(false)}
          onRemove={toggleSaveLook}
          onEnquireAll={openShortlistEnquiry}
        />
      </div>
    </div>
  );
}
