import React, { useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { GuestReview, PageRoute } from '../../types';
import {
  formatINR,
  IMAGES,
  INITIAL_REVIEWS,
  JOURNAL_ARTICLES,
  SALON_CONTACT,
  SPECIAL_OFFERS,
} from '../../data/salonData';
import { EditorialImage } from '../EditorialImage';
import { AppointmentForm } from '../AppointmentForm';

interface JournalOffersBookingSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export const JournalOffersBookingSection: React.FC<JournalOffersBookingSectionProps> = ({
  onNavigate,
}) => {
  const [reviews, setReviews] = useState<GuestReview[]>(INITIAL_REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revService, setRevService] = useState('Hair Artistry');
  const [revQuote, setRevQuote] = useState('');
  const [revSubmitted, setRevSubmitted] = useState(false);

  const featuredReview = reviews.find((r) => r.featured) || reviews[0];
  const supportingReviews = reviews.filter((r) => r.id !== featuredReview.id).slice(0, 3);

  const featuredArticle = JOURNAL_ARTICLES[0];
  const secondaryArticles = JOURNAL_ARTICLES.slice(1, 4);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revQuote.trim()) return;
    const newEntry: GuestReview = {
      id: `rev-${Date.now()}`,
      name: revName.trim(),
      service: revService,
      location: 'Studio Guest',
      quote: revQuote.trim(),
    };
    setReviews((prev) => [prev[0], newEntry, ...prev.slice(1)]);
    setRevName('');
    setRevQuote('');
    setRevSubmitted(true);
    setShowReviewForm(false);
  };

  const socialFeed = [
    { src: IMAGES.bridalRoyal, alt: 'Indian bridal editorial look', span: 'md:col-span-4 aspect-[4/5]' },
    { src: IMAGES.hairWaves, alt: 'Glossy caramel balayage Indian hair', span: 'md:col-span-3 aspect-[3/4]' },
    { src: IMAGES.nailMacro, alt: 'Rose-nude gold foil manicure', span: 'md:col-span-2 aspect-[3/4]' },
    { src: IMAGES.spaBotanicals, alt: 'Herbal potli and mogra jasmine spa ritual', span: 'md:col-span-3 aspect-[4/5]' },
  ];

  return (
    <>
      {/* SECTION 17: CUSTOMER LOVE — TESTIMONIAL EXPERIENCE */}
      <section className="bg-[#FFF8EF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#241713]/12 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
                Guest Notes
              </p>
              <h2 className="font-editorial mt-2.5 text-4xl sm:text-5xl font-medium leading-[1.06] text-[#241713]">
                Beautiful Experiences.{' '}
                <span className="italic font-normal text-[#39251F]">Happy Memories.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowReviewForm((prev) => !prev);
                setRevSubmitted(false);
              }}
              className="self-start sm:self-auto border border-[#241713]/25 px-6 py-3 text-[13.5px] font-semibold text-[#241713] transition-colors hover:border-[#241713] hover:bg-[#241713] hover:text-[#FFF8EF]"
            >
              {showReviewForm ? 'Close Form' : 'Share Your Experience'}
            </button>
          </div>

          {revSubmitted && (
            <div className="mt-6 border border-[#241713]/15 bg-[#F3E7D6] px-6 py-4 text-[14px] text-[#241713]">
              Thank you for sharing your note with our community. Your experience now appears below.
            </div>
          )}

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="mt-8 grid grid-cols-1 gap-4 border border-[#241713]/12 bg-[#F3E7D6]/45 p-6 sm:grid-cols-12"
            >
              <div className="sm:col-span-4">
                <label htmlFor="rev-name" className="block text-[12.5px] font-medium text-[#241713]">
                  Your Name
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Aditi Verma"
                  className="mt-1 w-full border border-[#241713]/20 bg-white px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="rev-service" className="block text-[12.5px] font-medium text-[#241713]">
                  Experience Visited
                </label>
                <select
                  id="rev-service"
                  value={revService}
                  onChange={(e) => setRevService(e.target.value)}
                  className="mt-1 w-full border border-[#241713]/20 bg-white px-3.5 py-2.5 text-[14px]"
                >
                  <option>Hair Artistry</option>
                  <option>Bridal Studio</option>
                  <option>Spa &amp; Wellness</option>
                  <option>Skincare &amp; Facials</option>
                  <option>Nail Artistry</option>
                  <option>Beauty Essentials</option>
                </select>
              </div>
              <div className="sm:col-span-4 flex items-end">
                <button
                  type="submit"
                  className="w-full bg-[#FF2908] py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#E02205]"
                >
                  Post Guest Note
                </button>
              </div>
              <div className="sm:col-span-12">
                <label htmlFor="rev-quote" className="block text-[12.5px] font-medium text-[#241713]">
                  Your Experience
                </label>
                <textarea
                  id="rev-quote"
                  required
                  rows={2}
                  value={revQuote}
                  onChange={(e) => setRevQuote(e.target.value)}
                  placeholder="Tell us about your stylist, treatment, or time in the studio..."
                  className="mt-1 w-full border border-[#241713]/20 bg-white px-3.5 py-2.5 text-[14px]"
                />
              </div>
            </form>
          )}

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Large Editorial Featured Review */}
            <blockquote className="lg:col-span-7 flex flex-col justify-between bg-[#F3E7D6]/60 p-8 sm:p-12 border border-[#241713]/10">
              <p className="font-editorial text-2xl sm:text-3xl leading-[1.4] text-[#241713]">
                “{featuredReview.quote}”
              </p>
              <footer className="mt-8 border-t border-[#241713]/12 pt-5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-[15px] text-[#241713]">
                  {featuredReview.name}
                </span>
                <span className="text-[13px] text-[#39251F]/75">
                  {featuredReview.service} · {featuredReview.location}
                </span>
              </footer>
            </blockquote>

            {/* Supporting Guest Reflections */}
            <div className="lg:col-span-5 divide-y divide-[#241713]/12">
              {supportingReviews.map((review) => (
                <blockquote key={review.id} className="py-6 first:pt-0 last:pb-0 space-y-3">
                  <p className="text-[14.5px] leading-[1.7] text-[#39251F]/90">
                    “{review.quote}”
                  </p>
                  <footer className="text-[12.5px] text-[#39251F]/70">
                    <span className="font-semibold text-[#241713]">{review.name}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{review.service}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18: THE BEAUTY JOURNAL — EDITORIAL MAGAZINE */}
      <section className="border-t border-[#241713]/10 bg-[#FFF8EF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF5405]">
                Trends, Rituals &amp; Guides
              </p>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-medium text-[#241713]">
                The Beauty Journal.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'journal' })}
              className="text-[13.5px] font-semibold text-[#241713] underline underline-offset-4 hover:text-[#FF2908] self-start sm:self-auto"
            >
              Read All Editorial Stories
            </button>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Lead Feature Article */}
            <article
              onClick={() => onNavigate({ page: 'article', slug: featuredArticle.slug })}
              className="group lg:col-span-6 cursor-pointer space-y-5"
            >
              <div className="aspect-[4/4.3] overflow-hidden bg-[#F3E7D6]">
                <EditorialImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-2.5">
                <p className="text-[12.5px] text-[#39251F]/70">
                  {featuredArticle.category} · {featuredArticle.date} · {featuredArticle.readTime}
                </p>
                <h3 className="font-editorial text-3xl leading-snug text-[#241713] group-hover:text-[#FF2908] transition-colors">
                  {featuredArticle.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#39251F]/80">
                  {featuredArticle.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 pt-1 text-[13.5px] font-semibold text-[#FF2908]">
                  <span>Read Story</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </article>

            {/* Stacked Editorial Companion Stories */}
            <div className="lg:col-span-6 divide-y divide-[#241713]/12">
              {secondaryArticles.map((article) => (
                <article
                  key={article.slug}
                  onClick={() => onNavigate({ page: 'article', slug: article.slug })}
                  className="group grid grid-cols-12 gap-5 py-7 first:pt-0 cursor-pointer items-center"
                >
                  <div className="col-span-4 aspect-[4/3] overflow-hidden bg-[#F3E7D6]">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="col-span-8 space-y-2">
                    <p className="text-[12px] text-[#39251F]/65">
                      {article.category} · {article.readTime}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl leading-snug text-[#241713] group-hover:text-[#FF2908] transition-colors">
                      {article.title}
                    </h3>
                    <p className="hidden sm:block text-[13.5px] leading-relaxed text-[#39251F]/80">
                      {article.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 19: SPECIAL OFFERS — CONTROLLED ORANGE-TO-AMBER SIGNATURE BAND */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FF2908] via-[#FF4405] to-[#FFA200] py-20 lg:py-24 text-[#FFF8EF]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#FFF8EF]/90">
                Seasonal Curations &amp; Packages
              </p>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-medium leading-[1.06] text-white">
                Something Special for Your Next Visit.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'offers' })}
              className="self-start lg:self-auto bg-[#241713] px-6 py-3.5 text-[13.5px] font-semibold text-[#FFF8EF] transition-colors hover:bg-[#39251F]"
            >
              View All Seasonal Offers
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SPECIAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col justify-between bg-[#241713] text-[#FFF8EF] overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <EditorialImage
                      src={offer.image}
                      alt={offer.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 space-y-3">
                    <p className="text-[12px] text-[#FFCC00]">{offer.serviceCategory}</p>
                    <h3 className="font-editorial text-2xl leading-snug text-[#FFF8EF]">
                      {offer.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#F3E7D6]/80">
                      {offer.description}
                    </p>
                    <p className="pt-1 text-[12px] text-[#A99A8C]">{offer.validity}</p>
                  </div>
                </div>

                <div className="border-t border-[#FFF8EF]/12 px-7 py-5 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-editorial tabular-nums text-2xl font-semibold text-[#FFCC00]">
                      {formatINR(offer.price)}
                    </span>
                    {offer.originalPrice && (
                      <span className="ml-2 text-[13px] text-[#A99A8C] line-through tabular-nums">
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
                    className="bg-[#FF2908] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#E02205] whitespace-nowrap"
                  >
                    Reserve Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 20: SIGNATURE APPOINTMENT BOOKING */}
      <section id="booking-section" className="bg-[#F3E7D6]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl pb-12">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#FF2908]">
              Signature Booking Experience
            </p>
            <h2 className="font-editorial mt-2.5 text-4xl sm:text-5xl font-medium leading-[1.06] text-[#241713]">
              Your Next Beauty Experience Starts Here.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#39251F]/85">
              Choose your preferred service and connect with our studio desk to plan your next
              salon, bridal, or spa visit.
            </p>
          </div>

          <AppointmentForm />
        </div>
      </section>

      {/* SECTION 21: INSTAGRAM & SOCIAL BEAUTY FEED */}
      <section className="border-t border-[#241713]/10 bg-[#FFF8EF] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#39251F]/70">
                Studio Diary · {SALON_CONTACT.instagramHandle}
              </p>
              <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-medium text-[#241713]">
                Follow the Beauty Inspiration.
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#FF2908] hover:underline underline-offset-4 self-start sm:self-auto"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow {SALON_CONTACT.instagramHandle}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-12 items-end">
            {socialFeed.map((item, i) => (
              <div
                key={i}
                onClick={() => onNavigate({ page: 'gallery' })}
                className={`group overflow-hidden bg-[#241713] cursor-pointer ${item.span}`}
              >
                <EditorialImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
