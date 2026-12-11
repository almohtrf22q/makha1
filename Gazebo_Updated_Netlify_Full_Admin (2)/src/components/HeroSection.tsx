import React, { useState, useEffect } from 'react';
import { UtensilsCrossed, Sparkles, MapPin, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { Translations } from '../data/translations';

interface HeroSectionProps {
  lang: Language;
  t: Translations['hero'];
  onJumpToCoffee: () => void;
}

const HERO_SLIDES = [
  {
    src: '/media/gazebo-lounge-wide.webp',
    altAr: 'قهوة جازيبو والتارت الفاخر في ردهة فندق جولدن توليب الخبر',
    altEn: 'Signature Gazebo coffee and tartlet in Golden Tulip Al Khobar lounge'
  },
  {
    src: '/media/window-lounge.webp',
    altAr: 'جلسات النوافذ المضيئة في مقهى جازيبو الخبر - أمام لولو',
    altEn: 'Sunlit window seating at Gazebo Café Al Khobar opposite Lulu'
  },
  {
    src: '/media/evening-tea.webp',
    altAr: 'أجواء الشاي المسائية وإضاءة الشموع في مقهى جازيبو',
    altEn: 'Evening tea service with warm candlelight at Gazebo Café'
  },
  {
    src: '/assets/aistudio/image_2a473073.png',
    altAr: 'إطلالة مقهى جازيبو البانورامية على كورنيش الخبر والبحر',
    altEn: 'Panoramic Al Khobar Corniche and seafront view from Gazebo Café'
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, t, onJumpToCoffee }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] w-full flex items-end lg:items-center overflow-hidden bg-[#0D1612] pt-24 pb-12 lg:pb-16"
    >
      {/* Full-Screen Cinematic Original Photography Backdrop */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={lang === 'ar' ? slide.altAr : slide.altEn}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Rich Emerald & Obsidian Cinematic Scrim with Warm Golden Ambient Glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,22,18,0.72) 0%, rgba(16,44,37,0.45) 45%, rgba(13,22,18,0.92) 100%)'
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 28%, rgba(201,166,107,0.18) 0%, transparent 52%)'
          }}
        />
      </div>

      {/* Visual-First Ad Layout: Crisp Brand Lockup + Original Artwork Frame */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left / Main Brand Headline Lockup (Concise, zero heavy paragraphs!) */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-start">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-wider text-[#E6C68A]">
              <span>{t.locationLine}</span>
              <span aria-hidden="true">·</span>
              <span>Golden Tulip Al Khobar</span>
            </div>

            <div className="space-y-2">
              <div className="font-editorial-en text-5xl sm:text-6xl xl:text-7xl font-semibold tracking-[0.18em] text-[#F8F5EE]">
                GAZEBO
              </div>
              <p className="text-sm sm:text-base font-medium tracking-[0.1em] text-[#D4AF72]">
                {lang === 'ar' ? 'مقهى ومطعم جازيبو · فندق جولدن توليب الخبر' : 'GAZEBO CAFÉ & RESTAURANT'}
              </p>
            </div>

            <h1
              className={`text-xl sm:text-2xl lg:text-3xl font-semibold text-[#F8F5EE] leading-snug ${
                lang === 'en' ? 'font-editorial-en' : ''
              }`}
              style={{ textWrap: 'balance' }}
            >
              {t.headline}
            </h1>

            {/* Compact Ad Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onJumpToCoffee();
                  scrollToSection('menu');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-gradient-to-r from-[#C9A66B] to-[#E6C68A] text-[#0D1612] font-semibold text-sm hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-[#C9A66B]/20 focus-visible:outline-2 focus-visible:outline-[#F8F5EE]"
              >
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                <span>{t.ctaMenu}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('showcase')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#C9A66B]/55 bg-[#102C25]/70 backdrop-blur-sm text-[#F8F5EE] font-medium text-sm hover:bg-[#102C25] hover:border-[#E6C68A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
              >
                <Sparkles className="w-4 h-4 text-[#E6C68A]" aria-hidden="true" />
                <span>{t.ctaAmbiance}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('location')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#F8F5EE]/30 bg-[#0D1612]/55 backdrop-blur-sm text-[#F8F5EE] font-medium text-sm hover:border-[#C9A66B] hover:text-[#E6C68A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
              >
                <MapPin className="w-4 h-4 text-[#E6C68A]" aria-hidden="true" />
                <span>{t.ctaMap}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#F8F5EE]/30 bg-[#0D1612]/55 backdrop-blur-sm text-[#F8F5EE] font-medium text-sm hover:border-[#C9A66B] hover:text-[#E6C68A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
              >
                <MessageSquare className="w-4 h-4 text-[#E6C68A]" aria-hidden="true" />
                <span>{t.ctaContact}</span>
              </button>
            </div>

            {/* Slide Selector Dots */}
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-8 bg-[#E6C68A]' : 'w-2.5 bg-[#F8F5EE]/35 hover:bg-[#F8F5EE]/60'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right / Original Official Café Poster Frame (Visual Centerpiece) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] rounded-2xl overflow-hidden border border-[#C9A66B]/45 shadow-2xl shadow-black/60 bg-[#0D1612]">
              <img
                src="/media/gazebo-coffee-lounge-clean.webp"
                alt={
                  lang === 'ar'
                    ? 'قهوتك ولحظاتك أجمل معنا — مقهى ومطعم جولدن توليب جازيبو الخبر - أمام لولو'
                    : 'Golden Tulip Gazebo Café & Restaurant signature coffee and lounge atmosphere'
                }
                className="w-full h-auto object-cover"
              />
              <div className="px-5 py-3.5 bg-gradient-to-r from-[#0D1612] via-[#102C25] to-[#0D1612] border-t border-[#C9A66B]/30 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-medium text-[#E6C68A]">
                  {lang === 'ar' ? 'السعودية | الخبر - أمام لولو' : 'Saudi Arabia | Al Khobar - Opposite Lulu'}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('location')}
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#C9A66B] to-[#E6C68A] text-[#0D1612] text-xs font-bold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  {lang === 'ar' ? 'زورونا اليوم' : 'Visit Us Today'}
                </button>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-[#E6C68A]/25 rounded-2xl pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
