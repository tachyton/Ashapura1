import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import {
  BUSINESS,
  ENQUIRY_REQUIREMENTS,
  type EnquiryRequirement,
} from '../data/business';
import { CONTACT_BANNER_IMAGE } from '../data/gallery';
import {
  buildWhatsAppConsultationUrl,
  buildWhatsAppEnquiryUrl,
  validateEnquiryForm,
  type EnquiryValidationErrors,
} from '../utils/router';
import { LuxuryImage } from '../components/LuxuryImage';
import { Reveal } from '../components/MotionPrimitives';

export function ContactPage() {
  const [name, setName] = useState('');
  const [requirement, setRequirement] = useState<EnquiryRequirement>('Modular Kitchen');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm({ name, requirement, message });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedWhatsAppUrl(null);
      return;
    }

    const url = buildWhatsAppEnquiryUrl({ name, requirement, message });
    setPreparedWhatsAppUrl(url);
  };

  const resetForm = () => {
    setName('');
    setRequirement('Modular Kitchen');
    setMessage('');
    setErrors({});
    setPreparedWhatsAppUrl(null);
  };

  return (
    <div className="w-full">
      {/* Calm interior vignette banner */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 overflow-hidden bg-[#031531]">
        <LuxuryImage
          src={CONTACT_BANNER_IMAGE.src}
          alt={CONTACT_BANNER_IMAGE.alt}
          priority
          fill
          className="h-full w-full"
          overlayClassName="bg-gradient-to-r from-[#031531]/86 via-[#051F47]/60 to-[#031531]/38"
        />
        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.22em] text-[#B68A5C]">
              Contact
            </p>
            <h1 className="mt-4 font-editorial text-[#FAF8F5] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] max-w-3xl">
              Let’s talk about your space
            </h1>
            <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#E8ECF2]/88">
              Reach out by phone, email, or WhatsApp, or visit us near Punawale Gate in
              Life Republic Township, Pune.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact details & WhatsApp enquiry form */}
      <section className="bg-[#F6F3EE] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left: Verified contact directory (NO PIN code) */}
            <div className="lg:col-span-5 space-y-10">
              <Reveal>
                <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
                  Direct Contact
                </p>
                <h2 className="mt-3 font-editorial text-[#051F47] text-3xl sm:text-4xl leading-tight">
                  {BUSINESS.name}
                </h2>
                <p className="mt-2 text-sm text-[#5B6678]">
                  {BUSINESS.owner}, {BUSINESS.ownerRole} · {BUSINESS.factoryOutletLabel}
                </p>
              </Reveal>

              <div className="space-y-7 border-t border-[#051F47]/15 pt-8">
                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#7A5430]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#5B6678]">Phone</p>
                    <div className="mt-1.5 flex flex-col gap-1.5 text-lg font-medium text-[#051F47] tabular-nums">
                      <a href={BUSINESS.phonePrimaryHref} className="hover:text-[#7A5430] transition-colors">
                        {BUSINESS.phonePrimaryDisplay}
                      </a>
                      <a href={BUSINESS.phoneSecondaryHref} className="hover:text-[#7A5430] transition-colors">
                        {BUSINESS.phoneSecondaryDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#7A5430]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#5B6678]">Email</p>
                    <a
                      href={BUSINESS.emailHref}
                      className="mt-1.5 block break-all text-base font-medium text-[#051F47] hover:text-[#7A5430] transition-colors"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#7A5430]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#5B6678]">Address</p>
                    <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                      {BUSINESS.addressLine1}
                      <br />
                      {BUSINESS.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#7A5430]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#5B6678]">Opening Hours</p>
                    <p className="mt-1.5 text-base text-[#334155]">
                      {BUSINESS.hoursDisplay}
                      <br />
                      <span className="text-sm text-[#5B6678]">{BUSINESS.hoursDays}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppConsultationUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#1C6B49] hover:bg-[#17593C] px-7 py-3.5 text-sm font-medium text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right: No-backend WhatsApp enquiry form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FAF8F5] border border-[#051F47]/12 p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
                  WhatsApp Enquiry
                </p>
                <h2 className="mt-3 font-editorial text-[#051F47] text-3xl sm:text-4xl leading-tight">
                  Send your requirement
                </h2>
                <p className="mt-2 text-sm text-[#5B6678]">
                  Share a few details below to prepare a pre-filled WhatsApp message directly to {BUSINESS.phonePrimaryDisplay}.
                </p>

                {preparedWhatsAppUrl ? (
                  <div className="mt-8 border border-[#1C6B49]/30 bg-[#1C6B49]/5 p-6 sm:p-8 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1C6B49]" aria-hidden="true" />
                      <div>
                        <h3 className="font-editorial text-2xl text-[#051F47]">
                          Your WhatsApp message is ready
                        </h3>
                        <p className="mt-1 text-sm text-[#334155]">
                          Tap below to open your pre-filled enquiry for <strong>{requirement}</strong> in WhatsApp.
                        </p>
                      </div>
                    </div>
                    <div className="bg-white/80 border border-[#051F47]/10 p-4 text-sm text-[#334155] space-y-1">
                      <p>
                        <span className="text-[#5B6678]">Name:</span> {name.trim()}
                      </p>
                      <p>
                        <span className="text-[#5B6678]">Requirement:</span> {requirement}
                      </p>
                      <p className="leading-relaxed">
                        <span className="text-[#5B6678]">Message:</span> {message.trim()}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={preparedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1C6B49] hover:bg-[#17593C] px-7 py-3 text-sm font-medium text-white transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Open in WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="border border-[#051F47]/25 px-5 py-3 text-sm font-medium text-[#051F47] hover:bg-[#051F47]/5 transition-colors"
                      >
                        Edit or New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-medium tracking-[0.12em] text-[#051F47] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className={`w-full border bg-white px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#93A0B4] focus:border-[#051F47] focus:outline-none transition-colors ${
                          errors.name ? 'border-red-600' : 'border-[#051F47]/20'
                        }`}
                      />
                      {errors.name ? (
                        <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-requirement"
                        className="block text-xs font-medium tracking-[0.12em] text-[#051F47] mb-2"
                      >
                        Requirement
                      </label>
                      <select
                        id="enquiry-requirement"
                        value={requirement}
                        onChange={(e) => setRequirement(e.target.value as EnquiryRequirement)}
                        className="w-full border border-[#051F47]/20 bg-white px-4 py-3 text-[15px] text-[#111827] focus:border-[#051F47] focus:outline-none transition-colors"
                      >
                        {ENQUIRY_REQUIREMENTS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs font-medium tracking-[0.12em] text-[#051F47] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Tell us briefly about your home, room, or furniture requirement..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                        className={`w-full border bg-white px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#93A0B4] focus:border-[#051F47] focus:outline-none transition-colors resize-y ${
                          errors.message ? 'border-red-600' : 'border-[#051F47]/20'
                        }`}
                      />
                      {errors.message ? (
                        <p id="enquiry-message-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#051F47] hover:bg-[#0B2A59] px-8 py-3.5 text-sm font-medium tracking-[0.04em] text-[#FAF8F5] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare WhatsApp Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Maps iframe centered on exact verified coordinates */}
      <section className="surface-navy text-[#FAF8F5] py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#B68A5C]">
                Location
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl">
                Find us near Punawale Gate
              </h2>
            </div>
            <a
              href={BUSINESS.mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b border-[#D7DCE4]/50 pb-1 text-sm text-[#FAF8F5] hover:border-[#FAF8F5] transition-colors whitespace-nowrap"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden border border-[#D7DCE4]/20 bg-[#0B2A59]">
            <iframe
              title={`${BUSINESS.name} location map`}
              src={BUSINESS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
