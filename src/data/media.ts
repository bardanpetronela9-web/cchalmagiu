import type { PhotoItem, VideoItem } from '../types';

/**
 * Returnează calea versiunii .webp pentru imaginile locale (jpeg/jpg/png).
 */
export function toWebpSrc(src: string): string | undefined {
  if (!src.startsWith('./') || src.endsWith('.webp')) return undefined;
  return src.replace(/\.(jpe?g|png)$/i, '.webp');
}

/**
 * GALERIE FOTO — separată de galeria video, ușor de extins ulterior.
 * Pentru a adăuga imagini noi, adaugă un nou obiect în lista PHOTOS.
 */
export const PHOTOS: PhotoItem[] = [
  {
    id: 'undelemn-sfant-10ml',
    src: './assets/aistudio/Undelemn_sfant_10_ml_sticluta_cu_bila_de_metal_beaffd81.jpeg',
    title: 'Undelemn Special Biblic — 10 ml',
    caption: 'Sticluță de 10 ml cu bilă metalică, pregătită cu cele 5 componente biblice.',
    category: 'undelemn',
    featured: true,
  },
  {
    id: 'street-view-locatie',
    src: './assets/aistudio/Screenshot_2026-12-28_173104_4c012695.png',
    title: 'Locația centrului — vedere Google Street View',
    caption: 'Fostul autoservice de pe Calea Moților nr. 108 (DN76), Hălmagiu, jud. Arad — văzut din stradă.',
    category: 'renovare',
    featured: true,
  },
  {
    id: 'sala-principala-intalnire',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.29__1__063463b1.jpeg',
    title: 'Întâlnire duminicală în sala principală',
    caption: 'Predicare biblică și închinare la Centrul Creștin Hălmagiu.',
    category: 'comunitate',
    featured: true,
  },
  {
    id: 'copii-cantare-osana',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__4__68ada3f5.jpeg',
    title: 'Copiii lăudându-L pe Dumnezeu',
    caption: 'Bucuria copiilor cântând în cadrul programului desfășurat la centru.',
    category: 'copii',
    featured: true,
  },
  {
    id: 'spatiu-copii-renovare',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__6__2a4276ba.jpeg',
    title: 'Transformarea fostului autoservice',
    caption: 'Lucrări de renovare și vopsire în spațiul dedicat copiilor și activităților.',
    category: 'renovare',
    featured: true,
  },
  {
    id: 'sala-in-amenajare',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__7__8f784578.jpeg',
    title: 'Sala principală în pregătire',
    caption: 'Amenajarea scaunelor și a spațiului de întâlnire pentru comunitate.',
    category: 'renovare',
  },
  {
    id: 'moment-de-rugaciune',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__2__125639af.jpeg',
    title: 'Moment de rugăciune',
    caption: 'Ne rugăm împreună cu dragoste pentru fiecare om care ne trece pragul.',
    category: 'comunitate',
  },
  {
    id: 'copii-ieslea-craciun',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__1__4c0e37e6.jpeg',
    title: 'Copiii descoperind povestea Nașterii',
    caption: 'Curiozitate, întrebări și apropiere de povestea lui Isus Hristos.',
    category: 'copii',
  },
  {
    id: 'predicare-duminica',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.29_af1724c7.jpeg',
    title: 'Mesaj din Cuvântul lui Dumnezeu',
    caption: 'Împărtășirea Evangheliei simple în fiecare duminică de la ora 15:00.',
    category: 'comunitate',
  },
  {
    id: 'comunitate-din-sala',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.29__2__7e306b0e.jpeg',
    title: 'Oameni reuniți în părtășie',
    caption: 'Vedere laterală din timpul unei întâlniri la Centru Creștin Hălmagiu.',
    category: 'comunitate',
  },
  {
    id: 'cantare-la-microfon',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__3__5fee3635.jpeg',
    title: 'Închinare și mărturie',
    caption: 'Momente sincere de laudă și mulțumire către Dumnezeu.',
    category: 'comunitate',
  },
  {
    id: 'partasie-camera-copii',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27_d6eb4532.jpeg',
    title: 'Căldură și apropiere de oameni',
    caption: 'Întâlnire în încăperea renovată pentru copii.',
    category: 'comunitate',
  },
  {
    id: 'scena-verset-biblic',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.30_a354c996.jpeg',
    title: 'Rugăciunea are mare putere',
    caption: 'Scena pregătită pentru rugăciune și predicare (Iacov 5:16).',
    category: 'comunitate',
  },
  {
    id: 'prieteni-in-comunitate',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__5__4af251b5.jpeg',
    title: 'Prietenie și unitate',
    caption: 'Momente de părtășie și bucurie între frați și prieteni.',
    category: 'comunitate',
  },
  {
    id: 'slujitor-portret',
    src: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.30__1__47b2a7b5.jpeg',
    title: 'Pregătire pentru slujire',
    caption: 'Înainte de transmiterea mesajului biblic în comunitate.',
    category: 'comunitate',
  },
];

/**
 * GALERIE VIDEO — separată de galeria foto, ușor de extins ulterior.
 * Conține atât videoclipurile locale încărcate direct, cât și materialele de pe YouTube.
 */
export const VIDEOS: VideoItem[] = [
  {
    id: 'local-tur-centru-halmagiu',
    type: 'local',
    src: './assets/aistudio/WhatsApp_Video_2026-12-28_at_17.33.32_909b6e63.mp4',
    poster: './assets/aistudio/Screenshot_2026-12-28_173104_4c012695.png',
    title: 'Tur complet — Centrul Creștin Hălmagiu',
    description: 'Vedere de la intrare cu sigla Centru Creștin, spațiul aflat în renovare și sala principală pregătită pentru întâlnirile de duminică de la ora 15:00.',
    orientation: 'portrait',
  },
  {
    id: 'local-inchinare-sala',
    type: 'local',
    src: './assets/aistudio/WhatsApp_Video_2026-12-28_at_16.27.30_2de0cead.mp4',
    poster: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.29__1__063463b1.jpeg',
    title: 'Secvență de închinare în sala centrului',
    description: 'Moment de cântare și rugăciune filmat în sala principală a Centrului Creștin Hălmagiu.',
    orientation: 'landscape',
  },
  {
    id: 'local-renovare-zugravire',
    type: 'local',
    src: './assets/aistudio/WhatsApp_Video_2026-12-28_at_16.27.29_30f208c3.mp4',
    poster: './assets/aistudio/WhatsApp_Image_2026-12-28_at_16.27.27__6__2a4276ba.jpeg',
    title: 'Renovarea fostului autoservice',
    description: 'Pas cu pas, transformăm fosta clădire de autoservice într-un spațiu luminos și primitor pentru copii și comunitate.',
    orientation: 'portrait',
  },
  {
    id: 'yt-TGmD2cIrOhk',
    type: 'youtube',
    youtubeId: 'TGmD2cIrOhk',
    url: 'https://www.youtube.com/watch?v=TGmD2cIrOhk',
    title: 'Mesaj și prezentare — Centru Creștin Hălmagiu',
    description: 'Material video de pe canalul oficial YouTube al comunității.',
    format: 'video',
  },
  {
    id: 'yt-Uh52W2PBRxI',
    type: 'youtube',
    youtubeId: 'Uh52W2PBRxI',
    url: 'https://www.youtube.com/shorts/Uh52W2PBRxI',
    title: 'Scurt moment video — YouTube Shorts',
    description: 'Secvență scurtă distribuită pe canalul nostru de YouTube.',
    format: 'short',
  },
  {
    id: 'yt-4VBXW32NeNc',
    type: 'youtube',
    youtubeId: '4VBXW32NeNc',
    url: 'https://www.youtube.com/shorts/4VBXW32NeNc',
    title: 'Gând și mărturie — YouTube Shorts',
    description: 'Încurajare și imagini din activitatea Centrului Creștin Hălmagiu.',
    format: 'short',
  },
];

export const PHOTO_CATEGORIES: { id: 'toate' | 'comunitate' | 'renovare' | 'copii' | 'undelemn'; label: string }[] = [
  { id: 'toate', label: 'Toate fotografiile' },
  { id: 'comunitate', label: 'Comunitate și închinare' },
  { id: 'renovare', label: 'Renovarea centrului' },
  { id: 'copii', label: 'Programe copii' },
  { id: 'undelemn', label: 'Undelemn Special Biblic' },
];
