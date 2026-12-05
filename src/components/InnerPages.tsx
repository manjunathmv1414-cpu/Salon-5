import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { BeautyProduct, GalleryItem, PageRoute, ServiceCategoryId } from '../types';
import {
  BEAUTY_PRODUCTS,
  BRIDAL_PACKAGES,
  formatINR,
  GALLERY_ITEMS,
  GENERAL_FAQS,
  IMAGES,
  JOURNAL_ARTICLES,
  SALON_CONTACT,
  SALON_PILLARS,
  SERVICE_CATEGORIES,
  SPA_JOURNEY_STEPS,
  SPECIAL_OFFERS,
} from '../data/salonData';
import { EditorialImage } from './EditorialImage';
import { AppointmentForm } from './AppointmentForm';

interface InnerPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onAddToBag: (product: BeautyProduct) => void;
}

const AccordionFAQ: React.FC<{ items: { question: string; answer: string }[]; dark?: boolean }> = ({
  items,
  dark = false,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className={`divide-y ${dark ? 'divide-[#FFF8EF]/14 border-y border-[#FFF8EF]/14' : 'divide-[#241713]/12 border-y border-[#241713]/12'}`}>
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className={`font-editorial text-xl ${dark ? 'text-[#FFF8EF]' : 'text-[#241713]'}`}>
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#FF2908]' : dark ? 'text-[#FFA200]' : 'text-[#39251F]/60'
                }`}
              />
            </button>
            {isOpen && (
              <p className={`mt-3 max-w-3xl text-[14.5px] leading-[1.75] ${dark ? 'text-[#F3E7D6]/80' : 'text-[#39251F]/85'}`}>
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const InnerPages: React.FC<InnerPageProps> = ({ route, onNavigate, onAddToBag }) => {
  const [galleryCat, setGalleryCat] = useState<string>('All Looks');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  // 1. DEDICATED BRIDAL STUDIO PAGE
  if (route.page === 'bridal') {
    const bridalCat = SERVICE_CATEGORIES.find((c) => c.id === 'bridal')!;
    return (
      <div className="bg-[#241713] text-[#FFF8EF]">
        {/* Hero */}
        <section className="relative min-h-[540px] lg:min-h-[640px] overflow-hidden">
          <EditorialImage
            src={IMAGES.bridalRoyal}
            alt={bridalCat.imageAlt}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241713] via-[#241713]/55 to-[#241713]/25" />
          <div className="relative z-10 mx-auto flex min-h-[540px] lg:min-h-[640px] max-w-[1380px] flex-col justify-end px-5 py-16 sm:px-8 lg:px-12">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FFCC00]">
              The Indian Bridal Studio
            </p>
            <h1 className="font-editorial mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.02]">
              Every Bride Deserves Her Own Spotlight.
            </h1>
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.75] text-[#F3E7D6]/90">
              {bridalCat.editorialIntro}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'book',
                    presetService: 'Bridal Makeup',
                    presetDetail: 'Bridal Consultation & Trial',
                  })
                }
                className="bg-[#FF2908] px-7 py-4 text-[14px] font-semibold text-white hover:bg-[#E02205]"
              >
                Let&apos;s Create Your Bridal Look
              </button>
            </div>
          </div>
        </section>

        {/* All 5 Bridal Packages */}
        <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl pb-12">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FFA200]">
              Bespoke Bridal Packages · INR
            </p>
            <h2 className="font-editorial mt-2 text-3xl sm:text-4xl lg:text-5xl">
              Curated Across Every Ceremony.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BRIDAL_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between border p-7 sm:p-8 ${
                  pkg.featured || route.packageId === pkg.id
                    ? 'border-[#FFA200] bg-[#39251F]'
                    : 'border-[#FFF8EF]/14 bg-[#2C1C17]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[12px] text-[#FFCC00]">{pkg.occasion}</span>
                    <span className="text-[12px] text-[#A99A8C]">{pkg.duration}</span>
                  </div>
                  <h3 className="font-editorial text-3xl text-[#FFF8EF]">{pkg.title}</h3>
                  <p className="font-editorial tabular-nums text-3xl font-semibold text-[#FFA200]">
                    {formatINR(pkg.price)}
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#F3E7D6]/80">{pkg.description}</p>
                  <ul className="space-y-2 border-t border-[#FFF8EF]/12 pt-4 text-[13.5px] text-[#F3E7D6]/90">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5405]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'book',
                      presetService: 'Bridal Makeup',
                      presetDetail: `${pkg.title} (${formatINR(pkg.price)})`,
                    })
                  }
                  className="mt-8 w-full bg-[#FF2908] py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#E02205]"
                >
                  Enquire for Your Dates
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Bridal Editorial Detail & FAQ */}
        <section className="border-t border-[#FFF8EF]/12 bg-[#39251F]/60 py-20">
          <div className="mx-auto max-w-[1380px] grid grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12 items-start">
            <div className="lg:col-span-5 aspect-[3/4] overflow-hidden">
              <EditorialImage
                src={IMAGES.bridalDetail}
                alt="Close-up Indian bridal eye makeup and silk veil"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-[12.5px] text-[#FFA200]">Bridal Studio Questions</p>
                <h2 className="font-editorial mt-2 text-3xl sm:text-4xl">
                  Planning Your Bridal Appointments
                </h2>
              </div>
              <AccordionFAQ items={bridalCat.faqs} dark />
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 2. DEDICATED SPA & WELLNESS SANCTUARY PAGE
  if (route.page === 'spa') {
    const spaCat = SERVICE_CATEGORIES.find((c) => c.id === 'spa')!;
    return (
      <div className="bg-[#F3E7D6] text-[#241713]">
        <section className="relative min-h-[520px] lg:min-h-[600px] overflow-hidden">
          <EditorialImage
            src={IMAGES.spaSanctuary}
            alt={spaCat.imageAlt}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241713]/85 via-[#241713]/35 to-transparent" />
          <div className="relative z-10 mx-auto flex min-h-[520px] lg:min-h-[600px] max-w-[1380px] flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 text-[#FFF8EF]">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FFCC00]">
              Spa &amp; Wellness Sanctuary
            </p>
            <h1 className="font-editorial mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.03]">
              Slow Down. Breathe. Reconnect.
            </h1>
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.75] text-[#F3E7D6]/90">
              {spaCat.editorialIntro}
            </p>
          </div>
        </section>

        {/* Menu & Botanicals */}
        <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#241713]">
                <EditorialImage
                  src={IMAGES.spaBotanicals}
                  alt="Warm linen herbal potli bundles and jasmine petals"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-4 pt-2">
                <h2 className="font-editorial text-3xl text-[#241713]">The 4-Stage Rhythm</h2>
                {SPA_JOURNEY_STEPS.map((s) => (
                  <div key={s.step} className="border-t border-[#241713]/12 pt-3">
                    <p className="font-editorial text-xl">
                      <span className="italic text-[#FF5405] mr-2 tabular-nums">{s.step}</span>
                      {s.title}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#39251F]/80">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[12.5px] font-medium text-[#FF2908]">Sanctuary Menu · INR</p>
                <h2 className="font-editorial mt-1.5 text-3xl sm:text-4xl">
                  Spa &amp; Massage Rituals
                </h2>
              </div>
              <div className="divide-y divide-[#241713]/12 border-y border-[#241713]/12">
                {spaCat.treatments.map((t) => (
                  <div key={t.id} className="py-6 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <p className="text-[12px] text-[#39251F]/65">
                          {t.group} · {t.duration}
                        </p>
                        <h3 className="font-editorial text-2xl text-[#241713]">{t.name}</h3>
                      </div>
                      <span className="font-editorial tabular-nums text-2xl font-semibold text-[#241713]">
                        {t.priceLabel || formatINR(t.price)}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-[#39251F]/85">
                      {t.description}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-[12.5px] text-[#39251F]/70">
                        {t.highlights.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'book',
                            presetService: 'Spa & Wellness',
                            presetDetail: t.name,
                          })
                        }
                        className="text-[13px] font-semibold text-[#FF2908] hover:underline underline-offset-4"
                      >
                        Reserve This Ritual
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <h3 className="font-editorial text-2xl mb-4">Spa Etiquette &amp; Questions</h3>
                <AccordionFAQ items={spaCat.faqs} />
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 3. INDIVIDUAL SERVICE CATEGORY PAGE (Hair / Nails / Facials / Beauty Essentials)
  if (route.page === 'service') {
    const cat =
      SERVICE_CATEGORIES.find((c) => c.id === route.category) || SERVICE_CATEGORIES[0];
    const isHairDark = cat.id === 'hair';
    const related = SERVICE_CATEGORIES.filter((c) => c.id !== cat.id).slice(0, 3);

    return (
      <div className={isHairDark ? 'bg-[#241713] text-[#FFF8EF]' : 'bg-[#FFF8EF] text-[#241713]'}>
        {/* Service-Specific Editorial Hero */}
        <section className="mx-auto max-w-[1380px] px-5 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-16">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'services' })}
            className={`inline-flex items-center gap-2 text-[13px] font-medium mb-8 ${
              isHairDark ? 'text-[#FFA200]' : 'text-[#39251F]/75 hover:text-[#FF2908]'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </button>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p
                  className={`text-[12.5px] font-medium tracking-[0.14em] tabular-nums ${
                    isHairDark ? 'text-[#FFA200]' : 'text-[#FF2908]'
                  }`}
                >
                  Studio {cat.index} · Starting from {formatINR(cat.startingPrice)}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[58px] font-medium leading-[1.04]">
                  {cat.title}
                </h1>
                {route.subService && (
                  <p className="text-[14px] font-medium text-[#FF5405]">
                    Highlighted Focus: {route.subService}
                  </p>
                )}
                <p
                  className={`text-[15.5px] leading-[1.8] ${
                    isHairDark ? 'text-[#F3E7D6]/85' : 'text-[#39251F]/85'
                  }`}
                >
                  {cat.editorialIntro}
                </p>
              </div>

              <div className="space-y-3 border-t border-current/12 pt-6">
                <p className="text-[12.5px] font-semibold">Studio Commitments</p>
                <ul className="space-y-2 text-[14px] opacity-85">
                  {cat.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5405]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'book',
                      presetService: cat.shortTitle,
                      presetDetail: route.subService || cat.title,
                    })
                  }
                  className="inline-flex items-center gap-2 bg-[#FF2908] px-7 py-4 text-[14px] font-semibold text-white hover:bg-[#E02205]"
                >
                  <span>Book {cat.shortTitle} Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-12 sm:col-span-8 overflow-hidden aspect-[3/4]">
                <EditorialImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="hidden sm:block sm:col-span-4 overflow-hidden">
                <EditorialImage
                  src={cat.secondaryImage}
                  alt={`${cat.title} studio detail`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Full Service Tariff Menu */}
        <section
          className={`py-16 lg:py-24 border-t ${
            isHairDark ? 'border-[#FFF8EF]/12 bg-[#2D1C17]' : 'border-[#241713]/10 bg-[#F3E7D6]/45'
          }`}
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl pb-10">
              <p className={`text-[12.5px] font-medium ${isHairDark ? 'text-[#FFA200]' : 'text-[#FF2908]'}`}>
                Available Treatments · INR Menu
              </p>
              <h2 className="font-editorial mt-2 text-3xl sm:text-4xl">
                {cat.title} Rituals &amp; Tariffs
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {cat.treatments.map((t) => (
                <div
                  key={t.id}
                  className={`flex flex-col justify-between border p-7 ${
                    isHairDark
                      ? 'border-[#FFF8EF]/14 bg-[#241713]'
                      : 'border-[#241713]/10 bg-[#FFF8EF]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[12px] opacity-70">
                        {t.group} · {t.duration}
                      </span>
                      <span
                        className={`font-editorial tabular-nums text-2xl font-semibold ${
                          isHairDark ? 'text-[#FFCC00]' : 'text-[#FF2908]'
                        }`}
                      >
                        {t.priceLabel || formatINR(t.price)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl">{t.name}</h3>
                    <p className="text-[14px] leading-relaxed opacity-80">{t.description}</p>
                    <p className="pt-1 text-[12.5px] opacity-65">{t.highlights.join(' · ')}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'book',
                        presetService: cat.shortTitle,
                        presetDetail: t.name,
                      })
                    }
                    className="mt-6 self-start text-[13.5px] font-semibold text-[#FF5405] hover:underline underline-offset-4"
                  >
                    Book This Treatment
                  </button>
                </div>
              ))}
            </div>

            {/* If Beauty Essentials, also show shoppable apothecary products */}
            {cat.id === 'beauty-essentials' && (
              <div className="mt-20 space-y-8">
                <div>
                  <p className="text-[12.5px] font-medium text-[#FF2908]">Salon Apothecary</p>
                  <h2 className="font-editorial mt-1.5 text-3xl sm:text-4xl">
                    Shop Artisanal Beauty Essentials
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {BEAUTY_PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col justify-between border border-[#241713]/10 bg-[#FFF8EF]"
                    >
                      <div>
                        <div className="aspect-[4/3] overflow-hidden">
                          <EditorialImage
                            src={product.image}
                            alt={product.imageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="p-5 space-y-2">
                          <p className="text-[12px] text-[#39251F]/65">
                            {product.category} · {product.volume}
                          </p>
                          <h3 className="font-editorial text-xl">{product.name}</h3>
                          <p className="text-[13.5px] text-[#39251F]/80">{product.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-[#241713]/10 px-5 py-4">
                        <span className="tabular-nums font-semibold">
                          {formatINR(product.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToBag(product)}
                          className="inline-flex items-center gap-1.5 bg-[#241713] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#FF2908]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Add to Bag</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service FAQs & Related Services */}
            <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-editorial text-3xl">Frequently Asked Questions</h2>
                <AccordionFAQ items={cat.faqs} dark={isHairDark} />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <h2 className="font-editorial text-3xl">Explore Related Studios</h2>
                <div className="space-y-4">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() =>
                        rel.id === 'bridal'
                          ? onNavigate({ page: 'bridal' })
                          : rel.id === 'spa'
                          ? onNavigate({ page: 'spa' })
                          : onNavigate({ page: 'service', category: rel.id as ServiceCategoryId })
                      }
                      className={`flex w-full items-center gap-4 border p-4 text-left transition-colors ${
                        isHairDark
                          ? 'border-[#FFF8EF]/14 hover:border-[#FFA200]'
                          : 'border-[#241713]/12 bg-[#FFF8EF] hover:border-[#241713]'
                      }`}
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden">
                        <EditorialImage
                          src={rel.image}
                          alt={rel.imageAlt}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-editorial text-xl">{rel.title}</p>
                        <p className="text-[12.5px] opacity-70 tabular-nums">
                          Starting {formatINR(rel.startingPrice)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 4. ALL SERVICES DIRECTORY
  if (route.page === 'services') {
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              Complete Service Directory
            </p>
            <h1 className="font-editorial mt-2 text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] text-[#241713]">
              Six Studios of Beauty, Glamour &amp; Stillness.
            </h1>
          </div>

          <div className="space-y-12">
            {SERVICE_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="grid grid-cols-1 gap-8 border-t border-[#241713]/12 pt-10 lg:grid-cols-12 items-center"
              >
                <div className={`lg:col-span-5 aspect-[4/3] overflow-hidden ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <EditorialImage
                    src={cat.image}
                    alt={cat.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}>
                  <p className="text-[12.5px] text-[#39251F]/70 tabular-nums">
                    Studio {cat.index} · Starting from {formatINR(cat.startingPrice)}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#241713]">
                    {cat.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#39251F]/85">{cat.editorialIntro}</p>
                  <p className="text-[13.5px] text-[#39251F]/75">
                    {cat.offeringsList.join(' · ')}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        cat.id === 'bridal'
                          ? onNavigate({ page: 'bridal' })
                          : cat.id === 'spa'
                          ? onNavigate({ page: 'spa' })
                          : onNavigate({ page: 'service', category: cat.id })
                      }
                      className="bg-[#241713] px-6 py-3 text-[13.5px] font-semibold text-[#FFF8EF] hover:bg-[#FF2908] transition-colors"
                    >
                      {cat.ctaLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'book', presetService: cat.shortTitle })}
                      className="border border-[#241713]/25 px-6 py-3 text-[13.5px] font-semibold text-[#241713] hover:border-[#241713]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. ABOUT US & OUR SALON
  if (route.page === 'about') {
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                About Aaranya · Our Salon
              </p>
              <h1 className="font-editorial mt-3 text-4xl sm:text-5xl lg:text-[58px] leading-[1.05] text-[#241713]">
                More Than a Salon. A Celebration of You.
              </h1>
            </div>
            <p className="lg:col-span-5 text-[15.5px] leading-[1.8] text-[#39251F]/85">
              Conceived in Bandra West as an unhurried sanctuary for modern Indian beauty, Aaranya
              unites precision hair artistry, editorial bridal craft, calm dermal skincare, and
              candlelit Ayurvedic bodywork under one roof.
            </p>
          </div>

          <div className="aspect-[16/9] overflow-hidden bg-[#241713]">
            <EditorialImage
              src={IMAGES.salonInterior}
              alt="Aaranya luxury salon interior with arched brass mirrors and walnut counters"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 border-t border-[#241713]/12 pt-12">
            {SALON_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-3">
                <span className="font-editorial italic text-3xl text-[#FF5405] tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="font-editorial text-2xl text-[#241713]">{pillar.title}</h2>
                <p className="text-[14.5px] leading-relaxed text-[#39251F]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#241713] p-8 sm:p-14 text-[#FFF8EF] flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2">
              <p className="text-[12.5px] text-[#FFA200]">Experience Our Space in Person</p>
              <h2 className="font-editorial text-3xl sm:text-4xl">
                Reserve a Consultation or Studio Visit
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'book' })}
              className="bg-[#FF2908] px-8 py-4 text-[14px] font-semibold text-white hover:bg-[#E02205] self-start lg:self-auto"
            >
              Book Your Experience
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 6. FULL GALLERY PAGE
  if (route.page === 'gallery') {
    const filters = ['All Looks', 'Bridal', 'Hair', 'Spa', 'Nails', 'Makeup'];
    const shown =
      galleryCat === 'All Looks'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((i) => i.category === galleryCat);

    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                Style Portfolio
              </p>
              <h1 className="font-editorial mt-2 text-4xl sm:text-5xl text-[#241713]">
                Explore the Art of Beauty.
              </h1>
            </div>
            <div className="flex flex-wrap gap-1.5 bg-[#F3E7D6]/80 p-1">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setGalleryCat(f)}
                  className={`px-4 py-2 text-[13px] font-semibold ${
                    galleryCat === f ? 'bg-[#241713] text-[#FFF8EF]' : 'text-[#39251F]/80'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {shown.map((item) => (
              <figure
                key={item.id}
                onClick={() => setActiveLightbox(item)}
                className="group relative break-inside-avoid overflow-hidden bg-[#241713] cursor-pointer"
              >
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <figcaption className="p-5 text-[#FFF8EF]">
                  <p className="text-[11.5px] text-[#FFCC00]">{item.category}</p>
                  <p className="font-editorial text-xl mt-0.5">{item.title}</p>
                  <p className="text-[13px] text-[#F3E7D6]/80 mt-1">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {activeLightbox && (
            <div
              onClick={() => setActiveLightbox(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#241713]/88 p-6"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="max-w-3xl w-full bg-[#241713] text-[#FFF8EF] overflow-hidden border border-[#FFF8EF]/15"
              >
                <EditorialImage
                  src={activeLightbox.image}
                  alt={activeLightbox.imageAlt}
                  className="max-h-[70vh] w-full object-contain bg-[#180F0C]"
                />
                <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[12px] text-[#FFA200]">{activeLightbox.category}</p>
                    <p className="font-editorial text-2xl">{activeLightbox.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLightbox(null);
                      onNavigate({ page: 'book', presetDetail: activeLightbox.title });
                    }}
                    className="bg-[#FF2908] px-6 py-3 text-[13px] font-semibold text-white"
                  >
                    Book This Look
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 7. OFFERS PAGE
  if (route.page === 'offers') {
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              Current Seasonal Offers · INR
            </p>
            <h1 className="font-editorial mt-2 text-4xl sm:text-5xl text-[#241713]">
              Something Special for Your Next Visit.
            </h1>
          </div>

          <div className="space-y-8">
            {SPECIAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#241713]/12 bg-white overflow-hidden"
              >
                <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto overflow-hidden">
                  <EditorialImage
                    src={offer.image}
                    alt={offer.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <p className="text-[12.5px] font-medium text-[#FF2908]">
                      {offer.serviceCategory} · {offer.validity}
                    </p>
                    <h2 className="font-editorial text-3xl text-[#241713]">{offer.title}</h2>
                    <p className="text-[15px] leading-relaxed text-[#39251F]/85">
                      {offer.description}
                    </p>
                    <p className="text-[12.5px] text-[#A99A8C]">Terms: {offer.terms}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#241713]/10 pt-5">
                    <div>
                      <span className="font-editorial tabular-nums text-3xl font-semibold text-[#241713]">
                        {formatINR(offer.price)}
                      </span>
                      {offer.originalPrice && (
                        <span className="ml-2.5 text-[14px] text-[#A99A8C] line-through tabular-nums">
                          {formatINR(offer.originalPrice)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: 'book',
                          presetService: offer.serviceCategory,
                          presetDetail: offer.title,
                        })
                      }
                      className="bg-[#FF2908] px-7 py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#E02205]"
                    >
                      Book This Package
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 8. BEAUTY JOURNAL INDEX & ARTICLE READER
  if (route.page === 'journal') {
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              Editorial Publication
            </p>
            <h1 className="font-editorial mt-2 text-4xl sm:text-5xl text-[#241713]">
              The Beauty Journal.
            </h1>
          </div>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {JOURNAL_ARTICLES.map((art) => (
              <article
                key={art.slug}
                onClick={() => onNavigate({ page: 'article', slug: art.slug })}
                className="group cursor-pointer space-y-4 border-b border-[#241713]/12 pb-8"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F3E7D6]">
                  <EditorialImage
                    src={art.image}
                    alt={art.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-[12.5px] text-[#39251F]/65">
                  {art.category} · {art.date} · {art.readTime}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#241713] group-hover:text-[#FF2908] transition-colors">
                  {art.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-[#39251F]/80">{art.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (route.page === 'article') {
    const article =
      JOURNAL_ARTICLES.find((a) => a.slug === route.slug) || JOURNAL_ARTICLES[0];
    return (
      <article className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'journal' })}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#39251F]/75 hover:text-[#FF2908]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to The Beauty Journal</span>
          </button>

          <header className="space-y-4">
            <p className="text-[12.5px] text-[#FF2908]">
              {article.category} · {article.date} · {article.readTime}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl leading-[1.1] text-[#241713]">
              {article.title}
            </h1>
            <p className="text-[17px] leading-relaxed text-[#39251F]/80">{article.excerpt}</p>
          </header>

          <div className="aspect-[16/10] overflow-hidden bg-[#F3E7D6]">
            <EditorialImage
              src={article.image}
              alt={article.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-[16px] leading-[1.85] text-[#39251F]/90">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="border-t border-[#241713]/12 pt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="font-editorial text-2xl text-[#241713]">
              Ready to plan your own ritual?
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'book' })}
              className="bg-[#FF2908] px-6 py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#E02205]"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </article>
    );
  }

  // 9. DEDICATED BOOKING PAGE
  if (route.page === 'book') {
    return (
      <div className="bg-[#F3E7D6]/55 py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              Appointment Reservation
            </p>
            <h1 className="font-editorial mt-2 text-4xl sm:text-5xl text-[#241713]">
              Your Next Beauty Experience Starts Here.
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#39251F]/80">
              Select your preferred studio and schedule. Our concierge team confirms every slot
              promptly via WhatsApp or telephone.
            </p>
          </div>
          <AppointmentForm
            presetService={route.presetService}
            presetDetail={route.presetDetail}
          />
        </div>
      </div>
    );
  }

  // 10. CONTACT US PAGE
  if (route.page === 'contact') {
    const waHref = `https://wa.me/${SALON_CONTACT.whatsappNumber}`;
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                Contact &amp; Location
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl text-[#241713]">
                Visit Our Bandra West Sanctuary.
              </h1>
              <div className="space-y-4 border-t border-[#241713]/12 pt-6 text-[15px] text-[#39251F]">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 text-[#FF2908] shrink-0" />
                  <span>
                    {SALON_CONTACT.addressLine1}, {SALON_CONTACT.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-3 tabular-nums">
                  <Phone className="h-4 w-4 text-[#FF2908] shrink-0" />
                  <a href={SALON_CONTACT.phoneHref} className="font-semibold hover:text-[#FF2908]">
                    {SALON_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3 tabular-nums">
                  <MessageCircle className="h-4 w-4 text-[#FF5405] shrink-0" />
                  <a href={waHref} target="_blank" rel="noreferrer" className="font-semibold hover:text-[#FF2908]">
                    WhatsApp: {SALON_CONTACT.whatsappDisplay}
                  </a>
                </p>
                <div className="pt-2 space-y-1 text-[14px] text-[#39251F]/80 tabular-nums">
                  {SALON_CONTACT.hours.map((h) => (
                    <p key={h.days}>
                      {h.days}: {h.time}
                    </p>
                  ))}
                </div>
                <a
                  href={SALON_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 pt-2 text-[13.5px] font-semibold text-[#FF2908] hover:underline underline-offset-4"
                >
                  <span>Get Directions on Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden aspect-[16/10] bg-[#241713]">
              <EditorialImage
                src={IMAGES.salonInterior}
                alt="Aaranya Salon reception and styling lounge in Bandra West, Mumbai"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <AppointmentForm compact />
        </div>
      </div>
    );
  }

  // 11. FAQ PAGE
  if (route.page === 'faq') {
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
          <div>
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              Guest Guide
            </p>
            <h1 className="font-editorial mt-2 text-4xl sm:text-5xl text-[#241713]">
              Frequently Asked Questions.
            </h1>
          </div>
          <AccordionFAQ items={GENERAL_FAQS} />
        </div>
      </div>
    );
  }

  // 12. PRIVACY POLICY & TERMS
  if (route.page === 'privacy' || route.page === 'terms') {
    const isPrivacy = route.page === 'privacy';
    return (
      <div className="bg-[#FFF8EF] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6">
          <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
            Studio Policies
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#241713]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <div className="space-y-5 text-[15px] leading-[1.8] text-[#39251F]/85">
            {isPrivacy ? (
              <>
                <p>
                  Aaranya respects your privacy. Personal details shared through our appointment
                  enquiry form—such as your name, mobile number, email address, and service
                  preferences—are used solely to schedule and personalise your salon, bridal, or spa
                  visit.
                </p>
                <p>
                  We do not sell or distribute guest contact information to external third parties.
                  You may request updates or removal of your booking records at any time by writing
                  to {SALON_CONTACT.email}.
                </p>
              </>
            ) : (
              <>
                <p>
                  All salon, spa, and bridal tariffs are listed in Indian Rupees (₹). Applicable
                  taxes are reflected clearly on your final studio invoice. Indicative starting
                  prices for hair colour or smoothening may vary based on hair length and density,
                  always confirmed transparently during your pre-service consultation.
                </p>
                <p>
                  We kindly request at least 12 hours notice for standard appointment changes.
                  Bridal bookings are confirmed upon mutually agreed schedule terms and advance
                  retainer.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 13. CUSTOM 404 PAGE
  return (
    <div className="bg-[#FFF8EF] py-28 text-center">
      <div className="mx-auto max-w-lg px-5 space-y-5">
        <p className="font-editorial italic text-6xl text-[#FFA200] tabular-nums">404</p>
        <h1 className="font-editorial text-4xl text-[#241713]">
          This Ritual Page Could Not Be Found.
        </h1>
        <p className="text-[15px] text-[#39251F]/80">
          Return to our main studio to explore hair artistry, bridal packages, and spa experiences.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="mt-2 bg-[#241713] px-7 py-3.5 text-[14px] font-semibold text-[#FFF8EF] hover:bg-[#FF2908]"
        >
          Return Home
        </button>
      </div>
    </div>
  );
};
