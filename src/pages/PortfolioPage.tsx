import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
} from '../data/gallery';
import { filterItemsByCategory, wrapIndex } from '../utils/router';
import { LuxuryImage } from '../components/LuxuryImage';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/MotionPrimitives';

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () => filterItemsByCategory(PORTFOLIO_ITEMS, activeCategory),
    [activeCategory]
  );

  const handleCategoryChange = (cat: PortfolioCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <div className="w-full">
      {/* Header banner */}
      <section className="surface-navy text-[#FAF8F5] pt-32 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.22em] text-[#B68A5C]">
              Portfolio
            </p>
            <h1 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] max-w-4xl">
              Finishes, proportions &amp; spatial direction
            </h1>
            <div className="divider-silver-left my-8 max-w-xl" />
            <p className="max-w-2xl text-[15px] sm:text-base leading-[1.75] text-[#D7DCE4]/85">
              A curated gallery spanning kitchens, wardrobes, TV units, living interiors,
              and office workspaces. Click any study to open the full-screen viewer.
            </p>
            <p className="mt-4 text-xs text-[#93A0B4]">
              Note: All photographs shown on this page are illustrative reference images representing design direction and finish moods rather than completed client residences.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter bar + Masonry gallery */}
      <section className="bg-[#F6F3EE] py-14 sm:py-20 min-h-[70vh]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Interactive category filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#051F47]/15 pb-6 mb-12">
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-2"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-4 py-2 text-xs sm:text-sm tracking-[0.03em] whitespace-nowrap shrink-0 transition-all duration-200 border ${
                      isActive
                        ? 'border-[#051F47] bg-[#051F47] text-[#FAF8F5] font-medium'
                        : 'border-[#051F47]/20 text-[#334155] hover:border-[#051F47]/55 hover:text-[#051F47]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs tabular-nums text-[#5B6678]">
              {visibleItems.length} {visibleItems.length === 1 ? 'study' : 'studies'}
            </p>
          </div>

          {/* Editorial CSS masonry columns */}
          <div
            key={activeCategory}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 transition-opacity duration-300"
          >
            {visibleItems.map((item, idx) => {
              const aspectClass =
                item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : item.aspect === 'tall'
                  ? 'aspect-[4/5]'
                  : 'aspect-[4/3]';
              return (
                <article
                  key={item.id}
                  className="break-inside-avoid group relative overflow-hidden bg-[#051F47]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title} (${item.category})`}
                    className="block w-full text-left focus-visible:outline-offset-[-3px]"
                  >
                    <LuxuryImage
                      src={item.src}
                      alt={item.alt}
                      className={`${aspectClass} w-full`}
                      imgClassName="group-hover:scale-105"
                      overlayClassName="bg-gradient-to-t from-[#031531]/85 via-[#031531]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-[#FAF8F5]">
                      <div>
                        <p className="text-[11px] tracking-[0.14em] text-[#D7DCE4]/85">
                          {item.category}
                        </p>
                        <h2 className="mt-1 font-editorial text-2xl leading-tight">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-[#D7DCE4]/80">
                          {item.detail}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#FAF8F5]/40 text-[#FAF8F5] opacity-80 group-hover:opacity-100 group-hover:bg-[#FAF8F5] group-hover:text-[#051F47] transition-all duration-200"
                      >
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : wrapIndex(prev - 1, visibleItems.length)
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : wrapIndex(prev + 1, visibleItems.length)
          )
        }
      />
    </div>
  );
}
