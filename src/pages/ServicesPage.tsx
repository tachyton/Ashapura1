import { ArrowUpRight } from 'lucide-react';
import { BUSINESS, PROCESS_STEPS } from '../data/business';
import { SERVICE_OFFERINGS } from '../data/gallery';
import { buildWhatsAppConsultationUrl, type AppRoute } from '../utils/router';
import { LuxuryImage } from '../components/LuxuryImage';
import { ParallaxFrame, Reveal } from '../components/MotionPrimitives';

interface ServicesPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="w-full">
      {/* Editorial page header */}
      <section className="surface-navy text-[#FAF8F5] pt-32 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.22em] text-[#B68A5C]">
              Services
            </p>
            <h1 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] max-w-4xl">
              Complete interior &amp; modular woodwork solutions
            </h1>
            <div className="divider-silver-left my-8 max-w-xl" />
            <p className="max-w-2xl text-[15px] sm:text-base leading-[1.75] text-[#D7DCE4]/85">
              Every offering below reflects the work we carry out directly for homes and
              workspaces—planned calmly around your requirements and executed from design
              through handover.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Full-width alternating service showcases */}
      <section className="bg-[#F6F3EE]">
        {SERVICE_OFFERINGS.map((service, idx) => {
          const isEven = idx % 2 === 0;
          const isDarkBand = idx % 2 === 1;
          return (
            <div
              key={service.id}
              id={service.id}
              className={
                isDarkBand
                  ? 'surface-navy text-[#FAF8F5] py-20 sm:py-28'
                  : 'bg-[#F6F3EE] text-[#111827] py-20 sm:py-28'
              }
            >
              <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Reveal variant="clip" className="h-full">
                      <ParallaxFrame className="aspect-[16/10] w-full lg:h-full bg-[#051F47]" intensity={20}>
                        <LuxuryImage
                          src={service.src}
                          alt={service.alt}
                          className="h-full w-full"
                        />
                      </ParallaxFrame>
                    </Reveal>
                  </div>

                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Reveal delayMs={120}>
                      <p
                        className={`text-xs tracking-[0.2em] tabular-nums ${
                          isDarkBand ? 'text-[#B68A5C]' : 'text-[#7A5430]'
                        }`}
                      >
                        {service.number} · {service.subtitle}
                      </p>
                      <h2
                        className={`mt-3 font-editorial text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] ${
                          isDarkBand ? 'text-[#FAF8F5]' : 'text-[#051F47]'
                        }`}
                      >
                        {service.title}
                      </h2>
                      <div
                        className={`my-6 h-[1px] w-16 ${
                          isDarkBand ? 'bg-[#D7DCE4]/35' : 'bg-[#051F47]/25'
                        }`}
                      />
                      <p
                        className={`text-[15px] sm:text-base leading-[1.75] ${
                          isDarkBand ? 'text-[#D7DCE4]/85' : 'text-[#334155]'
                        }`}
                      >
                        {service.description}
                      </p>

                      <ul
                        className={`mt-7 space-y-2.5 text-sm ${
                          isDarkBand ? 'text-[#E8ECF2]/88' : 'text-[#334155]'
                        }`}
                      >
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={`h-[1px] w-4 shrink-0 ${
                                isDarkBand ? 'bg-[#B68A5C]' : 'bg-[#7A5430]'
                              }`}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-9 flex flex-wrap items-center gap-5">
                        <a
                          href={buildWhatsAppConsultationUrl(service.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 border-b pb-1 text-sm font-medium transition-colors ${
                            isDarkBand
                              ? 'border-[#FAF8F5]/55 text-[#FAF8F5] hover:border-[#FAF8F5]'
                              : 'border-[#051F47]/45 text-[#051F47] hover:border-[#051F47]'
                          }`}
                        >
                          <span>Enquire on WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Animated 4-step process timeline (general, zero timeframes) */}
      <section className="bg-[#FAF8F5] border-t border-[#051F47]/10 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
              How We Work
            </p>
            <h2 className="mt-3 font-editorial text-[#051F47] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1]">
              From first conversation to handover
            </h2>
          </Reveal>

          <div className="mt-14 relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 right-0 top-[22px] h-[1px] bg-[#051F47]/15"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delayMs={idx * 90}>
                  <div className="relative pt-0 lg:pt-12">
                    <span className="inline-flex h-11 w-11 items-center justify-center bg-[#051F47] text-xs font-medium tracking-[0.1em] tabular-nums text-[#FAF8F5] lg:absolute lg:top-0 lg:left-0">
                      {step.number}
                    </span>
                    <h3 className="mt-5 lg:mt-4 font-editorial text-2xl sm:text-[26px] text-[#051F47]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B6678]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-[#051F47]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-editorial text-2xl sm:text-3xl text-[#051F47]">
              Have a layout or requirement in mind?
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppConsultationUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#051F47] px-7 py-3 text-sm font-medium text-[#FAF8F5] hover:bg-[#0B2A59] transition-colors whitespace-nowrap"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 border border-[#051F47]/30 px-6 py-3 text-sm font-medium text-[#051F47] hover:bg-[#051F47]/5 transition-colors whitespace-nowrap"
              >
                <span>Call {BUSINESS.phonePrimaryDisplay}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
