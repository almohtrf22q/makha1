import React, { useEffect, useState } from 'react';
import { Language, MenuData, OffersData, SiteConfig } from './types';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CafeShowcaseSection } from './components/CafeShowcaseSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { VideoSection } from './components/VideoSection';
import { OffersSection } from './components/OffersSection';
import { LocationContactSection } from './components/LocationContactSection';
import { AboutSection } from './components/AboutSection';
import { ConsentBanner } from './components/ConsentBanner';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState(false);
  const [activeMenuFilter, setActiveMenuFilter] = useState<string>('all');

  const [offersData, setOffersData] = useState<OffersData | null>(null);
  const [siteConfig, setSiteConfig] = useState<SiteConfig | null>(null);

  const [adminOpen, setAdminOpen] = useState<boolean>(() => window.location.hash === '#admin');
  const [adminToken, setAdminToken] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadSiteData() {
      try {
        const [menuRes, offersRes, configRes] = await Promise.all([
          fetch('/api/menu').catch(() => null),
          fetch('/data/offers.json'),
          fetch('/data/site-config.json')
        ]);

        let resolvedMenuRes = menuRes;
        if (!resolvedMenuRes?.ok || !resolvedMenuRes.headers.get('content-type')?.includes('application/json')) {
          resolvedMenuRes = await fetch('/data/menu.json');
        }
        if (!resolvedMenuRes.ok) throw new Error('Menu load error');
        const menuJson = (await resolvedMenuRes.json()) as MenuData;

        if (active) {
          setMenuData(menuJson);
          setMenuLoading(false);
        }

        if (offersRes.ok) {
          const offersJson = (await offersRes.json()) as OffersData;
          if (active) setOffersData(offersJson);
        }

        if (configRes.ok) {
          const configJson = (await configRes.json()) as SiteConfig;
          if (active) setSiteConfig(configJson);
        }
      } catch {
        if (active) {
          setMenuError(true);
          setMenuLoading(false);
        }
      }
    }

    loadSiteData();
    return () => {
      active = false;
    };
  }, []);

  const t = TRANSLATIONS[lang];
  const showOffers = Boolean(offersData && offersData.visible && offersData.items.length > 0);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleSelectMenuPreset = (preset: 'all' | 'beverages' | 'desserts') => {
    setActiveMenuFilter(preset);
  };

  const handleOpenAdmin = () => {
    if (window.location.hash !== '#admin') {
      window.history.replaceState(null, '', '#admin');
    }
    setAdminOpen(true);
    window.scrollTo({ top: 0 });
  };

  const handleCloseAdmin = () => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setAdminOpen(false);
    window.scrollTo({ top: 0 });
  };

  if (adminOpen) {
    return (
      <AdminDashboard
        lang={lang}
        menuData={menuData}
        token={adminToken}
        onTokenChange={setAdminToken}
        onMenuUpdated={setMenuData}
        onClose={handleCloseAdmin}
        onToggleLang={handleToggleLang}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#111714]">
      <Navbar
        lang={lang}
        t={t.nav}
        showOffers={showOffers}
        onToggleLang={handleToggleLang}
        onSelectMenuPreset={handleSelectMenuPreset}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          t={t.hero}
          onJumpToCoffee={() => setActiveMenuFilter('beverages')}
        />
        <CafeShowcaseSection
          lang={lang}
          onJumpToCategory={(categoryId) => setActiveMenuFilter(categoryId)}
        />
        <MenuSection
          lang={lang}
          t={t.menu}
          menuData={menuData}
          loading={menuLoading}
          error={menuError}
          activeFilter={activeMenuFilter}
          onFilterChange={setActiveMenuFilter}
        />
        <GallerySection lang={lang} t={t.gallery} />
        <VideoSection lang={lang} t={t.videos} />
        <OffersSection lang={lang} t={t.offers} offersData={offersData} />
        <LocationContactSection lang={lang} t={t.location} config={siteConfig} />
        <AboutSection lang={lang} t={t.about} />
      </main>

      <Footer
        lang={lang}
        t={t.footer}
        navT={t.nav}
        showOffers={showOffers}
        config={siteConfig}
        onOpenAdmin={handleOpenAdmin}
      />

      <ConsentBanner t={t.consent} config={siteConfig} />
    </div>
  );
}
