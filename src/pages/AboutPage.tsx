import { ArrowUpRight, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS, TESTIMONIALS } from '../data/business';
import { ABOUT_IMAGES } from '../data/gallery';
import { buildWhatsAppConsultationUrl, type AppRoute } from '../utils/router';
import { RealLogoImage } from '../components/LogoLockup';
import { LuxuryImage } from '../components/LuxuryImage';
import { CountUpNumber, ParallaxFrame, Reveal } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="w-full">
      {/* Header banner */}
      <section className="surface-navy text-[#FAF8F5] pt-32 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.22em] text-[#B68A5C]">
              About Us
            </p>
            <h1 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] max-w-4xl">
              {BUSINESS.tagline}
            </h1>
            <div className="divider-silver-left my-8 max-w-xl" />
            <p className="max-w-2xl text-[15px] sm:text-base leading-[1.75] text-[#D7DCE4]/85">
              An owner-led interior design and modular kitchen studio in Life Republic
              Township, near Punawale Gate, Pune—focused on clear communication, neat
              craftsmanship, and dependable design-to-handover execution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Studio story + moody woodwork & wide interior imagery (zero people shots) */}
      <section className="bg-[#F6F3EE] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-10">
              <Reveal>
                <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
                  Our Approach
                </p>
                <h2 className="mt-3 font-editorial text-[#051F47] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12]">
                  Personal attention from the first sketch to the final handover
                </h2>
                <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.78] text-[#334155]">
                  <p>
                    Ashapura Interior &amp; Modular Kitchen serves homeowners and workplaces
                    around Life Republic Township and Punawale Gate in Pune, Maharashtra.
                    Whether the requirement is a single modular kitchen, a made-to-fit office
                    table, a wardrobe, or a complete home interior such as a 2 BHK, every
                    detail is discussed plainly and planned with care.
                  </p>
                  <p>
                    Our work is grounded in practical understanding rather than unnecessary
                    complexity: listening closely to what clients need, pairing durable
                    materials with clean finishing, and coordinating onsite execution
                    punctually so handover feels smooth and complaint-free.
                  </p>
                </div>
              </Reveal>

              {/* Signature-style owner treatment & real logo */}
              <Reveal delayMs={120}>
                <div className="border-t border-[#051F47]/15 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <p className="font-editorial italic text-3xl sm:text-4xl text-[#051F47] leading-none">
                      {BUSINESS.owner}
                    </p>
                    <p className="mt-2 text-xs tracking-[0.18em] text-[#7A5430]">
                      {BUSINESS.ownerRole} · {BUSINESS.name}
                    </p>
                  </div>
                  <span className="text-xs tracking-[0.14em] text-[#5B6678]">
                    {BUSINESS.factoryOutletLabel}
                  </span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <Reveal variant="clip">
                <ParallaxFrame className="aspect-[4/3] w-full bg-[#051F47]" intensity={16}>
                  <LuxuryImage
                    src={ABOUT_IMAGES.primary.src}
                    alt={ABOUT_IMAGES.primary.alt}
                    className="h-full w-full"
                  />
                </ParallaxFrame>
              </Reveal>
              <Reveal variant="clip" delayMs={120}>
                <ParallaxFrame className="aspect-[16/9] w-full bg-[#051F47]" intensity={14}>
                  <LuxuryImage
                    src={ABOUT_IMAGES.secondary.src}
                    alt={ABOUT_IMAGES.secondary.alt}
                    className="h-full w-full"
                  />
                </ParallaxFrame>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy brand centerpiece & verified count-up row (ONLY 5.0 and 36) */}
      <section className="surface-navy text-[#FAF8F5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex justify-center lg:justify-start">
              <RealLogoImage className="w-full max-w-[380px]" />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-8 border-b border-[#D7DCE4]/20 pb-8">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-editorial text-5xl sm:text-6xl text-[#FAF8F5] leading-none">
                      <CountUpNumber target={BUSINESS.rating} decimals={1} />
                    </span>
                    <Star className="h-5 w-5 fill-[#B68A5C] text-[#B68A5C]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-xs tracking-[0.14em] text-[#BFC7D3]">
                    Google Rating
                  </p>
                </div>

                <div>
                  <span className="font-editorial text-5xl sm:text-6xl text-[#FAF8F5] leading-none">
                    <CountUpNumber target={BUSINESS.reviewCount} decimals={0} />
                  </span>
                  <p className="mt-2 text-xs tracking-[0.14em] text-[#BFC7D3]">
                    Google Reviews
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#D7DCE4]/85">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A5C]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#FAF8F5]">GST registered business</p>
                  <p className="mt-0.5 text-xs tabular-nums tracking-[0.06em] text-[#93A0B4]">
                    {BUSINESS.gstin}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full set of all 5 real client testimonials */}
      <section className="bg-[#FAF8F5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
              Client Testimonials
            </p>
            <h2 className="mt-3 font-editorial text-[#051F47] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1]">
              Words from homeowners &amp; office clients
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.id}
                delayMs={idx * 70}
                className={idx === 0 ? 'md:col-span-2' : ''}
              >
                <article className="h-full border border-[#051F47]/12 bg-[#F6F3EE] p-8 sm:p-10 flex flex-col justify-between">
                  <blockquote
                    className={`font-editorial italic text-[#051F47] leading-[1.42] ${
                      idx === 0 ? 'text-2xl sm:text-3xl max-w-4xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-8 pt-5 border-t border-[#051F47]/12 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6678]">
                    <span className="font-medium text-[#051F47]">{item.attribution}</span>
                    <span>{item.context}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-[#051F47]/15 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-[#5B6678]">
              Open {BUSINESS.hoursDisplay}, {BUSINESS.hoursDays.toLowerCase()}.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppConsultationUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#051F47] px-7 py-3 text-sm font-medium text-[#FAF8F5] hover:bg-[#0B2A59] transition-colors whitespace-nowrap"
              >
                <span>Start a Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 border border-[#051F47]/30 px-6 py-3 text-sm font-medium text-[#051F47] hover:bg-[#051F47]/5 transition-colors whitespace-nowrap"
              >
                <span>Visit Studio</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
