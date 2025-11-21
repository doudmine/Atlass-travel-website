export type Language = 'en' | 'fr' | 'ar' | 'zgh';

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
  zgh: string;
}

export interface LocalizedList {
  en: string[];
  fr: string[];
  ar: string[];
  zgh: string[];
}

export interface Tour {
  id: number;
  title: LocalizedText;
  description: LocalizedText;
  longDescription: LocalizedText;
  highlights: LocalizedList;
  price: string; // Price often remains numeric/symbolic, but could be localized if currency changes
  rating: number;
  imageSeed: number;
  image?: string;
  gallery?: string[];
  category: 'Agadir' | 'Taghazout' | 'Transfer' | 'Excursion';
}

export interface Testimonial {
  id: number;
  name: string;
  text: LocalizedText; // Mocking translation for testimonials for demo purposes
  date: LocalizedText;
  rating: number;
  avatarSeed: number;
}