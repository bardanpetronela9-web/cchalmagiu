import type { PageRoute } from '../types';
import { PageIntro } from '../components/PageIntro';

interface BeliefsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function BeliefsPage({ onNavigate }: BeliefsPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Ce credem"
        title="Credința noastră în Dumnezeu și în Evanghelia lui Isus Hristos"
        subtitle="Nu aparținem unei confesiuni religioase. Dorim o relație adevărată cu Dumnezeu, prin Isus Hristos, întemeiată pe Sfânta Scriptură și trăită cu respect față de toți oamenii."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-14">
          {/* Traditional Nicene-Constantinopolitan Creed (unmodified) */}
          <article className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-8 sm:p-12 space-y-6">
            <div className="space-y-2 border-b border-[var(--border-subtle)] pb-5">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Mărturisirea istorică a credinței creștine
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Crezul (Simbolul de credință niceo-constantinopolitan)
              </h2>
            </div>

            <div className="font-serif text-lg sm:text-[1.1875rem] leading-[1.85] text-[var(--text-primary)] space-y-3">
              <p>
                Cred întru Unul Dumnezeu, Tatăl Atotțiitorul, Făcătorul cerului
                și al pământului, al tuturor celor văzute și nevăzute.
              </p>
              <p>
                Și întru Unul Domn Iisus Hristos, Fiul lui Dumnezeu, Unul-Născut,
                Care din Tatăl S-a născut mai înainte de toți vecii. Lumină din
                Lumină, Dumnezeu adevărat din Dumnezeu adevărat, născut, nu
                făcut; Cel de o ființă cu Tatăl, prin Care toate s-au făcut.
              </p>
              <p>
                Care pentru noi oamenii și pentru a noastră mântuire S-a pogorât
                din ceruri și S-a întrupat de la Duhul Sfânt și din Maria
                Fecioara și S-a făcut om.
              </p>
              <p>
                Și S-a răstignit pentru noi în zilele lui Ponțiu Pilat, și a
                pătimit și S-a îngropat.
              </p>
              <p>Și a înviat a treia zi după Scripturi.</p>
              <p>
                Și S-a înălțat la ceruri și șade de-a dreapta Tatălui.
              </p>
              <p>
                Și iarăși va să vină cu slavă, să judece viii și morții, a
                Cărui Împărăție nu va avea sfârșit.
              </p>
              <p>
                Și întru Duhul Sfânt, Domnul de viață Făcătorul, Care din Tatăl
                purcede, Cel ce împreună cu Tatăl și cu Fiul este închinat și
                slăvit, Care a grăit prin proroci.
              </p>
              <p>
                Întru una, sfântă, sobornicească și apostolească Biserică.
              </p>
              <p>Mărturisesc un botez întru iertarea păcatelor.</p>
              <p>Aștept învierea morților</p>
              <p>Și viața veacului ce va să fie. Amin.</p>
            </div>
          </article>

          {/* Explanation */}
          <article className="space-y-6 text-[var(--text-body)] leading-[1.8]">
            <div className="space-y-2 border-b border-[var(--border-subtle)] pb-4">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Explicația noastră
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Cum înțelegem și trăim această credință
              </h2>
            </div>

            <p>
              Credem în Dumnezeu Tatăl, Fiul și Duhul Sfânt, așa cum sunt
              descoperiți în Biblie. Credem că Dumnezeu este veșnic, sfânt,
              drept, iubitor și neschimbat. Dumnezeu nu S-a schimbat, însă
              percepția oamenilor despre Dumnezeu este diferită de-a lungul
              timpului. Dorim să ajutăm oamenii să se apropie de Dumnezeu așa
              cum este prezentat în Scriptură.
            </p>

            <p>
              Credem că Isus Hristos este Fiul lui Dumnezeu, Mântuitorul lumii
              și singura cale către Tatăl. Mântuirea este prin har, prin
              credință în Isus Hristos, pocăință, schimbarea felului de gândire
              și întoarcerea sinceră la Dumnezeu. Botezul este mărturia publică
              a credinței unei persoane care a ajuns la maturitate și a ales
              conștient să-L urmeze pe Hristos.
            </p>

            <p>
              Credem că Biblia este Cuvântul lui Dumnezeu și temelia vieții
              creștine. Punem accent pe Cuvântul lui Dumnezeu, nu pe tradiții
              și forme religioase.
            </p>

            <p>
              Credem că Dumnezeu încă vindecă și astăzi, așa cum a făcut în
              vremea Domnului Isus și a apostolilor, potrivit voii și puterii
              Sale. Ne rugăm pentru cei bolnavi și pentru cei aflați în
              suferință.
            </p>

            <p>
              Credem în lucrarea Duhului Sfânt și în Dumnezeu Tatăl, Fiul și
              Duhul Sfânt. Nu pretindem că omul poate defini în totalitate natura
              lui Dumnezeu. Credem că această cunoaștere deplină va fi
              descoperită în veșnicie, când fiecare suflet se va întâlni cu
              Dumnezeu.
            </p>

            <div className="pt-6 border-t border-[var(--border-subtle)] space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Deschidere și respect față de toți
              </h3>
              <p className="text-[var(--text-muted)]">
                Cu respect mărturisim că nu aparținem unei confesiuni religioase
                anume și nu dorim să creăm ziduri între oameni. Scopul nostru
                este o relație vie și sinceră cu Dumnezeu, prin Isus Hristos.
                Respectăm convingerile fiecărei persoane și nu atacăm alte
                religii, biserici sau oameni.
              </p>
            </div>
          </article>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/cine-suntem')}
              className="px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
            >
              Vino să ne cunoști
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-card)] rounded-md transition-colors cursor-pointer"
            >
              Scrie-ne o întrebare sau o cerere de rugăciune
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
