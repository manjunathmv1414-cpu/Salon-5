import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { PageRoute, ServiceCategoryId } from '../types';
import { formatINR, IMAGES, SALON_CONTACT, SERVICE_CATEGORIES } from '../data/salonData';
import { EditorialImage } from './EditorialImage';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const MEGA_MENU_GROUPS: {
  id: ServiceCategoryId;
  title: string;
  items: string[];
  image: string;
}[] = [
  {
    id: 'hair',
    title: 'Hair',
    items: ['Haircuts & Styling', 'Hair Colour', 'Hair Treatments', 'Hair Spa'],
    image: IMAGES.hairWaves,
  },
  {
    id: 'nails',
    title: 'Nails',
    items: ['Manicure', 'Pedicure', 'Nail Extensions', 'Nail Art'],
    image: IMAGES.nailMacro,
  },
  {
    id: 'facials',
    title: 'Facials',
    items: ['Skin Treatments', 'Rejuvenating Facials', 'Hydration Treatments', 'Specialised Facials'],
    image: IMAGES.facialGlow,
  },
  {
    id: 'beauty-essentials',
    title: 'Beauty Essentials',
    items: ['Makeup', 'Eyebrow & Eyelash Services', 'Grooming', 'Beauty Treatments'],
    image: IMAGES.beautyFlatlay,
  },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  bagCount,
  onOpenBag,
}) => {
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredCat, setHoveredCat] = useState<ServiceCategoryId>('hair');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const activePreview =
    SERVICE_CATEGORIES.find((c) => c.id === hoveredCat) || SERVICE_CATEGORIES[0];

  const handleRoute = (route: PageRoute) => {
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isActive = (page: PageRoute['page']) => currentRoute.page === page;

  return (
    <header
      ref={megaRef}
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || megaOpen
          ? 'bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#241713]/10'
          : 'bg-[#FFF8EF] border-b border-[#241713]/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-20 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleRoute({ page: 'home' })}
          className="font-editorial text-2xl font-medium tracking-[0.04em] text-[#241713] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2908] whitespace-nowrap shrink-0 lg:text-[26px]"
        >
          Aaranya
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#39251F]"
        >
          <button
            type="button"
            onClick={() => setMegaOpen((prev) => !prev)}
            onMouseEnter={() => setMegaOpen(true)}
            aria-expanded={megaOpen}
            className={`group inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2908] ${
              isActive('services') || isActive('service') || megaOpen
                ? 'text-[#FF2908]'
                : 'hover:text-[#FF2908]'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                megaOpen ? 'rotate-180 text-[#FF2908]' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => handleRoute({ page: 'bridal' })}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2908] ${
              isActive('bridal')
                ? 'text-[#FF2908] underline underline-offset-8 decoration-[#FF2908]'
                : 'hover:text-[#FF2908]'
            }`}
          >
            Bridal Studio
          </button>

          <button
            type="button"
            onClick={() => handleRoute({ page: 'spa' })}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2908] ${
              isActive('spa')
                ? 'text-[#FF2908] underline underline-offset-8 decoration-[#FF2908]'
                : 'hover:text-[#FF2908]'
            }`}
          >
            Spa &amp; Wellness
          </button>

          <button
            type="button"
            onClick={() => handleRoute({ page: 'gallery' })}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2908] ${
              isActive('gallery')
                ? 'text-[#FF2908] underline underline-offset-8 decoration-[#FF2908]'
                : 'hover:text-[#FF2908]'
            }`}
          >
            Gallery
          </button>

          <button
            type="button"
            onClick={() => handleRoute({ page: 'about' })}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2908] ${
              isActive('about')
                ? 'text-[#FF2908] underline underline-offset-8 decoration-[#FF2908]'
                : 'hover:text-[#FF2908]'
            }`}
          >
            About
          </button>
        </nav>

        {/* Zone 3: Primary Action + Functional Bag + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open beauty bag (${bagCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center text-[#241713] transition-colors hover:text-[#FF2908] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2908]"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.7} />
            {bagCount > 0 && (
              <span className="tabular-nums absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF2908] px-1 text-[10px] font-semibold text-white">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleRoute({ page: 'book' })}
            className="hidden sm:inline-flex items-center justify-center bg-[#FF2908] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#E02205] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241713] whitespace-nowrap shrink-0"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center text-[#241713] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega-Menu */}
      {megaOpen && (
        <div
          onMouseLeave={() => setMegaOpen(false)}
          className="hidden lg:block border-t border-[#241713]/10 bg-[#FFF8EF] shadow-[0_24px_48px_-16px_rgba(36,23,19,0.14)]"
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-12 gap-10 px-12 py-10">
            <div className="col-span-8 grid grid-cols-4 gap-8">
              {MEGA_MENU_GROUPS.map((group) => (
                <div
                  key={group.id}
                  onMouseEnter={() => setHoveredCat(group.id)}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => handleRoute({ page: 'service', category: group.id })}
                    className="font-editorial text-lg font-medium text-[#241713] transition-colors hover:text-[#FF2908] text-left"
                  >
                    {group.title}
                  </button>
                  <ul className="space-y-2.5 border-t border-[#241713]/10 pt-3">
                    {group.items.map((item) => (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() =>
                            handleRoute({ page: 'service', category: group.id, subService: item })
                          }
                          className="text-left text-[13.5px] text-[#39251F]/80 transition-colors hover:text-[#FF2908]"
                        >
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="col-span-4 mt-2 flex items-center justify-between border-t border-[#241713]/10 pt-5 text-[13px]">
                <div className="flex items-center gap-6 text-[#39251F]">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredCat('spa')}
                    onClick={() => handleRoute({ page: 'spa' })}
                    className="font-medium hover:text-[#FF2908] transition-colors"
                  >
                    Spa &amp; Wellness Sanctuary
                  </button>
                  <span aria-hidden="true" className="text-[#A99A8C]">·</span>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredCat('bridal')}
                    onClick={() => handleRoute({ page: 'bridal' })}
                    className="font-medium hover:text-[#FF2908] transition-colors"
                  >
                    Indian Bridal Studio
                  </button>
                  <span aria-hidden="true" className="text-[#A99A8C]">·</span>
                  <button
                    type="button"
                    onClick={() => handleRoute({ page: 'offers' })}
                    className="font-medium hover:text-[#FF2908] transition-colors"
                  >
                    Seasonal Offers
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleRoute({ page: 'services' })}
                  className="font-semibold text-[#FF2908] hover:underline underline-offset-4"
                >
                  View Full Service Menu
                </button>
              </div>
            </div>

            {/* Editorial Preview Column */}
            <div className="col-span-4 flex flex-col justify-between bg-[#F3E7D6]/60 p-5">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <EditorialImage
                  src={activePreview.image}
                  alt={activePreview.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4">
                <p className="text-[12px] text-[#39251F]/70 tabular-nums">
                  {activePreview.index} · Starting from {formatINR(activePreview.startingPrice)}
                </p>
                <p className="font-editorial mt-1 text-xl text-[#241713]">
                  {activePreview.title}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#39251F]/80">
                  {activePreview.tagline}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    activePreview.id === 'bridal'
                      ? handleRoute({ page: 'bridal' })
                      : activePreview.id === 'spa'
                      ? handleRoute({ page: 'spa' })
                      : handleRoute({ page: 'service', category: activePreview.id })
                  }
                  className="mt-3 text-[13px] font-semibold text-[#FF2908] hover:underline underline-offset-4"
                >
                  {activePreview.ctaLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#241713]/10 bg-[#FFF8EF] px-6 py-6 max-h-[82vh] overflow-y-auto">
          <div className="flex flex-col space-y-4">
            <button
              type="button"
              onClick={() => handleRoute({ page: 'home' })}
              className="py-1 text-left font-editorial text-2xl text-[#241713]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleRoute({ page: 'services' })}
              className="py-1 text-left font-editorial text-2xl text-[#241713]"
            >
              All Services
            </button>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#241713]/10 py-4 text-[14px] text-[#39251F]">
              <button
                type="button"
                onClick={() => handleRoute({ page: 'service', category: 'hair' })}
                className="text-left py-1 hover:text-[#FF2908]"
              >
                Hair Artistry
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'service', category: 'nails' })}
                className="text-left py-1 hover:text-[#FF2908]"
              >
                Nail Artistry
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'service', category: 'facials' })}
                className="text-left py-1 hover:text-[#FF2908]"
              >
                Skincare &amp; Facials
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'service', category: 'beauty-essentials' })}
                className="text-left py-1 hover:text-[#FF2908]"
              >
                Beauty Essentials
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'spa' })}
                className="text-left py-1 hover:text-[#FF2908]"
              >
                Spa &amp; Wellness
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'bridal' })}
                className="text-left py-1 font-semibold text-[#FF2908]"
              >
                Bridal Studio
              </button>
            </div>
            <div className="grid grid-cols-2 gap-y-3 text-[15px] font-medium text-[#241713]">
              <button
                type="button"
                onClick={() => handleRoute({ page: 'gallery' })}
                className="text-left py-1"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'offers' })}
                className="text-left py-1"
              >
                Offers
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'journal' })}
                className="text-left py-1"
              >
                Beauty Journal
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'about' })}
                className="text-left py-1"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'contact' })}
                className="text-left py-1"
              >
                Contact Us
              </button>
              <button
                type="button"
                onClick={() => handleRoute({ page: 'faq' })}
                className="text-left py-1"
              >
                FAQ
              </button>
            </div>

            <div className="pt-3 space-y-3">
              <button
                type="button"
                onClick={() => handleRoute({ page: 'book' })}
                className="w-full bg-[#FF2908] py-3.5 text-center text-[14px] font-semibold text-white"
              >
                Book Your Experience
              </button>
              <div className="flex items-center justify-between text-[13px] text-[#39251F]/80 pt-1">
                <a href={SALON_CONTACT.phoneHref} className="hover:text-[#FF2908]">
                  {SALON_CONTACT.phoneDisplay}
                </a>
                <span>{SALON_CONTACT.addressLine1}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
