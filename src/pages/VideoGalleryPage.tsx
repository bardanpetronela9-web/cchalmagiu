import { ExternalLink, Play } from 'lucide-react';
import type { PageRoute } from '../types';
import { VIDEOS } from '../data/media';
import { SITE_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';

interface VideoGalleryPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function VideoGalleryPage({ onNavigate }: VideoGalleryPageProps) {
  const localVideos = VIDEOS.filter((v) => v.type === 'local');
  const youtubeVideos = VIDEOS.filter((v) => v.type === 'youtube');

  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Videoclipuri"
        title="Înregistrări din comunitate, renovare și canalul nostru YouTube"
        subtitle="Această secțiune video este separată de galeria foto pentru a putea adăuga ușor noi filmări și mărturii pe parcurs."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Local uploaded videos */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                  Filmări directe din centru
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                  Momente din sală și lucrări de renovare
                </h2>
              </div>
              <a
                href={SITE_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Vezi canalul nostru YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {localVideos.map((video) => {
                if (video.type !== 'local') return null;
                return (
                  <article
                    key={video.id}
                    className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md overflow-hidden flex flex-col"
                  >
                    <div className="bg-[#0C1A21] h-[420px] flex items-center justify-center">
                      <video
                        controls
                        preload="metadata"
                        poster={video.poster}
                        className="w-full h-full object-contain"
                      >
                        <source src={video.src} type="video/mp4" />
                        Browserul tău nu poate reda acest format video.
                      </video>
                    </div>
                    <div className="p-5 space-y-1.5 flex-1">
                      <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] leading-snug">
                        {video.title}
                      </h3>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {video.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* YouTube videos & shorts */}
          <div className="space-y-8">
            <div className="space-y-1 border-b border-[var(--border-subtle)] pb-4">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                YouTube oficial
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Materiale video și Shorts
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {youtubeVideos.map((video) => {
                if (video.type !== 'youtube') return null;
                return (
                  <article
                    key={video.id}
                    className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md overflow-hidden flex flex-col"
                  >
                    <div
                      className={`bg-[#0C1A21] ${
                        video.format === 'short' ? 'aspect-[9/16]' : 'aspect-video'
                      }`}
                    >
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                        title={video.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="text-xs text-[var(--accent-gold-text)] font-medium">
                          {video.format === 'short' ? 'YouTube Shorts' : 'Video YouTube'}
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] leading-snug">
                          {video.title}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                          {video.description}
                        </p>
                      </div>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] transition-colors self-start"
                      >
                        <span>Deschide pe YouTube</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Channel CTA */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Urmărește toate materialele noi pe YouTube
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Abonează-te la canalul Centru Creștin Hălmagiu pentru predici,
                secvențe scurte și noutăți din viața comunității.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Vezi canalul nostru YouTube</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/galerie-foto')}
                className="px-5 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Vezi galeria foto
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
