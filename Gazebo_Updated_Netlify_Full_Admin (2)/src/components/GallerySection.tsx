import React, { useState, useEffect, useCallback } from 'react';
import { Expand, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryCategory, GalleryItem, Language } from '../types';
import { GALLERY_ITEMS } from '../data/galleryData';
import { Translations } from '../data/translations';

interface GallerySectionProps {
  lang: Language;
  t: Translations['gallery'];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang, t }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterKeys: GalleryCategory[] = [
    'all',
    'buffet',
    'coffee',
    'juices',
    'desserts',
    'seating',
    'hotel'
  ];

  const visibleItems: GalleryItem[] =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        if (lang === 'ar') showNext();
        else showPrev();
      }
      if (e.key === 'ArrowRight') {
        if (lang === 'ar') showPrev();
        else showNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, lang, closeLightbox, showPrev, showNext]);

  const currentLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F8F5EE] text-[#111714]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl space-y-3 mb-8">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#102C25]">
            {t.kicker}
          </p>
          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#102C25] ${
              lang === 'en' ? 'font-editorial-en' : ''
            }`}
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#111714]/75 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.title}
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8"
        >
          {filterKeys.map((key) => {
            const active = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(key);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#102C25] ${
                  active
                    ? 'bg-[#102C25] text-[#F8F5EE]'
                    : 'bg-[#E8DFD0]/70 text-[#111714] hover:bg-[#E8DFD0]'
                }`}
              >
                {t.categories[key]}
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visibleItems.map((item, idx) => {
            const title = lang === 'ar' ? item.titleAr : item.titleEn;
            const altText = lang === 'ar' ? item.altAr : item.altEn;
            const catLabel = t.categories[item.category];

            return (
              <figure
                key={item.id}
                className="break-inside-avoid group relative overflow-hidden rounded-xl border border-[#102C25]/12 bg-[#E8DFD0]/40"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={title}
                  className="block w-full text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#102C25]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.src}
                      alt={altText}
                      loading="lazy"
                      className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111714]/80 via-[#111714]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                    <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between gap-3 text-[#F8F5EE]">
                      <div className="space-y-0.5">
                        <span className="block text-[11px] font-medium text-[#C9A66B]">
                          {catLabel}
                        </span>
                        <figcaption className="text-sm font-medium leading-snug">
                          {title}
                        </figcaption>
                      </div>
                      <span
                        className="w-8 h-8 rounded-lg bg-[#111714]/65 border border-[#C9A66B]/40 flex items-center justify-center shrink-0 text-[#C9A66B]"
                        aria-hidden="true"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? currentLightboxItem.titleAr : currentLightboxItem.titleEn}
          className="fixed inset-0 z-[70] bg-[#111714]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="w-full flex items-center justify-between text-[#F8F5EE]">
              <span className="text-xs sm:text-sm text-[#C9A66B] tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t.close}
                className="w-10 h-10 rounded-lg bg-[#102C25] border border-[#C9A66B]/40 text-[#F8F5EE] hover:text-[#C9A66B] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image + Side Arrows */}
            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={lang === 'ar' ? showNext : showPrev}
                aria-label={lang === 'ar' ? t.next : t.prev}
                className="absolute start-2 sm:start-4 z-10 w-11 h-11 rounded-lg bg-[#111714]/80 border border-[#C9A66B]/40 text-[#F8F5EE] hover:bg-[#102C25] flex items-center justify-center cursor-pointer"
              >
                {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>

              <img
                src={currentLightboxItem.src}
                alt={lang === 'ar' ? currentLightboxItem.altAr : currentLightboxItem.altEn}
                className="max-h-[72vh] max-w-full w-auto rounded-xl object-contain border border-[#C9A66B]/25"
              />

              <button
                type="button"
                onClick={lang === 'ar' ? showPrev : showNext}
                aria-label={lang === 'ar' ? t.prev : t.next}
                className="absolute end-2 sm:end-4 z-10 w-11 h-11 rounded-lg bg-[#111714]/80 border border-[#C9A66B]/40 text-[#F8F5EE] hover:bg-[#102C25] flex items-center justify-center cursor-pointer"
              >
                {lang === 'ar' ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            </div>

            {/* Caption */}
            <div className="text-center space-y-1 text-[#F8F5EE]">
              <p className="text-xs text-[#C9A66B]">
                {t.categories[currentLightboxItem.category]}
              </p>
              <p className="text-sm sm:text-base font-medium">
                {lang === 'ar' ? currentLightboxItem.titleAr : currentLightboxItem.titleEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
