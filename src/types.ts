export type PageRoute =
  | '/'
  | '/cine-suntem'
  | '/ce-credem'
  | '/slujiri-si-proiecte'
  | '/programe-pentru-copii'
  | '/ajutor-pentru-comunitate'
  | '/implica-te'
  | '/televiziunea-crestina'
  | '/galerie-foto'
  | '/videoclipuri'
  | '/sustine-ne'
  | '/donatii'
  | '/undelemn-sfant'
  | '/contact'
  | '/politica-de-confidentialitate'
  | '/politica-cookies'
  | '/termeni-si-conditii'
  | '/disclaimer-si-acord-media'
  | '/admin';

export interface BankAccount {
  id: string;
  currency: 'RON' | 'EUR' | 'USD' | 'GBP';
  currencyLabel: string;
  holderName: string;
  bankName: string;
  iban: string;
  swift: string;
  reference: string;
  isPlaceholder: boolean;
}

export type PhotoCategory = 'toate' | 'comunitate' | 'renovare' | 'copii' | 'undelemn';

export interface PhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<PhotoCategory, 'toate'>;
  featured?: boolean;
}

export interface LocalVideoItem {
  id: string;
  type: 'local';
  src: string;
  poster?: string;
  title: string;
  description: string;
  orientation: 'portrait' | 'landscape';
}

export interface YouTubeVideoItem {
  id: string;
  type: 'youtube';
  youtubeId: string;
  url: string;
  title: string;
  description: string;
  format: 'video' | 'short';
}

export type VideoItem = LocalVideoItem | YouTubeVideoItem;
