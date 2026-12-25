export type CollectionCategory = 'bridal' | 'festive' | 'trousseau';

export interface LookItem {
  id: string;
  code: string;
  title: string;
  category: CollectionCategory;
  categoryLabel: string;
  priceLabel: string;
  shortDescription: string;
  detailNote: string;
  fabric: string;
  embroidery: string;
  leadTime: string;
  aspectClass: 'aspect-[4/5]' | 'aspect-[3/4]' | 'aspect-[4/3]';
  imageUrl: string;
  imageAlt: string;
  imageClassName?: string;
  objectPosition?: 'top' | 'center';
  enquiryMessage: string;
  isClientLook?: boolean;
}

export interface ClientLook {
  id: string;
  title: string;
  caption: string;
  code: string;
  imageUrl: string;
  imageAlt: string;
  imageClassName?: string;
  objectPosition?: 'top' | 'center';
}

export interface BoutiqueConfig {
  brandName: string;
  shortName: string;
  businessType: string;
  tagline: string;
  location: string;
  otherListedLocations: string[];
  locationNote: string;
  contactsConfirmed: boolean;
  whatsappNumber: string;
  storePhone: string;
  storeHours: string;
  startingPriceNote: string;
  instagramHandle: string;
  instagramUrl: string;
  mapsUrl: string;
  priceDisclaimer: string;
}

const cleanEnv = (value: string | undefined): string => (value ?? '').trim();
const digitsOnly = (value: string): string => value.replace(/[^\d]/g, '');

const envWhatsapp = cleanEnv(import.meta.env.VITE_WHATSAPP_NUMBER);
const envPhone = cleanEnv(import.meta.env.VITE_STORE_PHONE);

export const BOUTIQUE_CONFIG: BoutiqueConfig = {
  brandName: 'Aman Sandhu Boutique',
  shortName: 'Aman Sandhu',
  businessType: 'Indian designer suits and couture',
  tagline: 'Indian Couture, Defined by Legacy',
  location: 'Sector 71, Mohali',
  otherListedLocations: ['Amritsar'],
  locationNote:
    'Public listings also identify a store in Amritsar. Confirm the Sector 71, Mohali address and map pin with the boutique.',
  contactsConfirmed: cleanEnv(import.meta.env.VITE_CONTACTS_CONFIRMED).toLowerCase() !== 'false',
  whatsappNumber: digitsOnly(envWhatsapp || '+91 79860 01228'),
  storePhone: envPhone || '+91 79860 01228',
  storeHours: cleanEnv(import.meta.env.VITE_STORE_HOURS),
  startingPriceNote: '₹9,000 (WeddingWire listing)',
  instagramHandle: '@amansandhuboutique',
  instagramUrl:
    cleanEnv(import.meta.env.VITE_INSTAGRAM_URL) ||
    'https://www.instagram.com/amansandhuboutique/',
  mapsUrl:
    cleanEnv(import.meta.env.VITE_MAPS_URL) ||
    'https://www.google.com/maps/search/?api=1&query=Aman%20Sandhu%20Boutique%20Sector%2071%20Mohali',
  priceDisclaimer:
    'Note: Bridal starting price from ₹9,000 per WeddingWire listing. Indicative piece estimates (₹9,000–₹40,000) are demo placeholders requiring boutique confirmation.',
};

export function buildWhatsAppUrl(message: string, number?: string): string | null {
  const target = digitsOnly(number ?? BOUTIQUE_CONFIG.whatsappNumber);
  if (!target) return null;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phone?: string): string | null {
  const digits = (phone ?? BOUTIQUE_CONFIG.storePhone).replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : null;
}

// Original boutique lookbook assets uploaded to /public/assets/aistudio/
export const HERO_IMAGE_URL = '/assets/aistudio/01_instagram_yellow_floral_6930b4e2.webp';
export const BRIDAL_AQUA_IMAGE_URL = '/assets/aistudio/02_instagram_aqua_embroidered_747caab0.webp';
export const FESTIVE_MUSTARD_IMAGE_URL = '/assets/aistudio/03_catalogue_mustard_suit_8803252e.webp';
export const FESTIVE_AQUA_IMAGE_URL = '/assets/aistudio/04_catalogue_aqua_dupatta_2bfb06db.webp';
export const CUSTOMER_YELLOW_IMAGE_URL = '/assets/aistudio/05_customer_yellow_look_6f9316b9.webp';
export const ATELIER_DETAIL_IMAGE_URL = '/assets/aistudio/08_fabric_embroidery_detail_18091538.webp';
export const STOREFRONT_IMAGE_URL = '/assets/aistudio/07_boutique_storefront_786664bd.webp';

// Framing helpers keep subjects centered and trim screenshot edges/icons cleanly without altering source files
export const HERO_IMAGE_CLASS = 'object-[60%_14%] scale-[1.12] origin-[72%_20%]';
export const BRIDAL_AQUA_IMAGE_CLASS = 'object-[60%_12%] scale-[1.12] origin-[72%_18%]';
export const FESTIVE_MUSTARD_IMAGE_CLASS = 'object-[50%_14%] scale-[1.07] origin-[50%_0%]';
export const FESTIVE_AQUA_IMAGE_CLASS = 'object-[50%_14%] scale-[1.07] origin-[50%_0%]';
export const CUSTOMER_YELLOW_IMAGE_CLASS = 'object-[50%_16%] scale-[1.12] origin-[65%_92%]';
export const ATELIER_DETAIL_IMAGE_CLASS = 'object-[47%_58%] scale-[1.78] origin-[47%_62%]';
export const STOREFRONT_IMAGE_CLASS = 'object-[22%_52%] scale-[1.08] origin-[12%_52%]';

export const COLLECTION_TABS: Array<{ id: CollectionCategory; label: string }> = [
  { id: 'bridal', label: 'Bridal Lehengas' },
  { id: 'festive', label: 'Festive Suits' },
  { id: 'trousseau', label: 'Custom Trousseau' },
];

export const LOOKBOOK_ITEMS: LookItem[] = [
  {
    id: 'asb-02',
    code: 'ASB-02',
    title: 'Feroza Embroidered Lehenga Set',
    category: 'bridal',
    categoryLabel: 'Bridal Lehengas',
    priceLabel: 'Demo est. ₹28,000+',
    shortDescription:
      'Aqua silk ensemble paired with hand-finished gota and resham organza dupatta.',
    detailNote:
      'A luminous aqua bridal ensemble finished with hand-guided gota patti borders and a sheer multi-hued organza dupatta. Custom blouse cuts, skirt flair, and dupatta edging are tailored during your Sector 71, Mohali atelier fittings.',
    fabric: 'Pure Silk & Organza',
    embroidery: 'Hand-guided Gota Patti & Resham',
    leadTime: 'Made to order · Confirm timeline on WhatsApp',
    aspectClass: 'aspect-[4/5]',
    imageUrl: BRIDAL_AQUA_IMAGE_URL,
    imageAlt: 'Aqua embroidered bridal lehenga set with sheer multi-hued dupatta',
    imageClassName: BRIDAL_AQUA_IMAGE_CLASS,
    objectPosition: 'top',
    enquiryMessage:
      'Hello Aman Sandhu Boutique, I’m interested in Feroza Embroidered Lehenga Set (Code: ASB-02). Please share the price and availability.',
  },
  {
    id: 'asb-01',
    code: 'ASB-01',
    title: 'Basant Floral Couture',
    category: 'bridal',
    categoryLabel: 'Bridal Lehengas',
    priceLabel: 'Demo est. ₹24,000+',
    shortDescription: 'Sunlit hand-painted floral motifs with delicate gotta border detailing.',
    detailNote:
      'Crafted in sunlit warm yellow silk, featuring hand-painted floral botanicals highlighted with fine gota accents along the hem and dupatta. Ideal for daytime wedding ceremonies, mehndi, and celebratory gatherings.',
    fabric: 'Sunlit Pure Silk',
    embroidery: 'Hand-painted Florals & Gota Borders',
    leadTime: 'Made to order · Confirm timeline on WhatsApp',
    aspectClass: 'aspect-[3/4]',
    imageUrl: HERO_IMAGE_URL,
    imageAlt: 'Warm yellow floral painted and embroidered couture suit',
    imageClassName: HERO_IMAGE_CLASS,
    objectPosition: 'top',
    enquiryMessage:
      'Hello Aman Sandhu Boutique, I’m interested in Basant Floral Couture (Code: ASB-01). Please share the price and availability.',
  },
  {
    id: 'asb-03',
    code: 'ASB-03',
    title: 'Sarson Zari Suit',
    category: 'festive',
    categoryLabel: 'Festive Suits',
    priceLabel: 'Demo est. ₹9,000+',
    shortDescription: 'Mustard silk kurta with silver-zari neckline and rose-striped dupatta.',
    detailNote:
      'An understated mustard chanderi silk suit detailed with delicate silver-zari embroidery at the neckline and contrasted with a soft rose-striped organza dupatta.',
    fabric: 'Mustard Chanderi Silk',
    embroidery: 'Silver-zari Neckline Work',
    leadTime: 'Ready / Made to order · Confirm availability',
    aspectClass: 'aspect-[3/4]',
    imageUrl: FESTIVE_MUSTARD_IMAGE_URL,
    imageAlt: 'Mustard chanderi suit with embroidered neckline and pink striped dupatta',
    imageClassName: FESTIVE_MUSTARD_IMAGE_CLASS,
    objectPosition: 'top',
    enquiryMessage:
      'Hello Aman Sandhu Boutique, I’m interested in Sarson Zari Suit (Code: ASB-03). Please share the price and availability.',
  },
  {
    id: 'asb-04',
    code: 'ASB-04',
    title: 'Neelam Floral Dupatta Suit',
    category: 'festive',
    categoryLabel: 'Festive Suits',
    priceLabel: 'Demo est. ₹11,500+',
    shortDescription: 'Sky-aqua straight silhouette contrasted with an indigo botanical dupatta.',
    detailNote:
      'A crisp straight-cut silhouette in serene sky-aqua silk paired with a rich deep-indigo floral print dupatta framed by subtle antique borders.',
    fabric: 'Pure Silk & Printed Dupatta',
    embroidery: 'Fine Trim & Border Finishing',
    leadTime: 'Made to order · Confirm availability',
    aspectClass: 'aspect-[4/5]',
    imageUrl: FESTIVE_AQUA_IMAGE_URL,
    imageAlt: 'Aqua blue suit paired with deep indigo floral print dupatta',
    imageClassName: FESTIVE_AQUA_IMAGE_CLASS,
    objectPosition: 'top',
    enquiryMessage:
      'Hello Aman Sandhu Boutique, I’m interested in Neelam Floral Dupatta Suit (Code: ASB-04). Please share the price and availability.',
  },
  {
    id: 'asb-08',
    code: 'ASB-08',
    title: 'Bespoke Organza Trousseau',
    category: 'trousseau',
    categoryLabel: 'Custom Trousseau',
    priceLabel: '₹9,000–₹40,000 demo',
    shortDescription: 'Custom-dyed rani pink silk paired with hand-scalloped pistachio organza.',
    detailNote:
      'Designed exclusively through custom swatch consultations at our boutique. Choose from hand-dyed pure silks paired with sheer pistachio organza dupattas featuring scalloped magenta floral embroidery.',
    fabric: 'Custom-dyed Silk & Pistachio Organza',
    embroidery: 'Hand-scalloped Floral Resham',
    leadTime: 'Bespoke commission · Swatch appointment advised',
    aspectClass: 'aspect-[4/3]',
    imageUrl: ATELIER_DETAIL_IMAGE_URL,
    imageAlt: 'Close-up of sheer pistachio organza dupatta with magenta floral embroidery',
    imageClassName: ATELIER_DETAIL_IMAGE_CLASS,
    objectPosition: 'center',
    enquiryMessage:
      'Hello Aman Sandhu Boutique, I’m interested in Bespoke Organza Trousseau (Code: ASB-08). Please share the price and customization options.',
  },
  {
    id: 'asb-05',
    code: 'ASB-05',
    title: 'Haldi Tiered Anarkali',
    category: 'trousseau',
    categoryLabel: 'Custom Trousseau',
    priceLabel: 'Client look · Demo',
    shortDescription:
      'Made-to-measure tiered cotton-silk silhouette (client photo pending consent).',
    detailNote:
      'A breezy, celebratory marigold tiered anarkali tailored to measure for daytime wedding functions. Fabric weight and sleeve styling can be adapted for seasonal comfort.',
    fabric: 'Cotton-Silk Blend',
    embroidery: 'Tiered Paneling & Delicate Edging',
    leadTime: 'Made to measure · Client photo pending consent',
    aspectClass: 'aspect-[3/4]',
    imageUrl: CUSTOMER_YELLOW_IMAGE_URL,
    imageAlt: 'Client wearing tiered marigold yellow anarkali for daytime celebration',
    imageClassName: CUSTOMER_YELLOW_IMAGE_CLASS,
    objectPosition: 'top',
    isClientLook: true,
    enquiryMessage:
      'Hello Aman Sandhu Boutique, I’m interested in Haldi Tiered Anarkali (Code: ASB-05). Please share the price and availability.',
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  { label: 'FABRIC', value: 'Pure Silk & Organza' },
  { label: 'CRAFT', value: 'Resham & Gota Patti' },
  { label: 'LEGACY', value: '20 Years in Couture' },
];

export const CLIENT_LOOKS: ClientLook[] = [
  {
    id: 'client-haldi',
    title: 'Haldi Anarkali',
    caption: 'sunlit marigold tiers',
    code: 'ASB-05',
    imageUrl: CUSTOMER_YELLOW_IMAGE_URL,
    imageAlt: 'Client wearing tiered marigold yellow anarkali',
    imageClassName: CUSTOMER_YELLOW_IMAGE_CLASS,
    objectPosition: 'top',
  },
  {
    id: 'client-sarson',
    title: 'Sarson Zari',
    caption: 'rose-striped organza',
    code: 'ASB-03',
    imageUrl: FESTIVE_MUSTARD_IMAGE_URL,
    imageAlt: 'Mustard silk suit with rose-striped dupatta',
    imageClassName: FESTIVE_MUSTARD_IMAGE_CLASS,
    objectPosition: 'top',
  },
];
