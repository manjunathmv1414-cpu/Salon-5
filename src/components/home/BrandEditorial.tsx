import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../../types';
import { IMAGES } from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface BrandEditorialProps {
  onNavigate: (route: PageRoute) => void;
}

export const BrandEditorial: React.FC<BrandEditorialProps> = ({ onNavigate }) => {
  return (
    <section className="bg-[#FFF8EF] py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Asymmetric Editorial Photo Composition */}
          <div className="relative lg:col-span-7">
            <div className="aspect-[16/11] w-full overflow-hidden bg-[#F3E7D6]">
              <EditorialImage
                src={IMAGES.salonInterior}
                alt="Curved lime-washed ivory salon interior with arched brass mirrors and walnut styling stations"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping Close-up Beauty Frame */}
            <div className="mt-6 sm:mt-0 sm:absolute sm:-bottom-10 sm:right-6 lg:-right-8 w-full sm:w-56 md:w-64 overflow-hidden border-[6px] border-[#FFF8EF] bg-[#39251F] shadow-[0_24px_48px_-16px_rgba(36,23,19,0.22)]">
              <div className="aspect-[4/5]">
                <EditorialImage
                  src={IMAGES.bridalDetail}
                  alt="Intimate Indian bridal beauty close-up with warm bronze eye makeup and silk veil"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-5 lg:pl-6 space-y-6 pt-4 sm:pt-12 lg:pt-0">
            <div className="flex items-baseline gap-4">
              <span className="font-editorial italic text-4xl text-[#FFA200] tabular-nums">
                01
              </span>
              <span className="text-[12.5px] font-medium tracking-[0.14em] text-[#39251F]/70">
                The Aaranya Philosophy
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] text-[#241713]">
              More Than a Salon.{' '}
              <span className="italic font-normal text-[#39251F]">A Celebration of You.</span>
            </h2>

            <p className="text-[15.5px] leading-[1.75] text-[#39251F]/85">
              From everyday grooming to milestone Indian celebrations, discover beauty and wellness
              experiences designed around your individuality. Explore precision hair styling, calm
              dermal facials, refined nail artistry, and candlelit spa rituals in one thoughtfully
              architected destination.
            </p>

            <div className="border-y border-[#241713]/12 py-5">
              <p className="font-editorial italic text-xl leading-snug text-[#241713]">
                “Your Beauty. Your Ritual. Your Signature — crafted with patience, warmth, and an
                unmistakable editorial eye.”
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="group inline-flex items-center gap-3 text-[14px] font-semibold text-[#241713] transition-colors hover:text-[#FF2908]"
              >
                <span className="border-b border-[#241713] pb-1 group-hover:border-[#FF2908] transition-colors">
                  Discover Our Story
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
