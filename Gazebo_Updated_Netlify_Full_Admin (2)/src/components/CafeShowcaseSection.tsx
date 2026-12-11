import React from 'react';
import { Coffee, CakeSlice, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface CafeShowcaseSectionProps {
  lang: Language;
  onJumpToCategory: (categoryId: string) => void;
}

export const CafeShowcaseSection: React.FC<CafeShowcaseSectionProps> = ({
  lang,
  onJumpToCategory
}) => {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const jumpMenu = (categoryId: string) => {
    onJumpToCategory(categoryId);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="showcase"
      className="py-16 lg:py-24 bg-gradient-to-b from-[#0D1612] via-[#102C25] to-[#111714] text-[#F8F5EE] border-y border-[#C9A66B]/20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Minimal Visual Ad Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#E6C68A]">
              {lang === 'ar' ? 'أجواء المقهى والضيافة' : 'THE CAFÉ EXPERIENCE'}
            </p>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F8F5EE] ${
                lang === 'en' ? 'font-editorial-en' : ''
              }`}
              style={{ textWrap: 'balance' }}
            >
              {lang === 'ar' ? 'قهوتك وجلستك في أرقى زوايا الخبر' : 'Signature Coffee, Desserts & Lounge Corners'}
            </h2>
          </div>

          <a
            href="#gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E6C68A] hover:text-[#F8F5EE] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{lang === 'ar' ? 'شاهد كامل المعرض' : 'View Full Gallery'}</span>
            <ArrowIcon className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Imaginative Editorial Bento Grid of Authentic Restaurant Photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Card 1: Large Featured Lounge & Coffee Photo */}
          <button
            type="button"
            onClick={() => jumpMenu('hot-drinks')}
            className="md:col-span-7 group relative min-h-[320px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#C9A66B]/30 hover:border-[#E6C68A] transition-all text-start cursor-pointer"
          >
            <img
              src="/media/gazebo-lounge-wide.webp"
              alt={lang === 'ar' ? 'مقهى جازيبو والقهوة المختصة' : 'Gazebo Café Coffee Lounge'}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-[#0D1612]/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C68A]">
                  <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'القهوة والمشروبات الساخنة' : 'Coffee & Hot Drinks'}</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F8F5EE]">
                  {lang === 'ar' ? 'قهوة عربية، تركية ولاتيه مختص' : 'Arabic Coffee, Turkish & Specialty Latte'}
                </h3>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#C9A66B] text-[#0D1612] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Right Column Stack: Window Lounge & Evening Tea */}
          <div className="md:col-span-5 grid grid-cols-1 gap-5">
            <button
              type="button"
              onClick={() => jumpMenu('desserts')}
              className="group relative min-h-[200px] rounded-2xl overflow-hidden border border-[#C9A66B]/30 hover:border-[#E6C68A] transition-all text-start cursor-pointer"
            >
              <img
                src="/media/coffee-tart-closeup.webp"
                alt={lang === 'ar' ? 'الحلويات والقهوة في جازيبو' : 'Desserts and Coffee at Gazebo'}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-[#0D1612]/25 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C68A]">
                    <CakeSlice className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'الحلويات الفاخرة' : 'Artisan Desserts'}</span>
                  </span>
                  <h3 className="text-lg font-semibold text-[#F8F5EE]">
                    {lang === 'ar' ? 'تشيز كيك · تيراميسو · وافل' : 'Cheesecake · Tiramisu · Waffle'}
                  </h3>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#102C25]/90 border border-[#C9A66B]/60 text-[#E6C68A] flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-5">
              <a
                href="#gallery"
                className="group relative min-h-[180px] rounded-2xl overflow-hidden border border-[#C9A66B]/25 hover:border-[#E6C68A] transition-all"
              >
                <img
                  src="/media/evening-tea.webp"
                  alt={lang === 'ar' ? 'جلسات الشاي المسائية' : 'Evening Tea Lounge'}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <p className="text-xs font-semibold text-[#E6C68A]">
                    {lang === 'ar' ? 'أجواء المساء' : 'Evening Mood'}
                  </p>
                  <p className="text-sm font-semibold text-[#F8F5EE]">
                    {lang === 'ar' ? 'شاي وجلسات دافئة' : 'Candlelit Tea'}
                  </p>
                </div>
              </a>

              <a
                href="#location"
                className="group relative min-h-[180px] rounded-2xl overflow-hidden border border-[#C9A66B]/25 hover:border-[#E6C68A] transition-all"
              >
                <img
                  src="/media/hotel-exterior.webp"
                  alt={lang === 'ar' ? 'فندق جولدن توليب الخبر' : 'Golden Tulip Al Khobar Hotel'}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <p className="text-xs font-semibold text-[#E6C68A]">
                    {lang === 'ar' ? 'الخبر - أمام لولو' : 'Al Khobar - Opposite Lulu'}
                  </p>
                  <p className="text-sm font-semibold text-[#F8F5EE]">
                    {lang === 'ar' ? 'جولدن توليب الخبر' : 'Golden Tulip'}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 4-Image Panoramic Strip: Fresh Juices, Exterior Window View, Window Lounge, Sofa Lounge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <button
            type="button"
            onClick={() => jumpMenu('cocktails')}
            className="group relative h-52 rounded-2xl overflow-hidden border border-[#C9A66B]/25 hover:border-[#E6C68A] transition-all text-start cursor-pointer"
          >
            <img
              src="/media/fresh-juices.webp"
              alt={lang === 'ar' ? 'العصائر والكوكتيلات الطازجة' : 'Fresh Juices & Cocktails'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-[#0D1612]/15 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#E6C68A]">
                  {lang === 'ar' ? 'انتعاش طبيعي' : 'Freshly Pressed'}
                </p>
                <p className="text-base font-semibold text-[#F8F5EE]">
                  {lang === 'ar' ? 'العصائر والكوكتيلات' : 'Juices & Cocktails'}
                </p>
              </div>
              <Sparkles className="w-4 h-4 text-[#E6C68A]" aria-hidden="true" />
            </div>
          </button>

          <a
            href="#gallery"
            className="group relative h-52 rounded-2xl overflow-hidden border border-[#C9A66B]/25 hover:border-[#E6C68A] transition-all"
          >
            <img
              src="/assets/aistudio/image_2a473073.png"
              alt={lang === 'ar' ? 'الإطلالة البحرية من مقهى جازيبو على كورنيش الخبر' : 'Panoramic seafront and Corniche view from Gazebo Café Al Khobar'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-[#0D1612]/15 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-4">
              <p className="text-xs font-semibold text-[#E6C68A]">
                {lang === 'ar' ? 'الإطلالة' : 'The View'}
              </p>
              <p className="text-base font-semibold text-[#F8F5EE]">
                {lang === 'ar' ? 'إطلالة الكورنيش والبحر' : 'Corniche & Seafront Vista'}
              </p>
            </div>
          </a>

          <a
            href="#gallery"
            className="group relative h-52 rounded-2xl overflow-hidden border border-[#C9A66B]/25 hover:border-[#E6C68A] transition-all"
          >
            <img
              src="/media/window-lounge.webp"
              alt={lang === 'ar' ? 'جلسات النوافذ المضيئة' : 'Window Armchair Seating'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/90 via-[#0D1612]/15 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-4">
              <p className="text-xs font-semibold text-[#E6C68A]">
                {lang === 'ar' ? 'إطلالة هادئة' : 'Daylight Seating'}
              </p>
              <p className="text-base font-semibold text-[#F8F5EE]">
                {lang === 'ar' ? 'جلسات النوافذ الراقية' : 'Panoramic Window Lounge'}
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => jumpMenu('services')}
            className="group relative h-52 rounded-2xl overflow-hidden border border-[#C9A66B]/30 hover:border-[#E6C68A] transition-all text-start cursor-pointer"
          >
            <img
              src="/media/shisha-lounge.webp"
              alt={lang === 'ar' ? 'الأرجيلة في مقهى جازيبو — تتوفر كل النكهات' : 'Gazebo Shisha Lounge — All Flavors Available'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/95 via-[#0D1612]/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-4">
              <p className="text-xs font-semibold text-[#E6C68A]">
                {lang === 'ar' ? 'الأرجيلة · 40 ر.س' : 'Shisha · 40 SAR'}
              </p>
              <p className="text-base font-semibold text-[#F8F5EE]">
                {lang === 'ar' ? 'تتوفر كل النكهات' : 'All Flavors Available'}
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
