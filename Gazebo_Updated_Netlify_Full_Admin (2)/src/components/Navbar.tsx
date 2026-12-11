import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Globe } from 'lucide-react';
import { Language } from '../types';
import { Translations } from '../data/translations';

interface NavbarProps {
  lang: Language;
  t: Translations['nav'];
  showOffers: boolean;
  onToggleLang: () => void;
  onSelectMenuPreset: (preset: 'all' | 'beverages' | 'desserts') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  t,
  showOffers,
  onToggleLang,
  onSelectMenuPreset
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    menuPreset?: 'all' | 'beverages' | 'desserts'
  ) => {
    e.preventDefault();
    setDrawerOpen(false);
    if (menuPreset) {
      onSelectMenuPreset(menuPreset);
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems: {
    id: string;
    label: string;
    preset?: 'all' | 'beverages' | 'desserts';
  }[] = [
    { id: 'hero', label: t.home },
    { id: 'about', label: t.about },
    { id: 'menu', label: t.menu, preset: 'all' },
    { id: 'menu', label: t.beverages, preset: 'beverages' },
    { id: 'menu', label: t.desserts, preset: 'desserts' },
    { id: 'gallery', label: t.gallery },
    { id: 'videos', label: t.videos },
    ...(showOffers ? [{ id: 'offers', label: t.offers }] : []),
    { id: 'location', label: t.location },
    { id: 'contact', label: t.contact }
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#102C25]/96 backdrop-blur-md border-[#C9A66B]/25 shadow-sm'
          : 'bg-[#111714]/80 backdrop-blur-sm border-[#C9A66B]/15'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="font-editorial-en text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#C9A66B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A66B] rounded"
        >
          GAZEBO
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Primary Navigation'}
          className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[13px] font-medium text-[#F8F5EE]/90"
        >
          {navItems.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id, item.preset)}
              className="relative py-1.5 hover:text-[#C9A66B] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-[1px] after:bg-[#C9A66B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A66B] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold tracking-wider text-[#F8F5EE] border border-[#C9A66B]/45 rounded-lg hover:bg-[#C9A66B] hover:text-[#111714] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? t.closeMenu : t.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-[#F8F5EE] border border-[#C9A66B]/30 rounded-lg hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {drawerOpen && (
        <div className="xl:hidden bg-[#102C25] border-t border-[#C9A66B]/20 px-4 py-5 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav
            aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation'}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-${item.id}-${idx}`}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id, item.preset)}
                className="flex items-center justify-between px-4 py-3 min-h-[44px] rounded-lg text-sm font-medium text-[#F8F5EE] bg-[#111714]/35 hover:bg-[#C9A66B]/15 hover:text-[#C9A66B] transition-colors"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
