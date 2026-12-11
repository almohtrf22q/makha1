import React from 'react';
import { Language } from '../types';
import { Translations } from '../data/translations';

interface AboutSectionProps {
  lang: Language;
  t: Translations['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang, t }) => {
  return (
    <section id="about" className="py-16 lg:py-20 bg-[#E8DFD0]/65 text-[#111714] border-t border-[#102C25]/12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#102C25]">
                {t.kicker}
              </p>

              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#102C25] leading-snug ${
                  lang === 'en' ? 'font-editorial-en' : ''
                }`}
                style={{ textWrap: 'balance' }}
              >
                {t.title}
              </h2>

              <p className="text-base sm:text-lg font-medium text-[#111714] leading-relaxed">
                {t.lead}
              </p>

              <p className="text-sm sm:text-base text-[#111714]/80 leading-relaxed">
                {t.body1}
              </p>

              <p className="text-sm sm:text-base text-[#111714]/80 leading-relaxed">
                {t.body2}
              </p>
            </div>

            {/* 3 Clean Editorial Hospitality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#102C25]/15">
              {t.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="space-y-2">
                  <span className="block font-editorial-en text-lg font-semibold text-[#C9A66B] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="text-sm font-semibold text-[#102C25]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111714]/75 leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic Visual Composition Column */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="relative overflow-hidden rounded-xl border border-[#102C25]/10 bg-[#E8DFD0] min-h-[260px] lg:h-full">
              <img
                src="/media/window-lounge.webp"
                alt={
                  lang === 'ar'
                    ? 'جلسات مقهى جازيبو المطلة في فندق جولدن توليب الخبر'
                    : 'Sunlit window armchair lounge inside Gazebo Café Al Khobar'
                }
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="relative overflow-hidden rounded-xl border border-[#102C25]/10 bg-[#E8DFD0] flex-1 min-h-[190px]">
                <img
                  src="/media/coffee-tart-closeup.webp"
                  alt={
                    lang === 'ar'
                      ? 'القهوة المختصة والتارت الطازج في جازيبو'
                      : 'Signature café latte and artisan pistachio tart at Gazebo'
                  }
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-xl bg-[#102C25] text-[#F8F5EE] p-6 flex flex-col justify-center">
                <p className="font-editorial-en text-sm tracking-[0.14em] text-[#C9A66B] mb-2">
                  GOLDEN TULIP AL KHOBAR
                </p>
                <p className="text-sm leading-relaxed text-[#E8DFD0]">
                  {lang === 'ar'
                    ? 'لقاءات الأصدقاء والعائلة في أجواء فندقية هادئة في الخبر - أمام لولو.'
                    : 'Welcoming friends, families, and hotel guests in Al Khobar opposite Lulu.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
