import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';
import { PageIntro } from '../components/PageIntro';

interface MinistriesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const MINISTRIES: {
  number: string;
  title: string;
  description: string;
  linkLabel?: string;
  route?: PageRoute;
}[] = [
  {
    number: '01',
    title: 'Predicarea Cuvântului lui Dumnezeu',
    description:
      'Învățătură biblică expozitivă și tematică în fiecare duminică, de la ora 15:00, prezentată simplu, clar și fidel Sfintei Scripturi.',
    linkLabel: 'Află ce credem',
    route: '/ce-credem',
  },
  {
    number: '02',
    title: 'Programe biblice pentru copii',
    description:
      'Întâlniri creative, cântări și povești biblice care îi ajută pe copii să descopere dragostea lui Dumnezeu într-un mediu sigur și vesel.',
    linkLabel: 'Vezi programele pentru copii',
    route: '/programe-pentru-copii',
  },
  {
    number: '03',
    title: 'Colaborarea cu Vestea Bună România – AMEC',
    description:
      'Lucrăm alături de Vestea Bună România – AMEC pentru a oferi copiilor materiale biblice valoroase și activități educative creștine.',
    linkLabel: 'Detalii despre colaborare',
    route: '/programe-pentru-copii',
  },
  {
    number: '04',
    title: 'Sprijinirea persoanelor cu dizabilități',
    description:
      'Dorim să fim un loc accesibil, respectuos și atent la nevoile persoanelor cu dizabilități și ale familiilor lor.',
    linkLabel: 'Ajutor pentru comunitate',
    route: '/ajutor-pentru-comunitate',
  },
  {
    number: '05',
    title: 'Renovarea centrului',
    description:
      'Transformăm pas cu pas clădirea fostului autoservice într-un centru creștin luminos, bine izolat și primitor pentru întreaga comunitate.',
    linkLabel: 'Vezi progresul în galerie',
    route: '/galerie-foto',
  },
  {
    number: '06',
    title: 'Construirea unui spațiu pentru copii',
    description:
      'Amenajăm o încăpere dedicată exclusiv copiilor, cu culori calde, lumină bună și loc de joacă și învățare.',
    linkLabel: 'Susține acest proiect',
    route: '/sustine-ne',
  },
  {
    number: '07',
    title: 'Activități pentru comunitate',
    description:
      'Organizăm întâlniri de apropiere, sprijin și rugăciune pentru oamenii din zona Hălmagiu care au nevoie de încurajare și ajutor.',
    linkLabel: 'Ajutor pentru comunitate',
    route: '/ajutor-pentru-comunitate',
  },
  {
    number: '08',
    title: 'Dezvoltarea unei televiziuni creștine fără etichetă confesională',
    description:
      'Împreună cu Lumina Vie TV (luminavietv.ro), construim un spațiu media deschis în care accentul este pus pe Dumnezeu, Biblie și Evanghelie.',
    linkLabel: 'Despre televiziunea creștină',
    route: '/televiziunea-crestina',
  },
];

export function MinistriesPage({ onNavigate }: MinistriesPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Slujiri și proiecte"
        title="Credință trăită prin fapte concrete și slujire sinceră"
        subtitle="Ne aflăm la început de drum și dezvoltăm aceste opt direcții pas cu pas, cu încredere în Dumnezeu și cu ajutorul oamenilor cu inimă bună."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {MINISTRIES.map((item) => (
              <article
                key={item.number}
                className="border-t border-[var(--border-subtle)] pt-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-medium text-[var(--accent-gold-text)] tabular-nums">
                    {item.number}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.route && item.linkLabel && (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route!)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] transition-colors cursor-pointer self-start"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </article>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Vrei să susții una dintre aceste lucrări?
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Orice contribuție, rugăciune sau mână de ajutor ne aduce mai
                aproape de finalizarea spațiului pentru copii și de dezvoltarea
                centrului.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sustine-ne')}
              className="px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              Susține lucrarea
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
