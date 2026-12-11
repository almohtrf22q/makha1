import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language, OffersData } from '../types';
import { Translations } from '../data/translations';

interface OffersSectionProps {
  lang: Language;
  t: Translations['offers'];
  offersData: OffersData | null;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ lang, t, offersData }) => {
  if (!offersData || !offersData.visible || offersData.items.length === 0) {
    return null;
  }

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="offers" className="py-20 lg:py-28 bg-[#E8DFD0]/55 text-[#111714] border-b border-[#102C25]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offersData.items.map((item) => {
            const tag = lang === 'ar' ? item.tagAr : item.tagEn;
            const title = lang === 'ar' ? item.titleAr : item.titleEn;
            const description = lang === 'ar' ? item.descriptionAr : item.descriptionEn;
            const cta = lang === 'ar' ? item.ctaAr : item.ctaEn;

            return (
              <article
                key={item.id}
                className="bg-[#F8F5EE] rounded-xl border border-[#102C25]/12 overflow-hidden flex flex-col justify-between hover:border-[#C9A66B] transition-colors duration-200"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#102C25]">
                    <img
                      src={item.image}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs font-semibold text-[#C9A66B]">{tag}</p>
                    <h3 className="text-lg font-semibold text-[#102C25] leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm text-[#111714]/75 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#102C25] hover:text-[#C9A66B] transition-colors"
                  >
                    <span>{cta}</span>
                    <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
