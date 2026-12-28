import type { PageRoute } from '../types';
import { SITE_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';

interface LegalPageProps {
  type: 'privacy' | 'cookies' | 'terms' | 'media-disclaimer';
  onNavigate: (route: PageRoute) => void;
}

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const configs = {
    privacy: {
      kicker: 'Document legal',
      title: 'Politica de confidențialitate',
      subtitle: `Informații privind protecția datelor cu caracter personal (GDPR) pentru ${SITE_INFO.associationName}.`,
    },
    cookies: {
      kicker: 'Document legal',
      title: 'Politica cookies',
      subtitle: 'Modul în care acest site utilizează modulele cookie și stocarea locală.',
    },
    terms: {
      kicker: 'Document legal',
      title: 'Termeni și condiții',
      subtitle: 'Condițiile generale de utilizare ale site-ului Centru Creștin Hălmagiu.',
    },
    'media-disclaimer': {
      kicker: 'Document legal',
      title: 'Disclaimer și acord pentru fotografiere și filmare',
      subtitle: 'Precizări editoriale și informare privind materialele foto-video din cadrul întâlnirilor.',
    },
  };

  const meta = configs[type];

  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker={meta.kicker}
        title={meta.title}
        subtitle={meta.subtitle}
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-22 bg-transparent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
          {/* Mandatory notice to verify legal text */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-5 text-sm text-[var(--text-muted)] leading-relaxed">
            <strong className="text-[var(--text-primary)]">Mențiune importantă:</strong>{' '}
            Acest text juridic are rol orientativ și trebuie verificat, avizat și
            completat cu toate datele reale și actualizate ale asociației
            (inclusiv numărul din Registrul Asociațiilor și Fundațiilor și
            eventualul responsabil GDPR) înainte de lansarea definitivă.
          </div>

          <article className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-8 sm:p-10 space-y-6 text-sm sm:text-base text-[var(--text-body)] leading-[1.78]">
            {type === 'privacy' && (
              <>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    1. Operatorul de date
                  </h2>
                  <p>
                    {SITE_INFO.associationName}, cu sediul în {SITE_INFO.address},
                    CUI {SITE_INFO.cui}, email {SITE_INFO.email}, telefon{' '}
                    {SITE_INFO.phoneDisplay}.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    2. Ce date colectăm
                  </h2>
                  <p>
                    Acest site nu permite crearea de conturi și nu solicită
                    autentificare. Putem primi date personale doar atunci când ni
                    le transmiteți voluntar: cereri de rugăciune, mesaje de
                    contact, date pentru expedierea coletului de recunoștință
                    (nume, prenume, adresă completă, număr de telefon) sau date
                    necesare contabilității în cazul donațiilor.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    3. Scopul și temeiul prelucrării
                  </h2>
                  <p>
                    Datele sunt folosite exclusiv pentru a răspunde mesajelor
                    dumneavoastră, pentru a ne ruga conform cererilor primite,
                    pentru expedierea prin curier a sticluței de recunoștință
                    (atunci când o solicitați) și pentru îndeplinirea
                    obligațiilor legale contabile aferente donațiilor.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    4. Donațiile cu cardul (Stripe / luminavietv.ro)
                  </h2>
                  <p>
                    Donațiile cu cardul sunt direcționate către platforma
                    securizată Stripe prin site-ul nostru partener{' '}
                    {SITE_INFO.sisterSiteDisplay}. Site-ul de față nu colectează
                    și nu stochează datele cardurilor bancare.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    5. Drepturile dumneavoastră
                  </h2>
                  <p>
                    Conform Regulamentului (UE) 2016/679 (GDPR), aveți dreptul
                    de acces, rectificare, ștergere, restricționare, opoziție și
                    retragere a consimțământului. Pentru exercitarea acestor
                    drepturi ne puteți scrie la {SITE_INFO.email}. De asemenea,
                    aveți dreptul de a vă adresa ANSPDCP (dataprotection.ro).
                  </p>
                </section>
              </>
            )}

            {type === 'cookies' && (
              <>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    1. Ce sunt cookie-urile
                  </h2>
                  <p>
                    Cookie-urile sunt fișiere de mici dimensiuni salvate de
                    browserul dumneavoastră atunci când vizitați un site web,
                    folosite pentru funcționare corectă și reținerea anumitor
                    preferințe simple.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    2. Ce folosim pe acest site
                  </h2>
                  <p>
                    Utilizăm stocare locală strict necesară pentru a reține
                    alegerea dumneavoastră privind notificarea de cookie-uri. Nu
                    folosim cookie-uri de publicitate sau de urmărire
                    comportamentală.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    3. Conținut terț incorporat (YouTube)
                  </h2>
                  <p>
                    Pagina Videoclipuri încorporează materiale de pe YouTube
                    folosind modul de confidențialitate extinsă
                    (youtube-nocookie.com). La redarea unui clip, platforma
                    YouTube poate seta propriile cookie-uri conform politicilor
                    sale.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    4. Gestionarea preferințelor
                  </h2>
                  <p>
                    Puteți șterge sau bloca cookie-urile oricând din setările
                    browserului dumneavoastră.
                  </p>
                </section>
              </>
            )}

            {type === 'terms' && (
              <>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    1. Scopul site-ului
                  </h2>
                  <p>
                    Acest site are rol de prezentare și informare despre
                    activitatea, valorile și proiectele {SITE_INFO.associationName}.
                    Nu există funcționalități de autentificare sau conturi de
                    utilizator.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    2. Donații și darul de recunoștință
                  </h2>
                  <p>
                    Donațiile sunt complet voluntare și susțin activitățile
                    statutare ale asociației. Undelemnul Special Biblic (10 ml) nu se
                    vinde și nu constituie un produs comercial; este oferit
                    gratuit ca gest de recunoștință pentru primii donatori care
                    sprijină centrul cu minim 250 Lei.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    3. Linkuri externe
                  </h2>
                  <p>
                    Site-ul conține legături către portalul partener{' '}
                    {SITE_INFO.sisterSiteDisplay} și către canalul nostru
                    YouTube. Conținutul platformelor externe respectă propriile
                    lor condiții de utilizare.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    4. Drepturi de autor
                  </h2>
                  <p>
                    Fotografiile, videoclipurile originale și textele proprii
                    aparțin {SITE_INFO.associationName} și nu pot fi preluate
                    fără acord. Crezul niceo-constantinopolitan și citatele
                    biblice sunt redate cu respect din patrimoniul creștin
                    comun.
                  </p>
                </section>
              </>
            )}

            {type === 'media-disclaimer' && (
              <>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    1. Disclaimer editorial
                  </h2>
                  <p>
                    În cadrul întâlnirilor și al proiectului de televiziune
                    creștină (Lumina Vie TV – {SITE_INFO.sisterSiteDisplay}),
                    opiniile exprimate de invitați aparțin exclusiv acestora și
                    nu reprezintă automat poziția oficială a{' '}
                    {SITE_INFO.associationName}. Nu încurajăm discriminarea,
                    calomnia, denigrarea altor biserici sau atacurile la
                    persoană.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    2. Disclaimer privind undelemnul și rugăciunea
                  </h2>
                  <p>
                    Rugăciunea și ungerea cu untdelemn fac parte din practica
                    biblică de credință și nu înlocuiesc consultul, diagnosticul
                    sau tratamentul medical de specialitate. Undelemnul oferit
                    gratuit este destinat exclusiv uzului spiritual și simbolic.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    3. Acord pentru fotografiere și filmare
                  </h2>
                  <p>
                    În cadrul întâlnirilor publice și evenimentelor comunitare
                    organizate de {SITE_INFO.associationName} pot fi realizate
                    fotografii și înregistrări video în scop informativ și de
                    prezentare (site, YouTube, rețele sociale).
                  </p>
                  <p>
                    Dacă participați la o întâlnire și nu doriți să apăreți în
                    fotografii sau filmări — ori dacă doriți retragerea unei
                    imagini în care apăreți dumneavoastră sau copilul
                    dumneavoastră — vă rugăm să ne anunțați pe loc sau să ne
                    scrieți la <strong className="text-[var(--text-primary)]">{SITE_INFO.email}</strong>{' '}
                    (sau telefon/WhatsApp {SITE_INFO.phoneDisplay}), iar noi vom
                    respecta imediat solicitarea și vom elimina materialul.
                  </p>
                </section>
              </>
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
