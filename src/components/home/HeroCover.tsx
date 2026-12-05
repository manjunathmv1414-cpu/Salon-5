import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../../types';
import { IMAGES } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface HeroCoverProps {
  onNavigate: (route: PageRoute) => void;
}

export const HeroCover: React.FC<HeroCoverProps> = ({ onNavigate }) => {
  const scrollToDiscovery = () => {
    const el = document.getElementById('service-discovery');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF8EF]">
      {/* Full-bleed Editorial Magazine Cover Frame */}
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative min-h-[640px] lg:min-h-[760px] xl:min-h-[820px] w-full overflow-hidden">
          {/* Background Indian Beauty Editorial Portrait */}
          <EditorialImage
            src={IMAGES.heroIndianBeauty}
            alt="Poised Indian woman with glossy dark waves, natural luminous skin, and sculpted gold earrings"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-[72%_20%] sm:object-[68%_18%] lg:object-right"
          />

          {/* Warm editorial left-side gradient scrim for effortless text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FFF8EF]/96 via-[#FFF8EF]/78 to-transparent sm:from-[#FFF8EF]/92 sm:via-[#FFF8EF]/62 sm:to-transparent lg:from-[#FFF8EF]/88 lg:via-[#FFF8EF]/40 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241713]/30 to-transparent lg:hidden"
          />

          {/* Subtle golden editorial arc SVG accent */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-8 h-64 w-64 opacity-30 hidden lg:block"
            viewBox="0 0 260 260"
            fill="none"
          >
            <path
              d="M12 248C28 118 118 28 248 12"
              stroke="#FFA200"
              strokeWidth="1"
            />
          </svg>

          {/* Editorial Content Overlay */}
          <div className="relative z-10 flex min-h-[640px] lg:min-h-[760px] xl:min-h-[820px] flex-col justify-between px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
            {/* Top Editorial Masthead Row */}
            <div className="flex items-center justify-between text-[12.5px] font-medium tracking-[0.14em] text-[#39251F]/80">
              <span>The Art of Beauty &amp; Wellness</span>
              <span className="hidden md:inline text-[#241713]/70">
                Bandra West · Mumbai
              </span>
            </div>

            {/* Main Magazine Cover Typography */}
            <div className="my-auto max-w-2xl py-8 lg:py-0">
              <h1 className="font-editorial text-[clamp(2.85rem,6.2vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[#241713]">
                Beauty Is{' '}
                <span className="italic font-normal text-[#FF2908]">Your</span>
                <br />
                Signature.
              </h1>

              <p className="mt-6 max-w-md text-[15.5px] leading-[1.7] text-[#39251F]/90 sm:text-[16.5px]">
                Discover a premium Indian salon and spa experience where personal style, bridal
                artistry, and unhurried wellness rituals come together.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'book' })}
                  className="inline-flex items-center gap-2.5 bg-[#FF2908] px-7 py-4 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#E02205] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241713] whitespace-nowrap"
                >
                  <span>Book Your Experience</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={scrollToDiscovery}
                  className="inline-flex items-center gap-2 border border-[#241713]/30 bg-[#FFF8EF]/75 backdrop-blur-xs px-7 py-4 text-[14px] font-semibold text-[#241713] transition-colors duration-200 hover:border-[#241713] hover:bg-[#FFF8EF] whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>
            </div>

            {/* Bottom Cover Bar & Scroll Indicator */}
            <div className="flex items-end justify-between gap-6 border-t border-[#241713]/12 pt-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#241713]/85">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'bridal' })}
                  className="font-medium hover:text-[#FF2908] transition-colors"
                >
                  Bridal Studio
                </button>
                <span aria-hidden="true" className="text-[#FFA200]">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'service', category: 'hair' })}
                  className="font-medium hover:text-[#FF2908] transition-colors"
                >
                  Hair Artistry
                </button>
                <span aria-hidden="true" className="text-[#FFA200]">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'spa' })}
                  className="font-medium hover:text-[#FF2908] transition-colors"
                >
                  Ayurvedic Spa Sanctuary
                </button>
              </div>

              <button
                type="button"
                onClick={scrollToDiscovery}
                aria-label="Scroll to explore salon services"
                className="hidden sm:inline-flex items-center gap-2.5 text-[12.5px] font-medium text-[#241713]/80 hover:text-[#FF2908] transition-colors"
              >
                <span>Scroll to Discover</span>
                <span className="inline-flex h-7 w-7 items-center justify-center border border-[#241713]/25 rounded-full">
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>

          {/* Vertical Editorial Margin Statement */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 xl:flex flex-col items-center gap-4"
          >
            <span className="h-12 w-px bg-[#FFF8EF]/65" />
            <span className="vertical-text text-[11px] font-medium tracking-[0.22em] text-[#FFF8EF] drop-shadow-[0_1px_6px_rgba(36,23,19,0.65)]">
              Your Beauty · Your Ritual · Your Signature
            </span>
            <span className="h-12 w-px bg-[#FFA200]" />
          </div>
        </div>
      </div>
    </section>
  );
};
