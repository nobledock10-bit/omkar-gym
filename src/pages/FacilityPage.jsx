import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { AMENITIES, FACILITY_GALLERY } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import PageHeader from '../components/PageHeader';
import ArchitecturalFrame from '../components/ArchitecturalFrame';
import {
  ARCHITECTURAL_EASE,
  PageTransition,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function FacilityPage() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { openTrialModal } = useTrialModal();

  const isOpen = selectedIndex !== null;
  const activeItem = isOpen ? FACILITY_GALLERY[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + FACILITY_GALLERY.length) % FACILITY_GALLERY.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % FACILITY_GALLERY.length
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  return (
    <PageTransition>
      <PageHeader
        indexLabel="03 // THE FACILITY"
        title="Architectural Space."
        accentWord="Zero Clutter."
        subtitle="Raw concrete, warm oak accents, calibrated iron, and generous floor spacing at Shivdham Complex, Malad East. Click any photograph to inspect fullscreen."
      />

      {/* Asymmetric Bento Gallery */}
      <section className="bg-stoneCanvas py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
            <div>
              <p className="mono-label text-[#B84218]">STUDIO GALLERY</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
                Six Purpose-Built Zones
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted">
              CLICK PHOTO TO EXPAND · 01 — 06
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {FACILITY_GALLERY.map((item, idx) => (
              <StaggerItem
                key={item.id}
                className={`${item.spanClass} flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group flex h-full w-full flex-col border border-hairline bg-white text-left transition-colors duration-300 hover:border-ink/40"
                >
                  <div className="relative w-full flex-1">
                    <ArchitecturalFrame
                      src={item.image}
                      alt={item.alt}
                      aspectClass={item.aspectClass}
                      badge={`${item.index} // ${item.zone}`}
                      showArrow={false}
                      className="h-full border-0"
                    />
                    <span className="pointer-events-none absolute bottom-3.5 right-3.5 flex h-9 w-9 translate-y-2 items-center justify-center border border-white/25 bg-obsidian/85 text-stoneCanvas opacity-0 backdrop-blur-sm transition-all duration-500 ease-architectural group-hover:translate-y-0 group-hover:border-ember group-hover:bg-ember group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 border-t border-hairline p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-base font-extrabold uppercase tracking-tight text-ink group-hover:text-[#B84218] sm:text-lg">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-inkMuted">
                        {item.index}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-inkMuted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Amenities Checklist */}
      <section className="border-t border-obsidianBorder bg-obsidian py-20 text-stoneCanvas md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-obsidianBorder pb-10 md:flex-row md:items-end">
            <RevealBlock>
              <p className="mono-label flex items-center gap-2 text-ember">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                <span>STUDIO DETAILS</span>
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                Amenities & Standards
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <button
                type="button"
                onClick={() => openTrialModal({ contextNote: 'Facility Tour Request' })}
                className="inline-flex items-center gap-2 bg-ember px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-emberHover hover:text-white"
              >
                <span>Walk The Floor Free</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </RevealBlock>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((amenity) => (
              <StaggerItem key={amenity.title}>
                <div className="h-full border border-obsidianBorder bg-obsidianCard p-6 transition-colors duration-300 hover:border-ember/60 sm:p-7">
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-ember/40 bg-ember/10 text-ember">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold uppercase tracking-wide text-stoneCanvas">
                    {amenity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paperMuted">
                    {amenity.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isOpen && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[90] flex flex-col justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} fullscreen view`}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between pb-4 text-stoneCanvas"
            >
              <span className="mono-label text-paperMuted">
                {activeItem.index} / 0{FACILITY_GALLERY.length} ·{' '}
                <span className="text-ember">{activeItem.zone}</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-stoneCanvas transition-colors hover:border-ember hover:text-ember"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto flex w-full max-w-6xl items-center justify-center"
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-obsidian/80 text-stoneCanvas backdrop-blur-sm transition-colors hover:border-ember hover:bg-ember hover:text-obsidian sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-full border border-obsidianBorder bg-obsidianCard object-contain"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-obsidian/80 text-stoneCanvas backdrop-blur-sm transition-colors hover:border-ember hover:bg-ember hover:text-obsidian sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-5 w-full max-w-6xl border-t border-obsidianBorder pt-4 text-stoneCanvas"
            >
              <h3 className="font-display text-lg font-extrabold uppercase tracking-tight">
                {activeItem.title}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-paperMuted">
                {activeItem.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
