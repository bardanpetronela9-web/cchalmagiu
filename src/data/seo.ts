import type { PageRoute } from '../types';

export const SITE_ORIGIN = 'https://cchalmagiu.ro';

export interface RouteSeoMeta {
  title: string;
  description: string;
  robots?: string;
}

export const ROUTE_SEO: Record<PageRoute, RouteSeoMeta> = {
  '/': {
    title: 'Centru Creștin – Asociația Centru Creștin Hălmagiu',
    description:
      'O Evanghelie simplă. O speranță vie în Isus Hristos. Construim în Hălmagiu o comunitate creștină deschisă tuturor. În fiecare duminică, ora 15:00 • Calea Moților nr. 108.',
  },
  '/cine-suntem': {
    title: 'Cine suntem – Centru Creștin Hălmagiu',
    description:
      'Povestea Asociației Centru Creștin Hălmagiu și transformarea fostului autoservice de pe Calea Moților nr. 108 într-un spațiu creștin primitor.',
  },
  '/ce-credem': {
    title: 'Ce credem – Centru Creștin Hălmagiu',
    description:
      'Mărturisirea noastră de credință și Crezul niceo-constantinopolitan: accent pe Cuvântul lui Dumnezeu, Isus Hristos și respect față de toți oamenii.',
  },
  '/slujiri-si-proiecte': {
    title: 'Slujiri și proiecte – Centru Creștin Hălmagiu',
    description:
      'Direcțiile de slujire ale Centrului Creștin Hălmagiu: predicare biblică, programe pentru copii, ajutor comunitar, renovare și proiectul media Lumina Vie TV.',
  },
  '/programe-pentru-copii': {
    title: 'Programe pentru copii – Centru Creștin Hălmagiu',
    description:
      'Învățătură biblică pe înțelesul copiilor, cântare și colaborare cu Vestea Bună România – AMEC într-un spațiu amenajat pentru ei în Hălmagiu.',
  },
  '/ajutor-pentru-comunitate': {
    title: 'Ajutor pentru comunitate – Centru Creștin Hălmagiu',
    description:
      'Sprijin moral, spiritual și ajutor concret pentru persoanele aflate în dificultate și persoanele cu dizabilități din zona Hălmagiu.',
  },
  '/implica-te': {
    title: 'Implică-te și voluntariat – Centru Creștin Hălmagiu',
    description:
      'Descoperă cum te poți implica ca voluntar în activitățile comunitare, programele pentru copii, renovarea centrului sau proiectul media Lumina Vie TV.',
  },
  '/televiziunea-crestina': {
    title: 'Lumina Vie TV – Proiect media creștin nondenominațional',
    description:
      'Lumina Vie TV (luminavietv.ro) este un proiect creștin nondenominațional în dezvoltare. Televiziunea proprie nu emite încă; căutăm voluntari media.',
  },
  '/galerie-foto': {
    title: 'Galerie foto – Centru Creștin Hălmagiu',
    description:
      'Fotografii reale din întâlnirile duminicale, programele cu copiii și lucrările de renovare de la Centrul Creștin Hălmagiu.',
  },
  '/videoclipuri': {
    title: 'Videoclipuri – Centru Creștin Hălmagiu',
    description:
      'Înregistrări video reale din sala centrului, din renovarea fostului autoservice și materiale de pe canalul oficial YouTube.',
  },
  '/sustine-ne': {
    title: 'Susține-ne – Centru Creștin Hălmagiu',
    description:
      'Ajută-ne să transformăm fostul autoservice într-un centru creștin primitor și să dezvoltăm programele pentru copii și comunitate.',
  },
  '/donatii': {
    title: 'Donații și transparență – Centru Creștin Hălmagiu',
    description:
      'Susține lucrarea prin card (Stripe, minim 30 Lei) sau transfer bancar în RON, EUR, USD și GBP către Asociația Centru Creștin Hălmagiu (CUI 55999818).',
  },
  '/undelemn-sfant': {
    title: 'Undelemn Special Biblic (10 ml) – Dar de recunoștință',
    description:
      'Detalii despre flaconul de Undelemn Special Biblic (10 ml) oferit gratuit, fără preț și fără vânzare, ca semn de recunoștință pentru donații de la 250 Lei.',
  },
  '/contact': {
    title: 'Contact și cereri de rugăciune – Centru Creștin Hălmagiu',
    description:
      'Datele de contact, adresa Calea Moților nr. 108 Hălmagiu, harta Google Maps și formularul confidențial pentru cereri de rugăciune și mesaje.',
  },
  '/politica-de-confidentialitate': {
    title: 'Politica de confidențialitate – Centru Creștin Hălmagiu',
    description:
      'Informații despre prelucrarea și protecția datelor cu caracter personal ale vizitatorilor site-ului cchalmagiu.ro.',
  },
  '/politica-cookies': {
    title: 'Politica cookies – Centru Creștin Hălmagiu',
    description:
      'Detalii despre cookie-urile esențiale și conținutul extern încorporat pe site-ul Asociației Centru Creștin Hălmagiu.',
  },
  '/termeni-si-conditii': {
    title: 'Termeni și condiții – Centru Creștin Hălmagiu',
    description:
      'Termenii și condițiile de utilizare ale site-ului oficial al Asociației Centru Creștin Hălmagiu.',
  },
  '/disclaimer-si-acord-media': {
    title: 'Disclaimer și acord media – Centru Creștin Hălmagiu',
    description:
      'Precizări editoriale și informații privind fotografierea și filmarea la activitățile Centrului Creștin Hălmagiu.',
  },
  '/admin': {
    title: 'Administrare – Centru Creștin Hălmagiu',
    description: 'Zonă privată de administrare.',
    robots: 'noindex, nofollow',
  },
};
