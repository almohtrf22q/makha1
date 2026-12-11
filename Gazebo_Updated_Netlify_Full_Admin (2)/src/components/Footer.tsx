import React, { useEffect, useState } from 'react';
import { ArrowUp, Lock, MapPin, MessageCircle } from 'lucide-react';
import { Language, SiteConfig } from '../types';
import { Translations } from '../data/translations';

interface FooterProps {
  lang: Language;
  t: Translations['footer'];
  navT: Translations['nav'];
  showOffers: boolean;
  config: SiteConfig | null;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  t,
  navT,
  showOffers,
  config,
  onOpenAdmin
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsapp = config?.contact.whatsapp?.trim() || '';
  const mapsUrl = config?.location.googleMapsUrl || 'https://maps.app.goo.gl/hghYMiVqQTAzYia16';

  return (
    <>
      <footer className="bg-[#111714] text-[#E8DFD0] border-t border-[#C9A66B]/20 pt-14 pb-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#C9A66B]/15">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-3">
              <div className="font-editorial-en text-2xl font-semibold tracking-[0.16em] text-[#C9A66B]">
                GAZEBO
              </div>
              <p className="text-sm font-medium text-[#F8F5EE]">
                {lang === 'ar'
                  ? 'مطعم ومقهى جازيبو — فندق جولدن توليب الخبر'
                  : 'Gazebo Café & Restaurant — Golden Tulip Al Khobar Hotel'}
              </p>
              <p className="text-xs sm:text-sm text-[#E8DFD0]/75 leading-relaxed max-w-md">
                {lang === 'ar'
                  ? 'نكهات تأسر الحواس... ولحظات تستحق أن تُعاش. في الخبر - أمام لولو، المملكة العربية السعودية.'
                  : 'Exceptional Flavors. Unforgettable Moments. Serving Al Khobar (Opposite Lulu), Saudi Arabia.'}
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#C9A66B]">
                {t.quickLinks}
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                <li>
                  <a href="#hero" className="hover:text-[#C9A66B] transition-colors">
                    {navT.home}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#C9A66B] transition-colors">
                    {navT.about}
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#C9A66B] transition-colors">
                    {navT.menu}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#C9A66B] transition-colors">
                    {navT.gallery}
                  </a>
                </li>
                <li>
                  <a href="#videos" className="hover:text-[#C9A66B] transition-colors">
                    {navT.videos}
                  </a>
                </li>
                {showOffers && (
                  <li>
                    <a href="#offers" className="hover:text-[#C9A66B] transition-colors">
                      {navT.offers}
                    </a>
                  </li>
                )}
                <li>
                  <a href="#location" className="hover:text-[#C9A66B] transition-colors">
                    {navT.location}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#C9A66B] transition-colors">
                    {navT.contact}
                  </a>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#C9A66B]">
                {t.destination}
              </h3>
              <p className="text-sm text-[#E8DFD0]/85 leading-relaxed">
                {lang === 'ar'
                  ? 'فندق جولدن توليب الخبر، الخبر - أمام لولو، المملكة العربية السعودية'
                  : 'Golden Tulip Al Khobar Hotel, Al Khobar - Opposite Lulu, Saudi Arabia'}
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C9A66B] hover:underline underline-offset-4"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFD0]/65">
            <p>{t.rights}</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-[#E8DFD0]/65 hover:text-[#C9A66B] transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'لوحة تحكم المدير' : 'Manager Portal'}</span>
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-[#C9A66B] hover:text-[#F8F5EE] transition-colors cursor-pointer"
              >
                <span>{t.backToTop}</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (only when official number is configured) */}
      {whatsapp !== '' && (
        <a
          href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="fixed bottom-5 start-5 z-40 w-12 h-12 rounded-full bg-[#102C25] border border-[#C9A66B] text-[#C9A66B] flex items-center justify-center shadow-lg hover:bg-[#C9A66B] hover:text-[#111714] transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>
      )}

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.backToTop}
          className="fixed bottom-5 end-5 z-40 w-11 h-11 rounded-full bg-[#102C25]/95 border border-[#C9A66B]/60 text-[#C9A66B] flex items-center justify-center shadow-lg hover:bg-[#C9A66B] hover:text-[#111714] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
};
