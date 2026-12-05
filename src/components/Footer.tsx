import React from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageRoute } from '../types';
import { SALON_CONTACT } from '../data/salonData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const whatsappUrl = `https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Aaranya Concierge, I would like to enquire about an appointment.'
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#241713] text-[#FFF8EF]">
      {/* Subtle architectural flowing hair/botanical contour lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] opacity-[0.07]"
        viewBox="0 0 500 500"
        fill="none"
      >
        <path
          d="M40 420C140 310 180 180 460 70"
          stroke="#FFA200"
          strokeWidth="1.5"
        />
        <path
          d="M70 460C180 340 230 220 490 120"
          stroke="#FFCC00"
          strokeWidth="1"
        />
        <circle cx="340" cy="180" r="140" stroke="#FFA200" strokeWidth="0.8" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 pt-20 pb-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="font-editorial text-3xl font-medium tracking-[0.04em] text-[#FFF8EF]"
            >
              Aaranya
            </button>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#F3E7D6]/75">
              Your Beauty. Your Ritual. Your Signature. A contemporary Indian salon, bridal beauty
              studio, and Ayurvedic wellness sanctuary designed around unhurried self-care.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Aaranya on Instagram"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#FFA200] hover:text-[#FFCC00] transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>{SALON_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[13px] font-semibold tracking-wide text-[#FFA200]">Services</h3>
            <ul className="space-y-3 text-[14px] text-[#F3E7D6]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'service', category: 'hair' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Hair Artistry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'service', category: 'nails' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Nail Artistry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'service', category: 'facials' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Skincare &amp; Facials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'service', category: 'beauty-essentials' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Beauty Essentials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'spa' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Spa &amp; Wellness
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'bridal' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Bridal Makeup
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[13px] font-semibold tracking-wide text-[#FFA200]">Explore</h3>
            <ul className="space-y-3 text-[14px] text-[#F3E7D6]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  About Us &amp; Our Salon
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'gallery' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Style Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'journal' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  The Beauty Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'offers' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Special Offers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'faq' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-[#FFF8EF] transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[13px] font-semibold tracking-wide text-[#FFA200]">
              Visit &amp; Concierge
            </h3>
            <div className="space-y-3 text-[14px] text-[#F3E7D6]/85">
              <p className="leading-relaxed">
                {SALON_CONTACT.addressLine1}
                <br />
                {SALON_CONTACT.addressLine2}
              </p>
              <div className="space-y-1 text-[13.5px] text-[#A99A8C]">
                {SALON_CONTACT.hours.map((h) => (
                  <p key={h.days}>
                    {h.days}: <span className="text-[#F3E7D6] tabular-nums">{h.time}</span>
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2">
                <a
                  href={SALON_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FFF8EF] hover:text-[#FFA200] transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FF5405]" />
                  <span>{SALON_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FFF8EF] hover:text-[#FFA200] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#FFA200]" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
              <p className="text-[13.5px] text-[#A99A8C]">{SALON_CONTACT.email}</p>
              <a
                href={SALON_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-[#FFCC00] hover:underline underline-offset-4"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#FFF8EF]/12 pt-8 text-[12.5px] text-[#A99A8C] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Aaranya Salon, Spa &amp; Bridal Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'privacy' })}
              className="hover:text-[#FFF8EF] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'terms' })}
              className="hover:text-[#FFF8EF] transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'book' })}
              className="text-[#FFA200] hover:text-[#FFCC00] transition-colors"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
