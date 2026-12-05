import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageRoute, ServiceCategoryId } from '../../types';
import { formatINR, SERVICE_CATEGORIES } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface ServiceDiscoveryProps {
  onNavigate: (route: PageRoute) => void;
}

export const ServiceDiscovery: React.FC<ServiceDiscoveryProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState<ServiceCategoryId>('bridal');

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeId) || SERVICE_CATEGORIES[0];

  const handleOpenCategory = (id: ServiceCategoryId) => {
    if (id === 'bridal') {
      onNavigate({ page: 'bridal' });
    } else if (id === 'spa') {
      onNavigate({ page: 'spa' });
    } else {
      onNavigate({ page: 'service', category: id });
    }
  };

  const isDarkTheme = activeId === 'bridal' || activeId === 'hair';

  return (
    <section
      id="service-discovery"
      className="border-t border-[#241713]/10 bg-[#F3E7D6]/45 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10">
          <div className="lg:col-span-7">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              The Beauty Edit
            </p>
            <h2 className="font-editorial mt-2.5 text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.08] text-[#241713]">
              Find Your Signature Beauty Experience.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#39251F]/80">
            Explore our world of beauty, styling, grooming, and wellness through six distinct
            studios—each tailored around personal comfort and craft.
          </p>
        </div>

        {/* Horizontal Editorial Selector Bar */}
        <div
          role="tablist"
          aria-label="Beauty service categories"
          className="flex items-center gap-1 overflow-x-auto border-y border-[#241713]/12 py-3 mb-10"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const selected = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(category.id)}
                className={`group flex items-baseline gap-2.5 px-4 py-2.5 text-left transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF2908] ${
                  selected
                    ? 'bg-[#241713] text-[#FFF8EF]'
                    : 'text-[#39251F]/80 hover:bg-[#241713]/6 hover:text-[#241713]'
                }`}
              >
                <span
                  className={`font-editorial italic text-sm tabular-nums ${
                    selected ? 'text-[#FFA200]' : 'text-[#A99A8C]'
                  }`}
                >
                  {category.index}
                </span>
                <span className="text-[13.5px] font-semibold">{category.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Asymmetric Editorial Showcase */}
        <div
          className={`relative overflow-hidden transition-colors duration-300 ${
            isDarkTheme ? 'bg-[#241713] text-[#FFF8EF]' : 'bg-[#FFF8EF] text-[#241713]'
          } border border-[#241713]/10`}
        >
          {/* Bespoke Discipline Motif SVG */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-80 w-80 opacity-15"
            viewBox="0 0 320 320"
            fill="none"
          >
            {activeId === 'hair' && (
              <>
                <path d="M20 290C110 210 130 90 300 20" stroke="#FFA200" strokeWidth="1.5" />
                <path d="M55 305C150 220 175 110 315 50" stroke="#FF5405" strokeWidth="1" />
              </>
            )}
            {activeId === 'nails' && (
              <>
                <ellipse cx="230" cy="95" rx="68" ry="110" transform="rotate(24 230 95)" stroke="#FF4405" strokeWidth="1.2" />
                <ellipse cx="255" cy="120" rx="44" ry="78" transform="rotate(24 255 120)" stroke="#FFA200" strokeWidth="1" />
              </>
            )}
            {activeId === 'facials' && (
              <>
                <circle cx="220" cy="100" r="88" stroke="#FFA200" strokeWidth="1" />
                <circle cx="250" cy="145" r="56" stroke="#FF5405" strokeWidth="1" />
              </>
            )}
            {activeId === 'beauty-essentials' && (
              <>
                <path d="M90 40L290 240" stroke="#FFA200" strokeWidth="1.4" />
                <rect x="175" y="45" width="96" height="145" stroke="#FFCC00" strokeWidth="1" />
              </>
            )}
            {activeId === 'spa' && (
              <>
                <path d="M240 20C190 95 190 165 240 240C290 165 290 95 240 20Z" stroke="#FFA200" strokeWidth="1.2" />
                <path d="M160 70C140 135 160 195 220 230" stroke="#39251F" strokeWidth="1" />
              </>
            )}
            {activeId === 'bridal' && (
              <>
                <path d="M220 30C220 90 170 140 110 140C170 140 220 190 220 250C220 190 270 140 330 140C270 140 220 90 220 30Z" stroke="#FFCC00" strokeWidth="1.2" />
              </>
            )}
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image Column */}
            <div className="relative lg:col-span-6 min-h-[340px] lg:min-h-[540px] overflow-hidden">
              <EditorialImage
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241713]/75 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#FFF8EF]">
                <div>
                  <p className="text-[12px] text-[#FFCC00] tabular-nums">
                    Service {activeCategory.index} · Starting {formatINR(activeCategory.startingPrice)}
                  </p>
                  <p className="font-editorial text-2xl">{activeCategory.title}</p>
                </div>
              </div>
            </div>

            {/* Content & Curated Offerings Column */}
            <div className="relative z-10 lg:col-span-6 flex flex-col justify-between p-7 sm:p-10 lg:p-14">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-[12.5px]">
                  <span className="font-editorial italic text-xl text-[#FFA200] tabular-nums">
                    {activeCategory.index}
                  </span>
                  <span
                    className={
                      isDarkTheme ? 'text-[#F3E7D6]/75' : 'text-[#39251F]/70'
                    }
                  >
                    {activeCategory.shortTitle} · Curated Menu in INR
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl leading-tight">
                    {activeCategory.title}
                  </h3>
                  <p
                    className={`mt-4 text-[15px] leading-[1.75] ${
                      isDarkTheme ? 'text-[#F3E7D6]/85' : 'text-[#39251F]/85'
                    }`}
                  >
                    {activeCategory.summary}
                  </p>
                </div>

                {/* Curated Offerings List with INR Prices */}
                <div
                  className={`border-t pt-6 ${
                    isDarkTheme ? 'border-[#FFF8EF]/14' : 'border-[#241713]/12'
                  }`}
                >
                  <p
                    className={`mb-4 text-[12.5px] font-semibold tracking-wide ${
                      isDarkTheme ? 'text-[#FFA200]' : 'text-[#FF2908]'
                    }`}
                  >
                    Featured Offerings
                  </p>
                  <div className="divide-y divide-current/10">
                    {activeCategory.treatments.slice(0, 4).map((t) => (
                      <div
                        key={t.id}
                        className="flex items-baseline justify-between gap-4 py-3 text-[14px]"
                      >
                        <div>
                          <p className="font-medium">{t.name}</p>
                          <p
                            className={`text-[12.5px] ${
                              isDarkTheme ? 'text-[#A99A8C]' : 'text-[#39251F]/65'
                            }`}
                          >
                            {t.group} · {t.duration}
                          </p>
                        </div>
                        <span className="tabular-nums font-semibold shrink-0">
                          {t.priceLabel || formatINR(t.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenCategory(activeCategory.id)}
                  className="inline-flex items-center gap-2 bg-[#FF2908] px-6 py-3.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E02205]"
                >
                  <span>{activeCategory.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'book', presetService: activeCategory.shortTitle })
                  }
                  className={`border px-6 py-3.5 text-[13.5px] font-semibold transition-colors ${
                    isDarkTheme
                      ? 'border-[#FFF8EF]/30 text-[#FFF8EF] hover:border-[#FFA200] hover:text-[#FFA200]'
                      : 'border-[#241713]/25 text-[#241713] hover:border-[#241713]'
                  }`}
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
