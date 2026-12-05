export type ServiceCategoryId =
  | 'hair'
  | 'nails'
  | 'facials'
  | 'beauty-essentials'
  | 'spa'
  | 'bridal';

export type PageRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services' }
  | { page: 'service'; category: ServiceCategoryId; subService?: string }
  | { page: 'bridal'; packageId?: string }
  | { page: 'spa' }
  | { page: 'essentials' }
  | { page: 'gallery'; filter?: string }
  | { page: 'offers' }
  | { page: 'journal' }
  | { page: 'article'; slug: string }
  | { page: 'book'; presetService?: string; presetDetail?: string }
  | { page: 'contact' }
  | { page: 'faq' }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'not-found' };

export interface TreatmentItem {
  id: string;
  name: string;
  group: string;
  duration: string;
  price: number;
  priceLabel?: string;
  description: string;
  highlights: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  editorialIntro: string;
  ctaLabel: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  startingPrice: number;
  offeringsList: string[];
  treatments: TreatmentItem[];
  benefits: string[];
  faqs: ServiceFAQ[];
}

export interface HairStudioTab {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  startingPrice: number;
  duration: string;
  signatureItems: { name: string; price: number }[];
  image: string;
  imageAlt: string;
}

export interface BridalPackage {
  id: string;
  title: string;
  occasion: string;
  price: number;
  duration: string;
  description: string;
  inclusions: string[];
  featured?: boolean;
}

export interface GlowCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  startingPrice: number;
  duration: string;
  rituals: string[];
  image: string;
  imageAlt: string;
}

export interface BeautyProduct {
  id: string;
  name: string;
  category: string;
  volume: string;
  price: number;
  description: string;
  notes: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hair' | 'Nails' | 'Makeup' | 'Bridal' | 'Spa';
  caption: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  image: string;
  imageAlt: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: string[];
}

export interface OfferItem {
  id: string;
  title: string;
  serviceCategory: string;
  price: number;
  originalPrice?: number;
  validity: string;
  description: string;
  terms: string;
  image: string;
  imageAlt: string;
}

export interface GuestReview {
  id: string;
  name: string;
  service: string;
  location: string;
  quote: string;
  featured?: boolean;
}

export interface BagItem {
  product: BeautyProduct;
  quantity: number;
}

export interface BookingSubmission {
  referenceId: string;
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  specificTreatment: string;
  preferredDate: string;
  preferredTime: string;
  stylist: string;
  message: string;
  submittedAt: string;
}
