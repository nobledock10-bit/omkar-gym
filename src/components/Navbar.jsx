import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { GYM_INFO, NAV_LINKS } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import BrandMark from './BrandMark';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openTrialModal } = useTrialModal();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const overDark = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-zinc-200 bg-white/90 backdrop-blur-md'
            : 'border-b border-white/10 bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="OMKAR GYM Home"
            className="shrink-0 focus-visible:outline-ember"
          >
            <BrandMark light={overDark} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? overDark
                        ? 'text-stoneCanvas'
                        : 'text-ink'
                      : overDark
                      ? 'text-stoneCanvas/75 hover:text-stoneCanvas'
                      : 'text-inkMuted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-ember"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={GYM_INFO.callHref}
              className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                overDark
                  ? 'text-stoneCanvas/85 hover:text-ember'
                  : 'text-inkMuted hover:text-ink'
              }`}
              aria-label={`Call Omkar Gym at ${GYM_INFO.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{GYM_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => openTrialModal({ contextNote: 'Navbar CTA' })}
              className="inline-flex items-center gap-2 bg-ember px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-obsidian transition-colors duration-200 hover:bg-emberHover hover:text-white"
            >
              <span>Book Free Trial</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => openTrialModal({ contextNote: 'Mobile Header CTA' })}
              className="hidden bg-ember px-3.5 py-2 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-obsidian sm:inline-flex"
            >
              Free Trial
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                overDark
                  ? 'border-white/25 text-stoneCanvas hover:border-ember'
                  : 'border-hairline text-ink hover:border-ink'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Mobile Slide-Out Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-obsidian px-7 py-6 text-stoneCanvas"
            >
              <div>
                <div className="flex items-center justify-between border-b border-obsidianBorder pb-5">
                  <BrandMark light showSub />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-obsidianBorder text-stoneCanvas hover:border-ember"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="mt-8 flex flex-col">
                  {NAV_LINKS.map((link, idx) => {
                    const isActive =
                      link.path === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(link.path);
                    return (
                      <motion.div
                        key={link.path}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.05 + idx * 0.045,
                          duration: 0.35,
                          ease: ARCHITECTURAL_EASE,
                        }}
                      >
                        <Link
                          to={link.path}
                          onClick={() => setMobileOpen(false)}
                          className={`group flex items-baseline justify-between border-b border-obsidianBorder py-4 transition-colors ${
                            isActive ? 'text-ember' : 'text-stoneCanvas hover:text-ember'
                          }`}
                        >
                          <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
                            {link.label}
                          </span>
                          <span className="font-mono text-[11px] text-paperMuted group-hover:text-ember">
                            0{idx + 1}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-obsidianBorder pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openTrialModal({ contextNote: 'Mobile Drawer CTA' });
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-ember px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-emberHover hover:text-white"
                >
                  <span>Book Free Trial</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={GYM_INFO.callHref}
                    className="flex flex-col items-center gap-1.5 border border-obsidianBorder bg-obsidianCard py-3 font-mono text-[10px] uppercase tracking-wider text-stoneCanvas hover:border-ember"
                  >
                    <Phone className="h-4 w-4 text-ember" />
                    Call
                  </a>
                  <a
                    href={GYM_INFO.whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center gap-1.5 border border-obsidianBorder bg-obsidianCard py-3 font-mono text-[10px] uppercase tracking-wider text-stoneCanvas hover:border-ember"
                  >
                    <MessageCircle className="h-4 w-4 text-ember" />
                    WhatsApp
                  </a>
                  <a
                    href={GYM_INFO.liveMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center gap-1.5 border border-obsidianBorder bg-obsidianCard py-3 font-mono text-[10px] uppercase tracking-wider text-stoneCanvas hover:border-ember"
                  >
                    <MapPin className="h-4 w-4 text-ember" />
                    Map
                  </a>
                </div>

                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-paperMuted">
                  {GYM_INFO.timings.weekdays} · {GYM_INFO.timings.sunday}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
