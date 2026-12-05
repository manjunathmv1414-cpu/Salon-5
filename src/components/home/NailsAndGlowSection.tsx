import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../../types';
import { formatINR, GLOW_CATEGORIES, IMAGES, SERVICE_CATEGORIES } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface NailsAndGlowSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export const NailsAndGlowSection: React.FC<NailsAndGlowSectionProps> = ({ onNavigate }) => {
  const [activeGlowIdx, setActiveGlowIdx] = useState(2); // Saffron & Kansa Wand Rejuvenating
  const activeGlow = GLOW_CATEGORIES[activeGlowIdx];
  const nailCategory = SERVICE_CATEGORIES.find((c) => c.id === 'nails')!;

  return (
    <>
      {/* SECTION 9: NAIL ARTISTRY — THE DETAIL EDIT */}
      <section className="relative overflow-hidden bg-[#FFF8EF] py-20 lg:py-28">
        {/* Subtle nail-polish stroke SVG motif */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-12 h-56 w-56 opacity-20"
          viewBox="0 0 220 220"
          fill="none"
        >
          <path
            d="M35 170C58 84 128 38 192 52C205 55 186 112 130 156C82 194 26 205 35 170Z"
            stroke="#FF4405"
            strokeWidth="1.4"
          />
        </svg>

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            {/* Editorial Copy & Nail Menu */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                Nail Artistry · The Detail Edit
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.06] text-[#241713]">
                Little Details.{' '}
                <span className="italic font-normal text-[#39251F]">Beautiful Statements.</span>
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#39251F]/85">
                Architectural almond shapes, translucent rose-nude glazing, 24k gold-leaf festive
                accents, and meticulous cuticle care—crafted in our calm, hygienic nail studio.
              </p>

              <div className="divide-y divide-[#241713]/10 border-y border-[#241713]/12">
                {nailCategory.treatments.slice(0, 4).map((t) => (
                  <div
                    key={t.id}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-[14px]"
                  >
                    <div>
                      <span className="font-medium text-[#241713]">{t.name}</span>
                      <span className="ml-2 text-[12px] text-[#39251F]/65">{t.duration}</span>
                    </div>
                    <span className="tabular-nums font-semibold text-[#241713] shrink-0">
                      {t.priceLabel || formatINR(t.price)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'book', presetService: 'Nails' })}
                  className="inline-flex items-center gap-2 bg-[#241713] px-7 py-3.5 text-[14px] font-semibold text-[#FFF8EF] transition-colors hover:bg-[#FF2908]"
                >
                  <span>Book a Nail Session</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'service', category: 'nails' })}
                  className="text-[13.5px] font-semibold text-[#241713] underline underline-offset-4 hover:text-[#FF2908]"
                >
                  Explore Nail Studio
                </button>
              </div>
            </div>

            {/* Asymmetric Macro Nail Gallery */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-5 items-end">
              <div className="col-span-12 sm:col-span-7 overflow-hidden bg-[#F3E7D6] aspect-[3/4]">
                <EditorialImage
                  src={IMAGES.nailMacro}
                  alt="Macro photograph of graceful Indian hands with sheer rose-nude almond manicure and 24k gold foil"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-12 sm:col-span-5 flex flex-col justify-between gap-5">
                <div className="bg-[#241713] p-6 text-[#FFF8EF] space-y-2">
                  <p className="text-[12px] text-[#FFCC00]">Featured Look</p>
                  <p className="font-editorial text-2xl leading-snug">
                    Discover Your Next Nail Look.
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#F3E7D6]/80">
                    Sheer Rose-Quartz &amp; Gold Leaf — our signature pairing for engagements and
                    festive evenings.
                  </p>
                </div>
                <div className="overflow-hidden aspect-[4/3] bg-[#F3E7D6]">
                  <EditorialImage
                    src={IMAGES.bridalDetail}
                    alt="Bridal hands with mehendi and refined manicured nails holding a gold-bordered dupatta"
                    className="h-full w-full object-cover object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: SKINCARE & FACIAL EXPERIENCES — THE GLOW STUDIO */}
      <section className="border-t border-[#241713]/10 bg-[#FFF8EF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-12">
            <div className="lg:col-span-7">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF5405]">
                The Glow Studio · Skincare &amp; Facials
              </p>
              <h2 className="font-editorial mt-2.5 text-4xl sm:text-5xl font-medium leading-[1.06] text-[#241713]">
                Make Time for{' '}
                <span className="italic font-normal text-[#39251F]">Your Skin.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#39251F]/80">
              Unhurried facial rituals focused on natural skin comfort, barrier nourishment, and
              gentle sculpting touch—always adapted to your skin on the day of your visit.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            {/* Interactive Treatment Category Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
              {GLOW_CATEGORIES.map((cat, idx) => {
                const selected = idx === activeGlowIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveGlowIdx(idx)}
                    className={`w-full border p-5 text-left transition-colors ${
                      selected
                        ? 'border-[#241713] bg-[#F3E7D6]'
                        : 'border-[#241713]/12 bg-white hover:border-[#241713]/35'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-editorial text-2xl text-[#241713]">{cat.title}</h3>
                      <span className="tabular-nums text-[13px] font-semibold text-[#FF2908] shrink-0">
                        From {formatINR(cat.startingPrice)}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#39251F]/75">
                      {cat.subtitle} · {cat.duration}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Facial Treatment Editorial Feature */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 border border-[#241713]/10 bg-[#F3E7D6]/40 overflow-hidden">
              <div className="md:col-span-6 min-h-[300px] overflow-hidden">
                <EditorialImage
                  src={activeGlow.image}
                  alt={activeGlow.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="md:col-span-6 flex flex-col justify-between p-7 sm:p-9">
                <div className="space-y-5">
                  <p className="text-[12.5px] text-[#39251F]/70 tabular-nums">
                    {activeGlow.duration} · Starting {formatINR(activeGlow.startingPrice)}
                  </p>
                  <h3 className="font-editorial text-3xl text-[#241713]">
                    {activeGlow.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.75] text-[#39251F]/85">
                    {activeGlow.description}
                  </p>
                  <div className="border-t border-[#241713]/12 pt-4">
                    <p className="text-[12px] font-semibold text-[#241713] mb-2">
                      Available Studio Rituals
                    </p>
                    <ul className="space-y-1.5 text-[13.5px] text-[#39251F]/85">
                      {activeGlow.rituals.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'service', category: 'facials' })}
                    className="inline-flex items-center gap-2 bg-[#FF2908] px-6 py-3.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E02205]"
                  >
                    <span>Explore Facial Services</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
