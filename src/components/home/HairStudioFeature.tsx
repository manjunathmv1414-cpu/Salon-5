import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../../types';
import { formatINR, HAIR_STUDIO_TABS } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface HairStudioFeatureProps {
  onNavigate: (route: PageRoute) => void;
}

export const HairStudioFeature: React.FC<HairStudioFeatureProps> = ({ onNavigate }) => {
  const [selectedIndex, setSelectedIndex] = useState(1); // Start on dramatic Caramel Balayage Hair Colour portrait
  const activeTab = HAIR_STUDIO_TABS[selectedIndex];

  return (
    <section className="relative overflow-hidden bg-[#241713] py-24 lg:py-32 text-[#FFF8EF]">
      {/* Subtle flowing hair-strand SVG accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[440px] w-[440px] opacity-[0.09]"
        viewBox="0 0 420 420"
        fill="none"
      >
        <path d="M20 400C90 250 220 210 380 40" stroke="#FFA200" strokeWidth="1.5" />
        <path d="M60 415C130 270 255 235 405 75" stroke="#FF5405" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Masthead */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#FFF8EF]/14 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FFA200]">
              The Hair Studio
            </p>
            <h2 className="font-editorial mt-3 text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.04] text-[#FFF8EF]">
              Your Hair. Your Style.{' '}
              <span className="italic font-normal text-[#FFCC00]">Your Statement.</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#F3E7D6]/80">
            Crafted around the natural richness, volume, and movement of Indian hair—from sculpted
            precision cuts to sunlit espresso-caramel balayage and warm botanical scalp rituals.
          </p>
        </div>

        {/* Interactive Side-Mounted Vertical Selector + Dramatic Feature Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
          {/* Left Side-Mounted Vertical Navigation */}
          <div className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {HAIR_STUDIO_TABS.map((tab, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`group flex flex-col justify-between border px-5 py-4 text-left transition-all duration-200 shrink-0 lg:shrink ${
                    active
                      ? 'border-[#FFA200] bg-[#39251F] text-[#FFF8EF]'
                      : 'border-[#FFF8EF]/12 bg-transparent text-[#F3E7D6]/70 hover:border-[#FFF8EF]/30 hover:text-[#FFF8EF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 w-full">
                    <span className="font-editorial text-xl">{tab.title}</span>
                    <span
                      className={`tabular-nums text-[12px] ${
                        active ? 'text-[#FFCC00]' : 'text-[#A99A8C]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <span
                    className={`mt-1 text-[12px] tabular-nums ${
                      active ? 'text-[#F3E7D6]/85' : 'text-[#A99A8C]'
                    }`}
                  >
                    From {formatINR(tab.startingPrice)} · {tab.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center Dramatic Indian Hair Portrait */}
          <div className="lg:col-span-5 relative overflow-hidden bg-[#39251F] min-h-[420px] lg:min-h-[560px]">
            <EditorialImage
              src={activeTab.image}
              alt={activeTab.imageAlt}
              className="h-full w-full object-cover object-top transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241713]/80 to-transparent"
            />
            <div className="absolute bottom-5 left-6 right-6 flex items-baseline justify-between">
              <span className="font-editorial italic text-xl text-[#FFF8EF]">
                {activeTab.title}
              </span>
              <span className="tabular-nums text-[12.5px] text-[#FFCC00]">
                Starting {formatINR(activeTab.startingPrice)}
              </span>
            </div>
          </div>

          {/* Right Service Storytelling & Pricing Menu */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#39251F]/70 border border-[#FFF8EF]/12 p-7 sm:p-9">
            <div className="space-y-6">
              <div>
                <p className="text-[12.5px] text-[#FFA200]">
                  Hair Artistry · {activeTab.duration}
                </p>
                <h3 className="font-editorial mt-2 text-3xl text-[#FFF8EF]">
                  {activeTab.subtitle}
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.75] text-[#F3E7D6]/85">
                  {activeTab.description}
                </p>
              </div>

              <div className="border-t border-[#FFF8EF]/14 pt-6 space-y-3">
                <p className="text-[12.5px] font-semibold text-[#FFCC00]">
                  Signature {activeTab.title} Menu
                </p>
                <ul className="divide-y divide-[#FFF8EF]/10">
                  {activeTab.signatureItems.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 py-3 text-[14px]"
                    >
                      <span className="text-[#FFF8EF]/90">{item.name}</span>
                      <span className="tabular-nums font-semibold text-[#FFCC00] shrink-0">
                        {formatINR(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'book',
                    presetService: 'Hair',
                    presetDetail: activeTab.title,
                  })
                }
                className="flex w-full items-center justify-center gap-2 bg-[#FF2908] px-6 py-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#E02205]"
              >
                <span>Book Your Hair Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'service', category: 'hair' })}
                className="w-full py-2 text-center text-[13px] font-medium text-[#F3E7D6]/80 hover:text-[#FFA200] transition-colors"
              >
                View Complete Hair Studio Menu &amp; FAQs
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
