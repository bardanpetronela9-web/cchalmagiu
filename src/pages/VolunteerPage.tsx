import type { PageRoute } from '../types';
import { PageIntro } from '../components/PageIntro';
import { VolunteerSection } from '../components/VolunteerSection';

interface VolunteerPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function VolunteerPage({ onNavigate }: VolunteerPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Implică-te"
        title="Alătură-te lucrării din Hălmagiu"
        subtitle="Fie că poți ajuta la activitățile comunitare, la programele pentru copii, la renovarea clădirii sau în proiectul media Lumina Vie TV, ești binevenit."
        onNavigate={onNavigate}
      />
      <section className="py-16 lg:py-22 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VolunteerSection onNavigate={onNavigate} showHeader={false} />
        </div>
      </section>
    </div>
  );
}
