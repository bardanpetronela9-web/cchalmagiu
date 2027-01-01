import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PageRoute, PhotoCategory } from '../types';
import { PHOTOS, PHOTO_CATEGORIES } from '../data/media';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface PhotoGalleryPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PhotoGalleryPage({ onNavigate }: PhotoGalleryPageProps) {
  const [category, setCategory] = useState<PhotoCategory>('toate');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    category === 'toate'
      ? PHOTOS
      : PHOTOS.filter((p) => p.category === category);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered.length]);

  const activePhoto = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Galerie foto"
        title="Imagini reale din viața și transformarea centrului nostru"
        subtitle="Fotografii din întâlnirile duminicale, programele cu copiii și lucrările de renovare ale fostului autoservice devenit Centru Creștin Hălmagiu."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div
              role="tablist"
              aria-label="Filtrează fotografiile"
              className="flex flex-wrap gap-2"
            >
              {PHOTO_CATEGORIES.map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setCategory(cat.id);
                      setActiveIndex(null);
                    }}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[var(--btn-navy-bg)] text-[#FAF8F3]'
                        : 'bg-[var(--surface-card)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
            <div className="text-xs text-[var(--text-muted)] tabular-nums">
              {filtered.length}{' '}
              {filtered.length === 1 ? 'fotografie' : 'fotografii'}
            </div>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((photo, index) => (
              <figure key={photo.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="relative aspect-[4/3] rounded-md overflow-hidden bg-[var(--surface-image-bg)] text-left cursor-pointer focus-visible:outline-2"
                >
                  <SafeImage
                    src={photo.src}
                    webpSrc={photo.src.replace(/\.(jpe?g|png)$/i, '.webp')}
                    alt={photo.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="pt-3 space-y-1">
                  <div className="font-serif text-lg font-semibold text-[var(--text-primary)] leading-snug">
                    {photo.title}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Note about separate Video Gallery */}
          <div className="pt-10 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-muted)]">
              Materialele video sunt organizate separat și vom continua să
              adăugăm imagini noi pe măsură ce lucrările avansează.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/videoclipuri')}
              className="px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-card)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Vezi galeria video
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0C1A21]/95 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Închide fotografia"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Fotografia anterioară"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + filtered.length) % filtered.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Fotografia următoare"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % filtered.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full rounded-md object-contain"
            />
            <div className="text-center space-y-1 max-w-2xl">
              <div className="font-serif text-xl sm:text-2xl text-white">
                {activePhoto.title}
              </div>
              <p className="text-sm text-white/75">{activePhoto.caption}</p>
              <div className="text-xs text-[#DFBA73] pt-1 tabular-nums">
                {activeIndex + 1} / {filtered.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
