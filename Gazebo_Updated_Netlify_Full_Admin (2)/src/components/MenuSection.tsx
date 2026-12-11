import React, { useMemo, useState } from 'react';
import {
  Search,
  FileDown,
  Utensils,
  Coffee,
  CupSoda,
  CakeSlice,
  Wine,
  Sandwich,
  Pizza,
  Info,
  X
} from 'lucide-react';
import { Language, MenuData, MenuItem } from '../types';
import { Translations } from '../data/translations';
import { MenuCustomVisual } from './MenuCustomVisual';
import { getSafeMediaUrl } from '../utils/media';

interface MenuSectionProps {
  lang: Language;
  t: Translations['menu'];
  menuData: MenuData | null;
  loading: boolean;
  error: boolean;
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
}

const getCategoryIcon = (categoryId: string) => {
  switch (categoryId) {
    case 'snacks':
      return Sandwich;
    case 'burgers':
      return Utensils;
    case 'pasta-pizza':
      return Pizza;
    case 'hot-drinks':
      return Coffee;
    case 'cold-drinks':
      return CupSoda;
    case 'cocktails':
      return Wine;
    case 'desserts':
      return CakeSlice;
    default:
      return Info;
  }
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  lang,
  t,
  menuData,
  loading,
  error,
  activeFilter,
  onFilterChange
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const categories = menuData?.categories ?? [];

  const filteredItems = useMemo(() => {
    if (!menuData) return [];
    const q = searchQuery.trim().toLowerCase();

    return menuData.items.filter((item) => {
      let matchesCategory = true;
      if (activeFilter === 'beverages') {
        matchesCategory = ['hot-drinks', 'cold-drinks', 'cocktails'].includes(item.categoryId);
      } else if (activeFilter !== 'all') {
        matchesCategory = item.categoryId === activeFilter;
      }

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        (item.descriptionAr && item.descriptionAr.toLowerCase().includes(q)) ||
        (item.descriptionEn && item.descriptionEn.toLowerCase().includes(q))
      );
    });
  }, [menuData, activeFilter, searchQuery]);

  const activeCategoryObj = categories.find((c) => c.id === activeFilter);
  const showShishaCompliance =
    activeFilter === 'services' ||
    filteredItems.some((item) => item.categoryId === 'services');

  return (
    <section id="menu" className="py-20 lg:py-24 bg-[#F8F5EE] text-[#111714] border-b border-[#102C25]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#C9A66B]">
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

          {menuData?.pdfMenuUrl && (
            <a
              href={menuData.pdfMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Gazebo_Cafe_Menu.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#102C25] text-[#F8F5EE] text-sm font-medium hover:bg-[#102C25]/90 border border-[#C9A66B]/40 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto focus-visible:outline-2 focus-visible:outline-[#102C25]"
            >
              <FileDown className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
              <span>{t.downloadPdf}</span>
            </a>
          )}
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-[#F8F5EE] rounded-xl border border-[#102C25]/12 p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                className={`w-4 h-4 text-[#102C25]/50 absolute top-1/2 -translate-y-1/2 ${
                  lang === 'ar' ? 'right-3.5' : 'left-3.5'
                }`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className={`w-full min-h-[44px] rounded-lg border border-[#102C25]/20 bg-white text-sm text-[#111714] placeholder:text-[#111714]/45 focus:outline-none focus:border-[#102C25] transition-colors ${
                  lang === 'ar' ? 'pr-10 pl-9' : 'pl-10 pr-9'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.clearFilters}
                  className={`absolute top-1/2 -translate-y-1/2 text-[#111714]/50 hover:text-[#102C25] p-1 cursor-pointer ${
                    lang === 'ar' ? 'left-2.5' : 'right-2.5'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Live Count */}
            {!loading && !error && (
              <div className="text-xs sm:text-sm font-medium text-[#102C25]/75 tabular-nums">
                {filteredItems.length} {t.itemsCount}
              </div>
            )}
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label={t.title}
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => onFilterChange('all')}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#102C25] ${
                activeFilter === 'all'
                  ? 'bg-[#102C25] text-[#F8F5EE]'
                  : 'bg-[#E8DFD0]/60 text-[#111714] hover:bg-[#E8DFD0]'
              }`}
            >
              {t.allCategories}
            </button>

            {categories.map((cat) => {
              const active = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#102C25] ${
                    active
                      ? 'bg-[#102C25] text-[#F8F5EE]'
                      : 'bg-[#E8DFD0]/60 text-[#111714] hover:bg-[#E8DFD0]'
                  }`}
                >
                  {lang === 'ar' ? cat.nameAr : cat.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading / Error / Empty States */}
        {loading && (
          <div className="py-16 text-center text-sm text-[#102C25]/70">
            {t.loading}
          </div>
        )}

        {error && (
          <div className="py-12 px-6 rounded-xl bg-[#F8F5EE] border border-[#102C25]/15 text-center text-sm text-[#102C25]">
            {t.error}
          </div>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <div className="py-14 px-6 rounded-xl bg-[#F8F5EE] border border-[#102C25]/15 text-center space-y-4">
            <p className="text-sm sm:text-base text-[#111714]/75">{t.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onFilterChange('all');
              }}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-[#102C25] text-[#F8F5EE] text-xs sm:text-sm font-medium hover:bg-[#102C25]/90 transition-colors cursor-pointer"
            >
              {t.clearFilters}
            </button>
          </div>
        )}

        {/* Menu Items Grid */}
        {!loading && !error && filteredItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item: MenuItem) => {
              const Icon = getCategoryIcon(item.categoryId);
              const cat = categories.find((c) => c.id === item.categoryId);
              const catLabel = cat ? (lang === 'ar' ? cat.nameAr : cat.nameEn) : '';
              const primaryName = lang === 'ar' ? item.nameAr : item.nameEn;
              const secondaryName = lang === 'ar' ? item.nameEn : item.nameAr;
              const desc = lang === 'ar' ? item.descriptionAr : item.descriptionEn;
              const currency = menuData ? (lang === 'ar' ? menuData.currency.ar : menuData.currency.en) : 'SAR';

              const safeImageSrc = getSafeMediaUrl(item.image);
              const showPhoto = Boolean(safeImageSrc && !brokenImages[safeImageSrc]);

              return (
                <article
                  key={item.id}
                  className="group bg-[#F8F5EE] rounded-xl border border-[#102C25]/12 hover:border-[#C9A66B] transition-all duration-200 overflow-hidden flex flex-col"
                >
                  {/* Visual Header: Unique Photo, Bespoke Artwork, or Styled Fallback */}
                  {showPhoto ? (
                    <div className="relative h-44 w-full overflow-hidden bg-[#E8DFD0]">
                      <img
                        src={safeImageSrc}
                        alt={`${primaryName} — ${secondaryName}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [safeImageSrc]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  ) : item.customVisual ? (
                    <MenuCustomVisual
                      visualId={item.customVisual}
                      label={`${primaryName} — ${secondaryName}`}
                    />
                  ) : (
                    <div className="h-20 px-5 pt-4 flex items-center justify-between border-b border-[#102C25]/8 bg-[#E8DFD0]/35">
                      <span className="text-xs font-medium text-[#102C25]/70">
                        {catLabel}
                      </span>
                      <span className="w-9 h-9 rounded-lg bg-[#102C25]/8 flex items-center justify-center text-[#102C25]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      {(showPhoto || item.customVisual) && (
                        <p className="text-xs text-[#102C25]/65">
                          {catLabel}
                        </p>
                      )}
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <h3 className="text-base font-semibold text-[#102C25] leading-snug">
                            {primaryName}
                          </h3>
                          <p className="text-xs font-medium text-[#111714]/60 font-editorial-en tracking-wide">
                            {secondaryName}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="inline-flex items-baseline gap-1 font-semibold text-base sm:text-lg text-[#102C25] tabular-nums">
                            <span>{item.price}</span>
                            <span className="text-xs font-medium text-[#C9A66B]">{currency}</span>
                          </span>
                        </div>
                      </div>

                      {desc && (
                        <p className="text-xs sm:text-sm text-[#111714]/75 leading-relaxed pt-1.5">
                          {desc}
                        </p>
                      )}
                    </div>

                    {item.isTobacco && (
                      <p className="text-xs font-medium text-[#102C25] pt-2 border-t border-[#102C25]/10">
                        {lang === 'ar'
                          ? 'تتوفر كل النكهات · متوفرة في الأماكن المخصصة (+18) وفق الأنظمة المحلية.'
                          : 'All flavors available · Available in designated areas (18+) per local regulations.'}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Compliance & Tax Footnotes */}
        {menuData && (
          <div className="mt-8 pt-6 border-t border-[#102C25]/15 space-y-2 text-xs sm:text-sm text-[#102C25]/80">
            <p>{lang === 'ar' ? menuData.taxNotice.ar : menuData.taxNotice.en}</p>
            {(showShishaCompliance || activeCategoryObj?.complianceNotice) && (
              <p className="text-[#111714]/75">
                {lang === 'ar'
                  ? menuData.categories.find((c) => c.id === 'services')?.complianceNotice?.ar
                  : menuData.categories.find((c) => c.id === 'services')?.complianceNotice?.en}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
