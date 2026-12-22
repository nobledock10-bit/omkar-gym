import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
} from 'lucide-react';
import {
  EXPERIENCE_BENTO,
  GYM_INFO,
  HERO_SLIDES,
  HOME_FAQS,
  METRICS_STRIP,
  TESTIMONIALS,
} from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import ArchitecturalFrame from '../components/ArchitecturalFrame';
import FaqAccordion from '../components/FaqAccordion';
import {
  ARCHITECTURAL_EASE,
  PageTransition,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const { openTrialModal } = useTrialModal();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageTransition>
      {/* 1. FULL-VIEWPORT ANIMATED HERO */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-obsidian text-stoneCanvas">
        {/* Auto-crossfading Ken Burns backgrounds */}
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[activeSlide].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.25, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[activeSlide].image}
              alt={HERO_SLIDES[activeSlide].alt}
              className="hero-ken-burns h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark Scrim + Subtle Architectural Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-black/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-obsidian/90" />

        {/* Centered Editorial Content */}
        <div className="relative z-10 mx-auto max-w-5xl px-5 pb-20 pt-28 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
            className="inline-flex items-center gap-2.5 border border-white/20 bg-black/35 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            <span className="mono-label text-[10px] text-stoneCanvas/90 sm:text-[11px]">
              {GYM_INFO.neighborhoodTag}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: ARCHITECTURAL_EASE }}
            className="mt-7 font-display text-[2.65rem] font-extrabold uppercase leading-[0.95] tracking-tightest text-stoneCanvas sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            DISCIPLINE BUILT
            <br />
            IN <span className="text-ember">IRON.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: ARCHITECTURAL_EASE }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stoneCanvas/85 sm:text-lg"
          >
            An architectural strength studio in Malad East built for serious
            training, calm focus, and measurable transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: ARCHITECTURAL_EASE }}
            className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => openTrialModal({ contextNote: 'Hero Free Trial' })}
              className="inline-flex w-full items-center justify-center gap-2 bg-ember px-7 py-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-obsidian transition-colors duration-200 hover:bg-emberHover hover:text-white sm:w-auto"
            >
              <span>Book Free Trial</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
            </button>

            <Link
              to="/programs"
              className="inline-flex w-full items-center justify-center gap-2 border border-white/35 bg-black/25 px-7 py-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-stoneCanvas backdrop-blur-sm transition-colors duration-200 hover:border-stoneCanvas hover:bg-stoneCanvas hover:text-obsidian sm:w-auto"
            >
              <span>Explore Programs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Minimal Slide Controls at Bottom */}
        <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <div className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stoneCanvas/75 sm:flex">
            <span>{HERO_SLIDES[activeSlide].indexLabel}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>EST. STRENGTH</span>
          </div>
          <div className="mx-auto flex items-center gap-2 sm:mx-0 md:mr-48">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`View slide ${idx + 1}: ${slide.indexLabel}`}
                onClick={() => setActiveSlide(idx)}
                className="group py-2"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    idx === activeSlide
                      ? 'w-10 bg-ember'
                      : 'w-5 bg-white/35 group-hover:bg-white/70'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL METRICS BAR */}
      <section className="border-b border-hairline bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {METRICS_STRIP.map((metric, idx) => (
              <RevealBlock
                key={metric.index}
                delay={idx * 0.06}
                y={12}
                className={`py-7 sm:py-8 ${
                  idx === 1 || idx === 3 ? 'sm:pl-8 lg:pl-8' : ''
                } ${idx === 0 || idx === 2 ? 'lg:pr-8' : ''} ${
                  idx === 2 ? 'lg:pl-8' : ''
                } ${
                  idx < 2 ? 'sm:border-b sm:border-hairline lg:border-b-0' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84218]">
                    {metric.index}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-ember" />
                </div>
                <p className="mt-2.5 font-display text-lg font-extrabold uppercase tracking-tight text-ink sm:text-xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-inkMuted sm:text-sm">
                  {metric.label}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE OMKAR STANDARD — EDITORIAL SPLIT SECTION */}
      <section className="bg-stoneCanvas py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="group lg:col-span-7">
              <ArchitecturalFrame
                src="/images/about-floor.jpg"
                alt="Architectural wide interior shot of Omkar Gym showing matte black iron zone, warm oak wall paneling, and raw concrete ceiling"
                aspectClass="aspect-[4/3]"
                badge="01 // SHIVDHAM COMPLEX"
                showArrow={false}
              />
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-5">
              <p className="mono-label flex items-center gap-2 text-[#B84218]">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                <span>01 // THE OMKAR STANDARD</span>
              </p>

              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                Quiet Focus.
                <br />
                Heavy Iron.
                <br />
                Real Coaching.
              </h2>

              <p className="mt-6 text-[15px] leading-relaxed text-inkMuted sm:text-base">
                Most neighborhood gyms chase flashing lights and overcrowded
                floors. Omkar Gym was built for the opposite: clean architectural
                light, calibrated matte-black iron, generous lifting clearance,
                and coaches who respect biomechanics as much as consistency.
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-inkMuted sm:text-base">
                Whether you are learning your first hinge or chasing a new
                deadlift benchmark before work in Malad East, every square foot
                here is designed to sharpen your focus.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-hairline pt-7">
                <div>
                  <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                    100%
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-inkMuted">
                    Form-First Floor Culture
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                    365
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-inkMuted">
                    Discipline-Driven Ethos
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/facility"
                  className="inline-flex items-center gap-2 bg-obsidian px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors duration-200 hover:bg-ember hover:text-obsidian"
                >
                  <span>Tour The Space</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openTrialModal({ contextNote: 'Philosophy Section' })}
                  className="inline-flex items-center gap-2 border border-hairline bg-white px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:border-ink"
                >
                  <span>Book Trial</span>
                </button>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE SHOWCASE — 3-CARD BENTO NAVIGATION STRIP */}
      <section className="border-y border-obsidianBorder bg-obsidian py-24 text-stoneCanvas md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-obsidianBorder pb-10 md:flex-row md:items-end">
            <RevealBlock>
              <p className="mono-label flex items-center gap-2 text-ember">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                <span>02 // EXPERIENCE</span>
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl">
                Built For Every Rep.
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <p className="max-w-md text-sm leading-relaxed text-paperMuted sm:text-[15px]">
                Navigate directly into our training methodologies, architectural
                zones, and coaching roster.
              </p>
            </RevealBlock>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {EXPERIENCE_BENTO.map((card) => (
              <StaggerItem key={card.id}>
                <Link
                  to={card.to}
                  className="group flex h-full flex-col border border-obsidianBorder bg-obsidianCard transition-colors duration-500 hover:border-ember/70"
                >
                  <ArchitecturalFrame
                    src={card.image}
                    alt={card.alt}
                    aspectClass="aspect-[4/3]"
                    imgClassName={card.id === 'trainers' ? 'object-top' : ''}
                    badge={card.index}
                    dark
                    className="border-0 border-b border-obsidianBorder"
                  />

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-stoneCanvas transition-colors group-hover:text-ember">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-paperMuted">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-obsidianBorder pt-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-stoneCanvas/90 group-hover:text-ember">
                        {card.cta}
                      </span>
                      <ArrowRight className="h-4 w-4 text-paperMuted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ember" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. MEMBER STORIES — TESTIMONIALS */}
      <section className="border-b border-hairline bg-stoneCanvas py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <RevealBlock>
              <p className="mono-label flex items-center gap-2 text-[#B84218]">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                <span>03 // MEMBER VOICES</span>
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Earned On The Floor.
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <p className="max-w-sm text-sm leading-relaxed text-inkMuted">
                Honest feedback from members training consistently in Dindoshi,
                Malad East.
              </p>
            </RevealBlock>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.id}>
                <article className="flex h-full flex-col justify-between border border-hairline bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-lg sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-5 w-5 text-ember" strokeWidth={1.75} />
                      <span className="border border-hairline bg-stoneCanvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                        {item.result}
                      </span>
                    </div>
                    <p className="mt-6 text-[15px] leading-relaxed text-ink">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-8 border-t border-hairline pt-5">
                    <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                      {item.name}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-inkMuted">
                      {item.role}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. INTERACTIVE FAQS SECTION */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label flex items-center gap-2 text-[#B84218]">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  <span>04 // QUESTIONS</span>
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-tight text-ink sm:text-4xl">
                  Before You Step
                  <br />
                  On The Floor.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-inkMuted">
                  Straight answers on free trials, timings, beginner support,
                  personal training, membership freezes, and parking at Shivdham
                  Complex.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={GYM_INFO.whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors hover:bg-ember hover:text-obsidian"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={GYM_INFO.callHref}
                    className="inline-flex items-center gap-2 border border-hairline bg-stoneCanvas px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                  >
                    <Phone className="h-4 w-4 text-ember" />
                    <span>Call Us</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 7. LOCATION & LIVE MAP BAND */}
      <section className="relative overflow-hidden border-t border-obsidianBorder bg-obsidian py-24 text-stoneCanvas md:py-28">
        <div className="editorial-grid-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <p className="mono-label flex items-center gap-2 text-ember">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                <span>05 // VISIT THE STUDIO</span>
              </p>

              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Dindoshi, Malad East.
              </h2>

              <div className="mt-7 space-y-5 border-t border-obsidianBorder pt-7">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-ember" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paperMuted">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stoneCanvas">
                      {GYM_INFO.addressLine1}
                      <br />
                      {GYM_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-ember" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paperMuted">
                      Hours
                    </p>
                    <p className="mt-1 text-sm text-stoneCanvas">
                      {GYM_INFO.timings.weekdays}
                    </p>
                    <p className="text-sm text-paperMuted">
                      {GYM_INFO.timings.sunday}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={GYM_INFO.liveMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 bg-obsidianCard px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors hover:border-ember hover:text-ember"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open Live Map</span>
                </a>
                <button
                  type="button"
                  onClick={() => openTrialModal({ contextNote: 'Location Banner' })}
                  className="inline-flex items-center gap-2 bg-ember px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-emberHover hover:text-white"
                >
                  <span>Book Free Trial</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-7">
              <div className="relative overflow-hidden border border-obsidianBorder bg-obsidianCard">
                <iframe
                  title="Omkar Gym Live Location Map — Malad East, Mumbai"
                  src={GYM_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="map-editorial-filter h-[340px] w-full border-0 sm:h-[400px]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-obsidianBorder bg-obsidianCard px-5 py-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paperMuted">
                    NEAR PRAYAG HEIGHTS · SHIVDHAM COMPLEX
                  </span>
                  <a
                    href={GYM_INFO.liveMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ember hover:underline"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
