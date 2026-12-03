import React, { useEffect, useState } from 'react';
import { GALLERY_FILTERS, GALLERY_PHOTOS } from '../../data/gallery';

type GalleryFilterKey = (typeof GALLERY_FILTERS)[number]['key'];

export default function CommunityGallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterKey>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos = GALLERY_PHOTOS.filter((photo) =>
    activeFilter === 'all' ? true : photo.categories.includes(activeFilter)
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIdx]);

  const currentPhoto =
    lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <>
      {/* Sticky Interactive Controls Section */}
      <section className="sticky top-[96px] sm:top-[112px] z-30 bg-surface-card/95 backdrop-blur-md py-3 sm:py-4 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {GALLERY_FILTERS.map((btn) => {
              const isActive = activeFilter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setActiveFilter(btn.key)}
                  className={`px-4 py-2 rounded-full font-label-sm text-label-sm transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 text-on-surface-variant font-label-sm text-label-sm">
            <span className="flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full text-secondary font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Showing {visiblePhotos.length} of {GALLERY_PHOTOS.length} Photographs
            </span>
          </div>
        </div>
      </section>

      {/* Main Responsive Gallery Grid */}
      <section className="w-full py-space-xl">
        <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo) => (
              <article
                key={photo.id}
                onClick={() => setLightboxIdx(photo.id)}
                className="group relative bg-surface-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/3]"
              >
                <img
                  src={photo.cardImage}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                  <span className="font-label-sm text-label-sm text-accent-gold font-semibold uppercase tracking-wider mb-1">
                    {photo.badge}
                  </span>
                  <h3 className="font-title-lg text-title-lg font-bold leading-snug text-white">
                    {photo.cardTitle}
                  </h3>
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-[18px]">
                    zoom_in
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {currentPhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.lightboxTitle}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-surface-card rounded-xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close modal"
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[70vh] overflow-hidden">
              <img
                src={currentPhoto.fullImage}
                alt={currentPhoto.lightboxTitle}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
              <button
                aria-label="Previous image"
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GALLERY_PHOTOS.length) %
                      GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-all"
              >
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">
                  chevron_left
                </span>
              </button>
              <button
                aria-label="Next image"
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)
                }
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-all"
              >
                <span className="material-symbols-outlined text-[22px] sm:text-[24px]">
                  chevron_right
                </span>
              </button>
            </div>

            <div className="p-6 bg-surface-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-label-sm text-label-sm px-2.5 py-0.5 rounded font-semibold bg-surface-container text-primary">
                  {currentPhoto.lightboxCategory}
                </span>
                <h4 className="font-title-lg text-title-lg text-primary font-bold mt-1">
                  {currentPhoto.lightboxTitle}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 max-w-2xl">
                  {currentPhoto.lightboxDesc}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  {lightboxIdx + 1} of {GALLERY_PHOTOS.length}
                </span>
                <a
                  href={currentPhoto.fullImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open full resolution"
                  className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
