import type { BankAccount, PageRoute } from '../types';

export const SITE_INFO = {
  brandShort: 'Centru Creștin Hălmagiu',
  fullTitle: 'Centru Creștin – Asociația Centru Creștin Hălmagiu',
  associationName: 'Asociația Centru Creștin Hălmagiu',
  cui: '55999818',
  address: 'Calea Moților nr. 108, sat Hălmagiu, com. Hălmagiu, jud. Arad, cod poștal 317160',
  plusCode: '7H6M+FR Hălmagiu',
  googleMapsUrl:
    'https://www.google.com/maps/place/Centru+Cre%C8%99tin+H%C4%83lmagiu/@46.2618636,22.5768088,16.24z/data=!4m6!3m5!1s0x474f2500101bb57f:0x376054ecc633c80a!8m2!3d46.2612331!4d22.5846104!16s%2Fg%2F11nhm_ydyz?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=46.2612331,22.5846104+(Centru%20Cre%C8%99tin%20H%C4%83lmagiu)&t=&z=16&ie=UTF8&iwloc=&output=embed',
  streetViewImage: './assets/aistudio/Screenshot_2026-12-28_173104_4c012695.png',
  email: 'cchalmagiu@yahoo.com',
  phoneDisplay: '0772 211 762',
  phoneHref: 'tel:+40772211762',
  whatsappHref: 'https://wa.me/40772211762',
  scheduleTitle: 'Predicare biblică expozitivă și tematică',
  scheduleTime: 'În fiecare duminică, de la ora 15:00',
  sisterSiteName: 'Lumina Vie TV',
  sisterSiteUrl: 'https://luminavietv.ro',
  sisterSiteDisplay: 'luminavietv.ro',
  stripeDonateUrl: 'https://luminavietv.ro/doneaza',
  aiStudioDonateUrl: 'https://cchalmagi.ai.studio/#/donatii',
  youtubeChannelUrl: 'https://www.youtube.com/@CentruCrestinH%C4%83lmagiu/shorts',
  tiktokHandle: '@uncontsecund',
  tiktokProfileUrl: 'https://www.tiktok.com/@uncontsecund',
  tiktokLiveUrl: 'https://www.tiktok.com/@uncontsecund/live',
  tiktokEmbedUrl: 'https://www.tiktok.com/embed/@uncontsecund',
  oilImage: './assets/aistudio/Undelemn_sfant_10_ml_sticluta_cu_bila_de_metal_beaffd81.jpeg',
} as const;

export const EDITORIAL_IMAGES = {
  heroHall: './src/assets/images/hero_community_warm_1798639916621.jpg',
  building: './src/assets/images/center_building_warm_1798639917688.jpg',
  kidsRoom: './src/assets/images/kids_bible_warm_1798639917950.jpg',
  careHands: './src/assets/images/community_care_warm_1798639918320.jpg',
  tvStudio: './src/assets/images/tv_studio_warm_1798639919304.jpg',
  anointingOil: './src/assets/images/anointing_oil_editorial_1798639919065.jpg',
  openBible: './src/assets/images/open_bible_peace_1798473052084.jpg',
} as const;

/**
 * Conturile bancare oficiale ale Asociației Centru Creștin Hălmagiu (Banca Transilvania).
 */
export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'ron',
    currency: 'RON',
    currencyLabel: 'Lei românești (RON)',
    holderName: 'Asociația Centru Creștin Hălmagiu',
    bankName: 'Banca Transilvania',
    iban: 'RO71 BTRL RONC RT0D J040 1901',
    swift: '',
    reference: 'Donatie',
    isPlaceholder: false,
  },
  {
    id: 'eur',
    currency: 'EUR',
    currencyLabel: 'Euro (EUR)',
    holderName: 'Asociația Centru Creștin Hălmagiu',
    bankName: 'Banca Transilvania',
    iban: 'RO18 BTRL EURC RT0D J040 1901',
    swift: '',
    reference: 'Donatie',
    isPlaceholder: false,
  },
  {
    id: 'usd',
    currency: 'USD',
    currencyLabel: 'Dolari americani (USD)',
    holderName: 'Asociația Centru Creștin Hălmagiu',
    bankName: 'Banca Transilvania',
    iban: 'RO30 BTRL USDC RT0D J040 1901',
    swift: '',
    reference: 'Donatie',
    isPlaceholder: false,
  },
  {
    id: 'gbp',
    currency: 'GBP',
    currencyLabel: 'Lire sterline (GBP)',
    holderName: 'Asociația Centru Creștin Hălmagiu',
    bankName: 'Banca Transilvania',
    iban: 'RO86 BTRL GBPC RT0D J040 1901',
    swift: '',
    reference: 'Donatie',
    isPlaceholder: false,
  },
];

export const UNDELEMN_INFO = {
  title: 'Undelemn Special Biblic — 10 ml',
  subtitle: 'Un dar de recunoștință pentru primii donatori ai Centrului Creștin Hălmagiu',
  minDonationRon: 250,
  volume: '10 ml (sticlă cu bilă metalică aplicatoare)',
  image: EDITORIAL_IMAGES.anointingOil,
  scriptureRef: 'Exodul 30:22–25',
  ingredients: [
    {
      name: 'Ulei de măsline pur',
      detail: 'Baza naturală curată a untdelemnului biblic, folosită pentru ungere și rugăciune.',
    },
    {
      name: 'Smirnă (mir)',
      detail: 'Rășină aromatică prețioasă menționată în Sfânta Scriptură.',
    },
    {
      name: 'Scorțișoară aromată',
      detail: 'Aromă caldă, preparată în proporție biblică alături de celelalte ingrediente.',
    },
    {
      name: 'Trestie mirositoare (calamus)',
      detail: 'Ingredient vegetal aromatic specific rețetei consemnate în Exod.',
    },
    {
      name: 'Casia',
      detail: 'Scoarță parfumată tradițională, adăugată în echilibru proporțional conform Scripturii.',
    },
  ],
} as const;

export interface NavGroup {
  label: string;
  route?: PageRoute;
  children?: { label: string; route: PageRoute; description?: string }[];
}

export const PRIMARY_NAV: NavGroup[] = [
  { label: 'Acasă', route: '/' },
  {
    label: 'Despre noi',
    children: [
      { label: 'Cine suntem', route: '/cine-suntem', description: 'Povestea fostului autoservice devenit centru creștin' },
      { label: 'Ce credem', route: '/ce-credem', description: 'Crezul și mărturisirea noastră de credință' },
      { label: 'Programe pentru copii', route: '/programe-pentru-copii', description: 'Învățătură biblică și spațiul copiilor' },
      { label: 'Ajutor pentru comunitate', route: '/ajutor-pentru-comunitate', description: 'Sprijin pentru oameni și persoane cu dizabilități' },
    ],
  },
  {
    label: 'Slujiri',
    children: [
      { label: 'Slujiri și proiecte', route: '/slujiri-si-proiecte', description: 'Lucrarea noastră în zona Hălmagiu' },
      { label: 'Televiziunea creștină', route: '/televiziunea-crestina', description: 'Proiectul Lumina Vie TV (în dezvoltare)' },
      { label: 'Undelemn Special Biblic (dar)', route: '/undelemn-sfant', description: 'Sticluță de 10 ml — informații și condiții' },
    ],
  },
  { label: 'Implică-te', route: '/implica-te' },
  {
    label: 'Media',
    children: [
      { label: 'Galerie foto', route: '/galerie-foto', description: 'Fotografii reale ale centrului și comunității' },
      { label: 'Videoclipuri', route: '/videoclipuri', description: 'Înregistrări din sală, renovare și YouTube' },
    ],
  },
  { label: 'Contact', route: '/contact' },
];

export interface ActivityItem {
  id: string;
  frequency: string;
  title: string;
  details: string;
  location: string;
  status: 'confirmat' | 'la_anunt';
}

/**
 * Calendar actualizabil al activităților — conține exclusiv informații confirmate.
 * Pentru a adăuga un eveniment nou, adaugă un obiect nou în această listă.
 */
export const ACTIVITY_CALENDAR: ActivityItem[] = [
  {
    id: 'duminica-predicare',
    frequency: 'În fiecare duminică, ora 15:00',
    title: 'Predicare biblică expozitivă și tematică',
    details: 'Întâlnire creștină deschisă tuturor: Cuvântul lui Dumnezeu, cântare și rugăciune.',
    location: 'Calea Moților nr. 108, Hălmagiu',
    status: 'confirmat',
  },
  {
    id: 'programe-copii',
    frequency: 'Program anunțat din timp',
    title: 'Activități biblice pentru copii (în colaborare cu AMEC)',
    details: 'Întâlnirile speciale și orarul pentru copii se anunță direct la telefon/WhatsApp 0772 211 762.',
    location: 'Centrul Creștin Hălmagiu',
    status: 'la_anunt',
  },
  {
    id: 'lucrari-renovare',
    frequency: 'În funcție de etape și voluntari',
    title: 'Zile de lucru și renovare a spațiului',
    details: 'Voluntarii care doresc să ajute la renovare sunt invitați să se înscrie prin formularul de mai jos.',
    location: 'Calea Moților nr. 108, Hălmagiu',
    status: 'la_anunt',
  },
];

export const RENOVATION_OBJECTIVES = {
  completed: [
    'Preluarea clădirii fostului autoservice de pe Calea Moților nr. 108, Hălmagiu',
    'Amenajarea sălii principale pentru întâlnirile duminicale de la ora 15:00',
    'Demararea lucrărilor de renovare și vopsire în încăperea dedicată copiilor',
    'Dotarea de bază pentru desfășurarea predicării, închinării și întâlnirilor cu copiii',
  ],
  needed: [
    'Finalizarea lucrărilor de renovare, izolație, încălzire și finisaje interioare',
    'Amenajarea completă și mobilarea spațiului pentru activitățile copiilor',
    'Îmbunătățirea accesibilității pentru persoanele cu dizabilități',
    'Echipare tehnică și organizatorică pentru dezvoltarea proiectului media Lumina Vie TV',
  ],
} as const;

export const TV_VOLUNTEER_ROLES = [
  'Reporteri',
  'Prezentatori',
  'Cameramani',
  'Editori video / audio',
  'Tehnicieni',
  'Persoane dispuse să participe la interviuri',
] as const;

export const REAL_HOME_PHOTOS = {
  heroGathering: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.29__1__063463b1.jpeg',
  beforeExterior: './assets/aistudio/Screenshot_2026-12-28_173104_4c012695.png',
  renovationKidsRoom: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__6__2a4276ba.jpeg',
  renovationHall: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__7__8f784578.jpeg',
  kidsActivity: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__4__68ada3f5.jpeg',
  kidsNativity: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__1__4c0e37e6.jpeg',
  prayerCommunity: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__2__125639af.jpeg',
  preachingSunday: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.29_af1724c7.jpeg',
} as const;

export const LEGAL_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Politica de confidențialitate', route: '/politica-de-confidentialitate' },
  { label: 'Politica cookies', route: '/politica-cookies' },
  { label: 'Termeni și condiții', route: '/termeni-si-conditii' },
  { label: 'Disclaimer și acord fotografiere/filmare', route: '/disclaimer-si-acord-media' },
];
