import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Star,
  ChevronRight,
} from 'lucide-react';
import {
  BUSINESS,
  CLIENT_THEMES,
  TESTIMONIALS,
} from '../data/business';
import {
  FEATURED_STRIP,
  HERO_SLIDES,
  HOME_CLOSING_IMAGE,
  SPACE_EXPLORER_ITEMS,
} from '../data/gallery';
import {
  buildWhatsAppConsultationUrl,
  wrapIndex,
  type AppRoute,
} from '../utils/router';
import { RealLogoImage } from '../components/LogoLockup';
import { LuxuryImage } from '../components/LuxuryImage';
import {
  CountUpNumber,
  MagneticAnchor,
  ParallaxFrame,
  Reveal,
  TiltCard,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const HOME_TESTIMONIALS = TESTIMONIALS.slice(0, 3);

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [craftTab, setCraftTab] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => wrapIndex(prev + 1, HERO_SLIDES.length));
    }, 6200);
    return () => window.clearInterval(timer);
  }, []);

  const activeSpace = SPACE_EXPLORER_ITEMS[craftTab];
  const activeTestimonial = HOME_TESTIMONIALS[testimonialIndex];

  const scrollStrip = (dir: -1 | 1) => {
    stripRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* 1. Full-viewport cinematic hero */}
      <section className="relative min-h-[100svh] w-full overflow-hidden surface-navy flex flex-col justify-end">
        {/* Crossfading Ken Burns architectural photography */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            aria-hidden={idx !== heroIndex}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              idx === heroIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className={`h-full w-full object-cover grade-editorial ${
                idx === heroIndex ? 'animate-ken-burns' : ''
              }`}
            />
          </div>
        ))}

        {/* Measured navy gradient scrim keeping warm wood tones rich while preserving WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#031531]/88 via-[#051F47]/32 to-[#031531]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#031531]/82 via-[#031531]/34 to-transparent"
        />

        {/* Hero focal content */}
        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-28 pb-24 sm:pb-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
            <div className="lg:col-span-8">
              <div className="mb-6 inline-block overflow-hidden border border-[#D7DCE4]/30 bg-[#041D45] shadow-2xl shadow-[#031531]/45">
                <RealLogoImage className="w-[188px] sm:w-[232px]" priority />
              </div>

              <h1 className="font-editorial text-[#FAF8F5] text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.03] tracking-[0.01em] max-w-3xl">
                {BUSINESS.tagline}
              </h1>

              <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#E8ECF2]/88">
                Modular kitchens, wardrobes, TV units, custom woodwork, and turnkey
                interiors crafted in Life Republic Township, near Punawale Gate, Pune.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticAnchor
                  href={buildWhatsAppConsultationUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#FAF8F5] px-7 py-3.5 text-sm font-medium tracking-[0.04em] text-[#051F47] hover:bg-[#E8ECF2] whitespace-nowrap"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticAnchor>
                <a
                  href={BUSINESS.phonePrimaryHref}
                  className="inline-flex items-center gap-2.5 border border-[#D7DCE4]/55 bg-[#051F47]/40 backdrop-blur-sm px-7 py-3.5 text-sm font-medium tracking-[0.04em] text-[#FAF8F5] hover:bg-[#D7DCE4]/15 transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#B68A5C]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Slide selector controls & subtle scroll cue */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-6">
              <div className="flex items-center gap-4" aria-label="Featured hero scenes">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-label={`Show ${slide.label}`}
                    aria-pressed={idx === heroIndex}
                    className={`group flex items-center gap-2 py-2 text-xs tracking-[0.1em] transition-colors ${
                      idx === heroIndex
                        ? 'text-[#FAF8F5]'
                        : 'text-[#D7DCE4]/55 hover:text-[#FAF8F5]'
                    }`}
                  >
                    <span className="tabular-nums">0{idx + 1}</span>
                    <span
                      className={`block h-[1px] transition-all duration-500 ${
                        idx === heroIndex
                          ? 'w-8 bg-[#FAF8F5]'
                          : 'w-3 bg-[#D7DCE4]/40 group-hover:w-5'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-xs tracking-[0.14em] text-[#D7DCE4]/75 whitespace-nowrap">
                {HERO_SLIDES[heroIndex].label}
              </p>
            </div>
          </div>

          {/* Subtle scroll indicator */}
          <div className="mt-10 hidden sm:flex items-center gap-3 text-[11px] tracking-[0.2em] text-[#D7DCE4]/70">
            <div className="relative h-8 w-[1px] overflow-hidden bg-[#D7DCE4]/25">
              <div className="h-full w-full bg-[#FAF8F5] animate-scroll-line" />
            </div>
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* 2. Rating proof strip (Ivory) */}
      <section className="bg-[#FAF8F5] border-b border-[#051F47]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2.5">
                <span className="font-editorial text-4xl sm:text-5xl text-[#051F47] leading-none">
                  <CountUpNumber target={BUSINESS.rating} decimals={1} />
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-0.5 text-[#9B6F43]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs text-[#5B6678]">Google rating</span>
                </div>
              </div>

              <span aria-hidden="true" className="hidden sm:block h-9 w-[1px] bg-[#051F47]/15" />

              <div className="flex items-baseline gap-2.5">
                <span className="font-editorial text-4xl sm:text-5xl text-[#051F47] leading-none">
                  <CountUpNumber target={BUSINESS.reviewCount} decimals={0} />
                </span>
                <span className="text-xs text-[#5B6678]">Google reviews</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5B6678]">
              <span>{BUSINESS.factoryOutletLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS.hoursDisplay}, daily</span>
              <span aria-hidden="true">·</span>
              <span>Life Republic Township, Pune</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Editorial intro statement (Ivory) */}
      <section className="bg-[#F6F3EE] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
                Ashapura Studio
              </p>
              <div className="mt-4 h-[1px] w-16 bg-[#051F47]/25" />
            </Reveal>

            <Reveal className="lg:col-span-8" delayMs={100}>
              <h2 className="font-editorial text-[#051F47] text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.12] tracking-[-0.01em] max-w-3xl">
                Interiors shaped around clear requirements, natural proportion, and dependable onsite execution.
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] sm:text-base leading-[1.75] text-[#334155]">
                Led personally by {BUSINESS.owner}, Ashapura Interior &amp; Modular Kitchen
                brings together modular kitchens, wardrobes, TV units, custom woodwork, and
                office furniture under one roof—taking each space smoothly from initial
                discussion through final handover.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="mt-8 group inline-flex items-center gap-2 border-b border-[#051F47]/40 pb-1 text-sm font-medium text-[#051F47] hover:border-[#051F47] transition-colors"
              >
                <span>Read our story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Interactive "Our Craft" space explorer (Deep Royal Navy) */}
      <section className="surface-navy py-20 sm:py-28 lg:py-32 text-[#FAF8F5]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between border-b border-[#D7DCE4]/15 pb-8">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.2em] text-[#B68A5C]">
                Our Craft
              </p>
              <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] text-[#FAF8F5]">
                Explore every space we build
              </h2>
            </Reveal>

            {/* Interactive tabs */}
            <div
              role="tablist"
              aria-label="Spaces we craft"
              className="flex flex-wrap items-center gap-2"
            >
              {SPACE_EXPLORER_ITEMS.map((item, idx) => {
                const isSelected = idx === craftTab;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`space-panel-${item.id}`}
                    onClick={() => setCraftTab(idx)}
                    className={`px-4 py-2 text-xs sm:text-sm tracking-[0.04em] whitespace-nowrap shrink-0 transition-all duration-200 border ${
                      isSelected
                        ? 'border-[#FAF8F5] bg-[#FAF8F5] text-[#051F47] font-medium'
                        : 'border-[#D7DCE4]/25 text-[#D7DCE4]/80 hover:border-[#D7DCE4]/60 hover:text-[#FAF8F5]'
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`space-panel-${activeSpace.id}`}
            role="tabpanel"
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Crossfading showcase photograph */}
            <div className="lg:col-span-8 relative aspect-[16/10] w-full overflow-hidden bg-[#031531]">
              {SPACE_EXPLORER_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  aria-hidden={idx !== craftTab}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    idx === craftTab ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                  }`}
                >
                  <LuxuryImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full"
                    imgClassName={idx === craftTab ? 'scale-100' : 'scale-105'}
                  />
                </div>
              ))}
            </div>

            {/* Active caption panel */}
            <div className="lg:col-span-4 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#B68A5C] tabular-nums">
                  0{craftTab + 1} / 0{SPACE_EXPLORER_ITEMS.length}
                </p>
                <h3 className="mt-4 font-editorial text-3xl sm:text-4xl text-[#FAF8F5] leading-[1.12]">
                  {activeSpace.title}
                </h3>
                <div className="divider-silver-left my-6" />
                <p className="text-[15px] leading-[1.75] text-[#D7DCE4]/85">
                  {activeSpace.caption}
                </p>
                <p className="mt-4 text-xs text-[#93A0B4]">
                  Illustrative image representing general design direction.
                </p>
              </div>

              <div className="mt-10 flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="group inline-flex items-center gap-2 border-b border-[#FAF8F5]/55 pb-1 text-sm text-[#FAF8F5] hover:border-[#FAF8F5] transition-colors"
                >
                  <span>Explore all services</span>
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

      {/* 5. Horizontal-scroll featured gallery with parallax (Ivory) */}
      <section className="bg-[#F6F3EE] py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
                Selected Direction
              </p>
              <h2 className="mt-3 font-editorial text-[#051F47] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1]">
                A quiet balance of wood, light, and line
              </h2>
            </Reveal>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll featured gallery left"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#051F47]/20 text-[#051F47] hover:bg-[#051F47] hover:text-[#FAF8F5] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll featured gallery right"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#051F47]/20 text-[#051F47] hover:bg-[#051F47] hover:text-[#FAF8F5] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={stripRef}
          className="no-scrollbar flex gap-6 overflow-x-auto px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-1360px)/2+3rem))] pb-4 snap-x snap-mandatory"
        >
          {FEATURED_STRIP.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="group snap-start shrink-0 w-[82vw] sm:w-[440px] lg:w-[480px] text-left focus-visible:outline-offset-4"
            >
              <ParallaxFrame className="aspect-[4/3] w-full bg-[#051F47]" intensity={14}>
                <LuxuryImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
              </ParallaxFrame>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#051F47]/15 pb-3">
                <div>
                  <p className="font-editorial text-2xl text-[#051F47]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#5B6678]">{item.category}</p>
                </div>
                <span className="text-xs tabular-nums text-[#7A5430]">
                  0{idx + 1}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#5B6678]">
            Illustrative photographs showcasing interior finishes and spatial rhythm.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/portfolio')}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#051F47] hover:text-[#7A5430] transition-colors"
          >
            <span>View full portfolio</span>
            <ChevronRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* 6. Why clients choose us (Deep Royal Navy, built strictly from review themes) */}
      <section className="surface-navy py-20 sm:py-28 text-[#FAF8F5]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#B68A5C]">
              Why Clients Choose Us
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1]">
              What clients mention most often
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CLIENT_THEMES.map((theme, idx) => (
              <Reveal key={theme.title} delayMs={idx * 65}>
                <TiltCard className="h-full border border-[#D7DCE4]/18 bg-[#0B2A59]/35 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs tabular-nums tracking-[0.14em] text-[#B68A5C]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-4 font-editorial text-2xl text-[#FAF8F5] leading-snug">
                      {theme.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D7DCE4]/80">
                      {theme.description}
                    </p>
                  </div>
                  <div className="mt-6 h-[1px] w-10 bg-[#D7DCE4]/25" />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonial slider — 3 real testimonials (Ivory) */}
      <section className="bg-[#FAF8F5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#7A5430]">
                Client Voices
              </p>
              <p className="mt-1 text-sm text-[#5B6678]">
                Rated {BUSINESS.rating.toFixed(1)} out of 5 across {BUSINESS.reviewCount} Google reviews
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => wrapIndex(prev - 1, HOME_TESTIMONIALS.length))
                }
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#051F47]/20 text-[#051F47] hover:bg-[#051F47] hover:text-[#FAF8F5] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="text-xs tabular-nums text-[#5B6678] px-1">
                0{testimonialIndex + 1} / 0{HOME_TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => wrapIndex(prev + 1, HOME_TESTIMONIALS.length))
                }
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#051F47]/20 text-[#051F47] hover:bg-[#051F47] hover:text-[#FAF8F5] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="border-t border-b border-[#051F47]/15 py-12 sm:py-16 min-h-[240px] flex flex-col justify-between">
            <blockquote
              key={activeTestimonial.id}
              className="font-editorial italic text-[#051F47] text-[clamp(1.5rem,2.7vw,2.35rem)] leading-[1.35]"
            >
              “{activeTestimonial.quote}”
            </blockquote>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5B6678]">
              <span className="font-medium text-[#051F47]">{activeTestimonial.attribution}</span>
              <span aria-hidden="true">·</span>
              <span>{activeTestimonial.context}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Closing full-bleed CTA */}
      <section className="relative py-28 sm:py-36 overflow-hidden bg-[#031531]">
        <LuxuryImage
          src={HOME_CLOSING_IMAGE.src}
          alt={HOME_CLOSING_IMAGE.alt}
          fill
          className="h-full w-full"
          overlayClassName="bg-gradient-to-t from-[#031531]/88 via-[#051F47]/62 to-[#031531]/72"
        />
        <div className="relative z-10 mx-auto max-w-[960px] px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.22em] text-[#B68A5C]">
              Start a Conversation
            </p>
            <h2 className="mt-4 font-editorial text-[#FAF8F5] text-[clamp(2.25rem,4.4vw,3.85rem)] leading-[1.08]">
              Ready to plan your kitchen, wardrobe, or full home interior?
            </h2>
            <p className="mt-5 mx-auto max-w-xl text-[15px] sm:text-base text-[#E8ECF2]/85 leading-relaxed">
              Visit us at {BUSINESS.addressLine1}, {BUSINESS.addressLine2}, or reach out directly on WhatsApp or phone.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticAnchor
                href={buildWhatsAppConsultationUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FAF8F5] px-8 py-3.5 text-sm font-medium tracking-[0.04em] text-[#051F47] hover:bg-[#E8ECF2] whitespace-nowrap"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticAnchor>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 border border-[#D7DCE4]/55 px-8 py-3.5 text-sm font-medium tracking-[0.04em] text-[#FAF8F5] hover:bg-[#D7DCE4]/15 transition-colors whitespace-nowrap"
              >
                <span>Contact &amp; Directions</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
