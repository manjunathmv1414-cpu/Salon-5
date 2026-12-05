import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageRoute } from '../../types';
import { BRIDAL_PACKAGES, formatINR, IMAGES } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface BridalStudioFeatureProps {
  onNavigate: (route: PageRoute) => void;
}

export const BridalStudioFeature: React.FC<BridalStudioFeatureProps> = ({ onNavigate }) => {
  const [selectedPkgId, setSelectedPkgId] = useState<string>('wedding-day-bridal');
  const activePkg =
    BRIDAL_PACKAGES.find((p) => p.id === selectedPkgId) || BRIDAL_PACKAGES[1];

  return (
    <section className="relative overflow-hidden bg-[#39251F] text-[#FFF8EF]">
      {/* Full-Width Royal Indian Bridal Magazine Hero Frame */}
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative min-h-[520px] lg:min-h-[680px] w-full overflow-hidden">
          <EditorialImage
            src={IMAGES.bridalRoyal}
            alt="Radiant Indian bride wearing embroidered crimson and gold lehenga, kundan polki jewellery, and fresh jasmine mogra low bun"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#241713] via-[#241713]/45 to-[#241713]/20"
          />

          <div className="relative z-10 flex min-h-[520px] lg:min-h-[680px] flex-col justify-between px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
            <div className="flex items-center justify-between text-[12.5px] font-medium tracking-[0.14em] text-[#FFCC00]">
              <span>The Indian Bridal Edit</span>
              <span className="hidden sm:inline text-[#F3E7D6]/85">
                Private Bridal Suite · In-Studio &amp; Destination
              </span>
            </div>

            <div className="max-w-3xl space-y-5">
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.02] text-[#FFF8EF]">
                Every Bride Deserves{' '}
                <span className="italic font-normal text-[#FFCC00]">Her Own Spotlight.</span>
              </h2>
              <p className="max-w-xl text-[15.5px] leading-[1.75] text-[#F3E7D6]/90">
                Inspired by timeless Indian craftsmanship and contemporary editorial beauty—thoughtfully
                coordinated around your silk weaves, heirloom jewellery, and ceremony lighting from
                Haldi sun to midnight pheras.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'book',
                      presetService: 'Bridal Makeup',
                      presetDetail: 'Bridal Consultation & Trial',
                    })
                  }
                  className="inline-flex items-center gap-2.5 bg-[#FF2908] px-7 py-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#E02205]"
                >
                  <span>Let&apos;s Create Your Bridal Look</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'bridal' })}
                  className="border border-[#FFF8EF]/35 bg-[#241713]/50 backdrop-blur-xs px-7 py-4 text-[14px] font-semibold text-[#FFF8EF] transition-colors hover:border-[#FFCC00] hover:text-[#FFCC00]"
                >
                  Enter Bridal Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Lookbook Detail + Curated Bridal Packages in INR */}
      <div className="bg-[#241713] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-stretch">
            {/* Asymmetric Intimate Bridal Detail Portrait */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="relative overflow-hidden bg-[#39251F] aspect-[3/4]">
                <EditorialImage
                  src={IMAGES.bridalDetail}
                  alt="Close-up Indian bridal makeup featuring warm bronze shimmer eyes, antique gold nath, and bridal mehendi"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241713]/85 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="text-[12px] text-[#FFA200]">Bespoke Look Planning</p>
                  <p className="font-editorial text-2xl text-[#FFF8EF]">
                    Skin-True Luminosity &amp; Veil Draping
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-[#FFF8EF]/12 pt-5 text-[13.5px] text-[#F3E7D6]/85">
                <div>
                  <p className="font-editorial text-lg text-[#FFCC00]">Traditional &amp; Modern</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#A99A8C]">
                    South Indian muhurtham, North Indian pheras, Maharashtrian &amp; contemporary couture looks.
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-lg text-[#FFCC00]">Jewellery &amp; Draping</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#A99A8C]">
                    Precision double-dupatta setting, saree pleating, and fresh mogra floral styling.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Bridal Packages Showcase */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-[#FFF8EF] text-[#241713] p-7 sm:p-10 lg:p-12">
              <div className="space-y-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end border-b border-[#241713]/12 pb-6">
                  <div>
                    <p className="text-[12.5px] font-medium tracking-[0.12em] text-[#FF2908]">
                      Bridal Packages · Indicative INR Tariffs
                    </p>
                    <h3 className="font-editorial mt-1.5 text-3xl sm:text-4xl text-[#241713]">
                      Curated Wedding Celebrations
                    </h3>
                  </div>
                  <p className="text-[12.5px] text-[#39251F]/70">
                    Tailorable to your ceremonies
                  </p>
                </div>

                {/* Package Selector Tabs */}
                <div className="flex flex-wrap gap-2">
                  {BRIDAL_PACKAGES.map((pkg) => {
                    const selected = pkg.id === activePkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className={`px-4 py-2.5 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                          selected
                            ? 'bg-[#241713] text-[#FFCC00]'
                            : 'bg-[#F3E7D6]/70 text-[#39251F] hover:bg-[#F3E7D6]'
                        }`}
                      >
                        {pkg.title}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Package Details */}
                <div className="bg-[#F3E7D6]/45 border border-[#241713]/10 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="text-[12.5px] text-[#39251F]/75">
                        {activePkg.occasion} · {activePkg.duration}
                      </p>
                      <h4 className="font-editorial mt-1 text-3xl text-[#241713]">
                        {activePkg.title}
                      </h4>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="block text-[11.5px] text-[#39251F]/65">
                        Package Investment
                      </span>
                      <span className="font-editorial tabular-nums text-3xl font-semibold text-[#FF2908]">
                        {formatINR(activePkg.price)}
                      </span>
                    </div>
                  </div>

                  <p className="text-[15px] leading-[1.75] text-[#39251F]/90">
                    {activePkg.description}
                  </p>

                  <div className="border-t border-[#241713]/10 pt-5">
                    <p className="text-[12.5px] font-semibold text-[#241713] mb-3">
                      Included in This Experience
                    </p>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {activePkg.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2.5 text-[13.5px] text-[#39251F]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4405]" aria-hidden="true" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#241713]/10 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'book',
                      presetService: 'Bridal Makeup',
                      presetDetail: `${activePkg.title} (${formatINR(activePkg.price)})`,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#FF2908] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E02205]"
                >
                  <span>Enquire About {activePkg.title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'bridal', packageId: activePkg.id })}
                  className="text-[13.5px] font-semibold text-[#241713] underline underline-offset-4 hover:text-[#FF2908]"
                >
                  Compare All 5 Bridal Packages
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
