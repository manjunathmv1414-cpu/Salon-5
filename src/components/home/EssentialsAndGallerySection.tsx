import React, { useState } from 'react';
import { ArrowUpRight, Check, ShoppingBag, X } from 'lucide-react';
import { BeautyProduct, GalleryItem, PageRoute } from '../../types';
import {
  BEAUTY_PRODUCTS,
  formatINR,
  GALLERY_ITEMS,
  IMAGES,
  SALON_PILLARS,
} from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';

interface EssentialsAndGallerySectionProps {
  onNavigate: (route: PageRoute) => void;
  onAddToBag: (product: BeautyProduct) => void;
}

const GALLERY_FILTERS = ['All Looks', 'Bridal', 'Hair', 'Spa', 'Nails', 'Makeup'] as const;

export const EssentialsAndGallerySection: React.FC<EssentialsAndGallerySectionProps> = ({
  onNavigate,
  onAddToBag,
}) => {
  const [galleryFilter, setGalleryFilter] = useState<(typeof GALLERY_FILTERS)[number]>('All Looks');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleGallery =
    galleryFilter === 'All Looks'
      ? GALLERY_ITEMS.slice(0, 6)
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const handleQuickAdd = (product: BeautyProduct) => {
    onAddToBag(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <>
      {/* SECTION 13: BEAUTY ESSENTIALS — THE PRODUCT & GROOMING EDIT */}
      <section className="border-t border-[#241713]/10 bg-[#F3E7D6]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                Beauty Essentials · Apothecary &amp; Grooming
              </p>
              <h2 className="font-editorial mt-2.5 text-4xl sm:text-5xl font-medium leading-[1.06] text-[#241713]">
                Carry the Ritual Home.
              </h2>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'service', category: 'beauty-essentials' })}
                className="text-[13.5px] font-semibold text-[#241713] underline underline-offset-4 hover:text-[#FF2908]"
              >
                Explore Grooming &amp; Makeup Services
              </button>
            </div>
          </div>

          {/* Editorial Product Grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {BEAUTY_PRODUCTS.map((product) => {
              const justAdded = addedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between bg-[#FFF8EF] border border-[#241713]/10 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3E7D6]">
                      <EditorialImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <p className="text-[12px] text-[#39251F]/65">
                        {product.category} · {product.volume}
                      </p>
                      <h3 className="font-editorial text-xl leading-snug text-[#241713]">
                        {product.name}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-[#39251F]/80">
                        {product.description}
                      </p>
                      <p className="pt-1 text-[12px] text-[#A99A8C]">{product.notes}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#241713]/10 px-5 py-4">
                    <span className="tabular-nums text-[16px] font-semibold text-[#241713]">
                      {formatINR(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                        justAdded
                          ? 'bg-[#241713] text-[#FFCC00]'
                          : 'bg-[#241713] text-[#FFF8EF] hover:bg-[#FF2908]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 14: THE TRANSFORMATION GALLERY — STYLE INSPIRATION */}
      <section className="bg-[#FFF8EF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                Style Inspiration
              </p>
              <h2 className="font-editorial mt-2.5 text-4xl sm:text-5xl font-medium leading-[1.06] text-[#241713]">
                Explore the Art of Beauty.
              </h2>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#F3E7D6]/75 p-1">
              {GALLERY_FILTERS.map((cat) => {
                const active = galleryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-4 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#241713] text-[#FFF8EF]'
                        : 'text-[#39251F]/80 hover:text-[#241713]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Asymmetric Masonry Grid */}
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {visibleGallery.map((item) => (
              <figure
                key={item.id}
                className="group relative break-inside-avoid overflow-hidden bg-[#241713] cursor-pointer"
                onClick={() => setLightboxItem(item)}
              >
                <div
                  className={
                    item.aspect === 'tall'
                      ? 'aspect-[3/4]'
                      : item.aspect === 'portrait'
                      ? 'aspect-[4/5]'
                      : 'aspect-[4/3]'
                  }
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241713]/90 via-[#241713]/45 to-transparent p-5 text-[#FFF8EF]">
                  <p className="text-[11.5px] text-[#FFCC00]">{item.category}</p>
                  <p className="font-editorial mt-0.5 text-xl leading-snug">{item.title}</p>
                  <p className="mt-1 text-[12.5px] text-[#F3E7D6]/80">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'gallery' })}
              className="inline-flex items-center gap-2 border border-[#241713]/25 px-7 py-3.5 text-[13.5px] font-semibold text-[#241713] transition-colors hover:border-[#241713] hover:bg-[#241713] hover:text-[#FFF8EF]"
            >
              <span>View Complete Style Portfolio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Lightbox Modal */}
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#241713]/88 p-5 backdrop-blur-xs"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <div
              className="relative max-w-4xl w-full bg-[#241713] overflow-hidden border border-[#FFF8EF]/15"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#241713]/80 text-[#FFF8EF] hover:text-[#FFCC00]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="max-h-[75vh] overflow-hidden">
                <EditorialImage
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  className="mx-auto max-h-[75vh] w-full object-contain bg-[#1A100D]"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center text-[#FFF8EF]">
                <div>
                  <p className="text-[12px] text-[#FFA200]">{lightboxItem.category}</p>
                  <p className="font-editorial text-2xl">{lightboxItem.title}</p>
                  <p className="mt-1 text-[13.5px] text-[#F3E7D6]/80">{lightboxItem.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const cat = lightboxItem.category;
                    setLightboxItem(null);
                    onNavigate({
                      page: 'book',
                      presetService: cat === 'Bridal' ? 'Bridal Makeup' : cat === 'Spa' ? 'Spa & Wellness' : cat,
                      presetDetail: lightboxItem.title,
                    });
                  }}
                  className="bg-[#FF2908] px-6 py-3 text-[13px] font-semibold text-white hover:bg-[#E02205] whitespace-nowrap shrink-0"
                >
                  Book This Look
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 15 & 16: WHY CHOOSE US + INSIDE OUR SPACE */}
      <section className="border-t border-[#241713]/10 bg-[#241713] py-20 lg:py-28 text-[#FFF8EF]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-20">
          {/* Why Choose Us — Genuine Salon Principles */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FFA200]">
                The Salon Experience
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#FFF8EF]">
                Thoughtfully Designed Around Your Beauty Experience.
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#F3E7D6]/80">
                Luxury lives in quiet consistency—sanitised instruments, attentive listening before
                the first scissor cut or brushstroke, and spaces where you never feel rushed.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {SALON_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-[#FFF8EF]/15 pt-5 space-y-2.5"
                >
                  <span className="font-editorial italic text-2xl text-[#FFCC00] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-editorial text-2xl text-[#FFF8EF]">{pillar.title}</h3>
                  <p className="text-[14px] leading-[1.7] text-[#F3E7D6]/78">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inside Our Space — Architectural Interior Collage */}
          <div className="space-y-8 border-t border-[#FFF8EF]/12 pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FFA200]">
                  Inside Our Space · Bandra West
                </p>
                <h2 className="font-editorial mt-2 text-3xl sm:text-4xl lg:text-[44px] text-[#FFF8EF]">
                  Step Into Your Beauty Destination.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="text-[13.5px] font-semibold text-[#FFCC00] hover:underline underline-offset-4 self-start sm:self-auto"
              >
                Explore Our Salon Suites
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="md:col-span-7 overflow-hidden aspect-[16/10] bg-[#39251F]">
                <EditorialImage
                  src={IMAGES.salonInterior}
                  alt="Aaranya Bandra West reception lounge, lime-washed arches, and walnut styling stations"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="md:col-span-5 grid grid-cols-1 gap-5">
                <div className="overflow-hidden aspect-[16/9] bg-[#39251F]">
                  <EditorialImage
                    src={IMAGES.spaSanctuary}
                    alt="Private candlelit spa sanctuary suite with wooden jali lattice"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden aspect-[16/9] bg-[#39251F]">
                  <EditorialImage
                    src={IMAGES.hairSalon}
                    alt="Warm brushed-brass mirrors and styling chairs in our hair artistry lounge"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
