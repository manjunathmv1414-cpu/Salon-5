import React, { useEffect, useState } from 'react';
import { Calendar, Check, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingSubmission } from '../types';
import { SALON_CONTACT } from '../data/salonData';

interface AppointmentFormProps {
  presetService?: string;
  presetDetail?: string;
  compact?: boolean;
  onSuccess?: (submission: BookingSubmission) => void;
}

const SERVICE_OPTIONS = [
  'Hair',
  'Nails',
  'Facials',
  'Beauty Essentials',
  'Spa & Wellness',
  'Bridal Makeup',
];

const TIME_SLOTS = [
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  presetService,
  presetDetail,
  compact = false,
  onSuccess,
}) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(presetService || 'Bridal Makeup');
  const [specificTreatment, setSpecificTreatment] = useState(presetDetail || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('12:00 PM');
  const [stylist, setStylist] = useState(SALON_CONTACT.stylists[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingSubmission | null>(null);

  useEffect(() => {
    if (presetService) setService(presetService);
    if (presetDetail) setSpecificTreatment(presetDetail);
  }, [presetService, presetDetail]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedDigits = mobile.replace(/\D/g, '');
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!preferredDate) {
      setError('Please choose your preferred appointment date.');
      return;
    }

    setError('');
    const record: BookingSubmission = {
      referenceId: `AAR-${Math.floor(10000 + Math.random() * 90000)}`,
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      service,
      specificTreatment: specificTreatment.trim(),
      preferredDate,
      preferredTime,
      stylist,
      message: message.trim(),
      submittedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setConfirmation(record);
    if (onSuccess) onSuccess(record);
  };

  const whatsappDirectUrl = `https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello Aaranya Concierge, I would like to book a ${service} appointment${
      specificTreatment ? ` (${specificTreatment})` : ''
    }.`
  )}`;

  if (confirmation) {
    return (
      <div className="bg-[#FFF8EF] border border-[#241713]/12 p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#241713] text-[#FFCC00]">
            <Check className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[12.5px] font-semibold text-[#FF2908] tabular-nums">
              Booking Request Received · Ref {confirmation.referenceId}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#241713]">
              We Look Forward to Welcoming You, {confirmation.fullName}
            </h3>
          </div>
        </div>

        <p className="text-[15px] leading-relaxed text-[#39251F]/85">
          Our Bandra concierge desk has received your request and will confirm your exact suite and
          artist availability via WhatsApp or phone within 20 minutes during studio hours.
        </p>

        <dl className="grid grid-cols-1 gap-4 border-y border-[#241713]/10 py-5 text-[14px] sm:grid-cols-2">
          <div>
            <dt className="text-[12px] text-[#39251F]/65">Selected Experience</dt>
            <dd className="mt-0.5 font-semibold text-[#241713]">
              {confirmation.service}
              {confirmation.specificTreatment ? ` — ${confirmation.specificTreatment}` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#39251F]/65">Preferred Schedule</dt>
            <dd className="mt-0.5 font-semibold text-[#241713] tabular-nums">
              {confirmation.preferredDate} · {confirmation.preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#39251F]/65">Artist Preference</dt>
            <dd className="mt-0.5 text-[#241713]">{confirmation.stylist}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#39251F]/65">Contact Number</dt>
            <dd className="mt-0.5 text-[#241713] tabular-nums">{confirmation.mobile}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setFullName('');
              setMobile('');
              setEmail('');
              setMessage('');
            }}
            className="bg-[#241713] px-6 py-3 text-[13.5px] font-semibold text-[#FFF8EF] hover:bg-[#39251F] transition-colors"
          >
            Plan Another Visit
          </button>
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[#241713]/25 px-5 py-3 text-[13.5px] font-semibold text-[#241713] hover:border-[#241713] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#FF2908]" />
            <span>Message Concierge on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
      {/* Left: Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7 bg-[#FFF8EF] p-6 sm:p-10 border border-[#241713]/10 space-y-6"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="bk-name" className="block text-[13px] font-medium text-[#241713]">
              Full Name <span className="text-[#FF2908]">*</span>
            </label>
            <input
              id="bk-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Meera Kapoor"
              className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] placeholder:text-[#A99A8C] focus:border-[#FF2908] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="bk-mobile" className="block text-[13px] font-medium text-[#241713]">
              Mobile Number <span className="text-[#FF2908]">*</span>
            </label>
            <input
              id="bk-mobile"
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 98200 12345"
              className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] placeholder:text-[#A99A8C] focus:border-[#FF2908] focus:outline-none tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="bk-email" className="block text-[13px] font-medium text-[#241713]">
              Email Address
            </label>
            <input
              id="bk-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="meera@example.com"
              className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] placeholder:text-[#A99A8C] focus:border-[#FF2908] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="bk-service" className="block text-[13px] font-medium text-[#241713]">
              Select Service <span className="text-[#FF2908]">*</span>
            </label>
            <select
              id="bk-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] focus:border-[#FF2908] focus:outline-none"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!compact && (
          <div>
            <label htmlFor="bk-specific" className="block text-[13px] font-medium text-[#241713]">
              Specific Ritual or Package (Optional)
            </label>
            <input
              id="bk-specific"
              type="text"
              value={specificTreatment}
              onChange={(e) => setSpecificTreatment(e.target.value)}
              placeholder="e.g., Wedding Day Bridal, Caramel Balayage, Warm Herbal Potli"
              className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] placeholder:text-[#A99A8C] focus:border-[#FF2908] focus:outline-none"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="bk-date" className="block text-[13px] font-medium text-[#241713]">
              Preferred Date <span className="text-[#FF2908]">*</span>
            </label>
            <div className="relative mt-1.5">
              <input
                id="bk-date"
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] focus:border-[#FF2908] focus:outline-none tabular-nums"
              />
            </div>
          </div>

          <div>
            <label htmlFor="bk-time" className="block text-[13px] font-medium text-[#241713]">
              Preferred Time
            </label>
            <select
              id="bk-time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] focus:border-[#FF2908] focus:outline-none tabular-nums"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="bk-stylist" className="block text-[13px] font-medium text-[#241713]">
            Preferred Specialist (Optional)
          </label>
          <select
            id="bk-stylist"
            value={stylist}
            onChange={(e) => setStylist(e.target.value)}
            className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] focus:border-[#FF2908] focus:outline-none"
          >
            {SALON_CONTACT.stylists.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bk-msg" className="block text-[13px] font-medium text-[#241713]">
            Additional Notes or Occasion Details
          </label>
          <textarea
            id="bk-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share wedding dates, hair colour history, or skin preferences..."
            className="mt-1.5 w-full border border-[#241713]/20 bg-white px-4 py-3 text-[14.5px] text-[#241713] placeholder:text-[#A99A8C] focus:border-[#FF2908] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-[13.5px] font-medium text-[#FF2908]">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#FF2908] px-8 py-4 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#E02205] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241713]"
          >
            Book Your Appointment
          </button>
          <p className="text-[12.5px] text-[#39251F]/70">
            No advance payment needed for standard salon bookings.
          </p>
        </div>
      </form>

      {/* Right: Direct Concierge & Studio Details */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#241713] p-8 sm:p-10 text-[#FFF8EF]">
        <div className="space-y-8">
          <div>
            <p className="text-[12.5px] font-medium text-[#FFA200]">Direct Concierge Desk</p>
            <h3 className="font-editorial mt-2 text-3xl leading-tight text-[#FFF8EF]">
              Prefer to Speak With Our Studio Team?
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#F3E7D6]/80">
              For multi-event bridal calendars, group bookings, or customised spa afternoons,
              connect directly with our Bandra West desk.
            </p>
          </div>

          <div className="space-y-5 border-t border-[#FFF8EF]/12 pt-6 text-[14.5px]">
            <a
              href={SALON_CONTACT.phoneHref}
              className="flex items-start gap-3.5 group"
            >
              <Phone className="mt-1 h-4 w-4 shrink-0 text-[#FF5405]" />
              <div>
                <span className="block text-[12px] text-[#A99A8C]">Click to Call</span>
                <span className="tabular-nums font-semibold text-[#FFF8EF] group-hover:text-[#FFA200] transition-colors">
                  {SALON_CONTACT.phoneDisplay}
                </span>
              </div>
            </a>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3.5 group"
            >
              <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-[#FFA200]" />
              <div>
                <span className="block text-[12px] text-[#A99A8C]">WhatsApp Booking</span>
                <span className="tabular-nums font-semibold text-[#FFF8EF] group-hover:text-[#FFA200] transition-colors">
                  {SALON_CONTACT.whatsappDisplay}
                </span>
              </div>
            </a>

            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#FFCC00]" />
              <div>
                <span className="block text-[12px] text-[#A99A8C]">Salon Destination</span>
                <p className="text-[#F3E7D6] leading-relaxed">
                  {SALON_CONTACT.addressLine1}
                  <br />
                  {SALON_CONTACT.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-[#FFA200]" />
              <div>
                <span className="block text-[12px] text-[#A99A8C]">Operating Hours</span>
                <div className="mt-0.5 space-y-0.5 text-[#F3E7D6] tabular-nums">
                  {SALON_CONTACT.hours.map((h) => (
                    <p key={h.days}>
                      {h.days} · {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#FFF8EF]/12 pt-6 flex items-center gap-3 text-[13px] text-[#F3E7D6]/80">
          <Calendar className="h-4 w-4 shrink-0 text-[#FFA200]" />
          <span>Private valet parking and dedicated bridal suite available upon reservation.</span>
        </div>
      </div>
    </div>
  );
};
