import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../../types';
import { formatINR, IMAGES, SERVICE_CATEGORIES, SPA_JOURNEY_STEPS } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface SpaEscapeFeatureProps {
  onNavigate: (route: PageRoute) => void;
}

export const SpaEscapeFeature: React.FC<SpaEscapeFeatureProps> = ({ onNavigate }) => {
  const spaCategory = SERVICE_CATEGORIES.find((c) => c.id === 'spa')!;

  return (
    <section className="bg-[#F3E7D6] text-[#241713]">
      {/* Cinematic Full-Width Indian Sanctuary Photograph */}
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative min-h-[480px] lg:min-h-[640px] w-full overflow-hidden">
          <EditorialImage
            src={IMAGES.spaSanctuary}
            alt="Serene Indian Ayurvedic spa sanctuary with carved teakwood massage bed, brass diyas, stone lotus bowl, and warm jali twilight"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#241713]/85 via-[#241713]/30 to-transparent"
          />

          <div className="relative z-10 flex min-h-[480px] lg:min-h-[640px] flex-col justify-between px-5 py-12 sm:px-8 lg:px-14 lg:py-16 text-[#FFF8EF]">
            <div className="flex items-center justify-between text-[12.5px] font-medium tracking-[0.14em] text-[#FFCC00]">
              <span>Spa &amp; Wellness Sanctuary</span>
              <span className="hidden sm:inline text-[#F3E7D6]/85">
                Candlelit Private Suites · Botanical Bodywork
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.03] text-[#FFF8EF]">
                  Slow Down. Breathe.{' '}
                  <span className="italic font-normal text-[#F3E7D6]">Reconnect.</span>
                </h2>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'spa' })}
                  className="inline-flex items-center gap-2.5 bg-[#FFF8EF] px-7 py-4 text-[14px] font-semibold text-[#241713] transition-colors hover:bg-[#FFCC00]"
                >
                  <span>Discover Spa Experiences</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Serene Editorial Statement + Horizontal 4-Step Wellness Journey */}
      <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center pb-16 border-b border-[#241713]/12">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-editorial italic text-2xl sm:text-3xl lg:text-[34px] leading-[1.35] text-[#241713]">
              “Quiet architecture, warm linen, freshly steamed herbal potlis, and the unhurried scent
              of Madurai mogra and Mysore sandalwood.”
            </p>
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              {spaCategory.treatments.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'book',
                      presetService: 'Spa & Wellness',
                      presetDetail: item.name,
                    })
                  }
                  className="group bg-[#FFF8EF]/75 border border-[#241713]/10 p-4 text-left transition-colors hover:bg-[#FFF8EF]"
                >
                  <p className="text-[12px] text-[#39251F]/65 tabular-nums">
                    {item.duration} · {formatINR(item.price)}
                  </p>
                  <p className="mt-1.5 font-editorial text-lg leading-snug text-[#241713] group-hover:text-[#FF2908] transition-colors">
                    {item.name}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden aspect-[4/3] bg-[#241713]">
              <EditorialImage
                src={IMAGES.spaBotanicals}
                alt="Hand-tied linen herbal potli compresses, amber oil bottles, and brass bowl with floating jasmine and marigold petals"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Step Horizontal Wellness Journey */}
        <div className="pt-14">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#39251F]/75">
              The Sanctuary Rhythm
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'book', presetService: 'Spa & Wellness' })}
              className="text-[13.5px] font-semibold text-[#FF2908] hover:underline underline-offset-4"
            >
              Reserve Your Spa Experience
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SPA_JOURNEY_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="space-y-3 border-t border-[#241713]/18 pt-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial italic text-3xl text-[#FF5405] tabular-nums">
                    {stage.step}
                  </span>
                  <h3 className="font-editorial text-2xl text-[#241713]">{stage.title}</h3>
                </div>
                <p className="text-[14px] leading-[1.7] text-[#39251F]/80">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
