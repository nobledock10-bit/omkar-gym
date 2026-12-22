import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { GYM_INFO, NAV_LINKS } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import BrandMark from './BrandMark';

export default function Footer() {
  const { openTrialModal } = useTrialModal();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-obsidianBorder bg-obsidian pb-24 text-stoneCanvas md:pb-12">
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:px-10">
        {/* Top Row: Brand statement + primary CTA */}
        <div className="flex flex-col justify-between gap-10 border-b border-obsidianBorder pb-14 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <BrandMark light showSub />
            <h2 className="mt-8 font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              DISCIPLINE BUILT IN <span className="text-ember">IRON.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paperMuted sm:text-base">
              An architectural strength and conditioning studio inside Shivdham
              Complex, Dindoshi, Malad East—engineered for focused training,
              clean mechanics, and measurable progress.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openTrialModal({ contextNote: 'Footer CTA' })}
              className="inline-flex items-center gap-2 bg-ember px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition-colors duration-200 hover:bg-emberHover hover:text-white"
            >
              <span>Book Free Trial</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={GYM_INFO.liveMapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-obsidianBorder bg-obsidianCard px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors duration-200 hover:border-ember hover:text-ember"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Live Map</span>
            </a>
          </div>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-obsidianBorder py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Navigation */}
          <div>
            <p className="mono-label text-paperMuted">01 // NAVIGATION</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-2 text-sm text-stoneCanvas/85 transition-colors hover:text-ember"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <p className="mono-label text-paperMuted">02 // DIRECT ACCESS</p>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={GYM_INFO.callHref}
                  className="inline-flex items-center gap-2.5 text-stoneCanvas/90 transition-colors hover:text-ember"
                >
                  <Phone className="h-4 w-4 shrink-0 text-ember" />
                  <span>{GYM_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={GYM_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-stoneCanvas/90 transition-colors hover:text-ember"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-ember" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={GYM_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 break-all text-stoneCanvas/90 transition-colors hover:text-ember"
                >
                  <Mail className="h-4 w-4 shrink-0 text-ember" />
                  <span>{GYM_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Address & Timings */}
          <div>
            <p className="mono-label text-paperMuted">03 // STUDIO & HOURS</p>
            <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-stoneCanvas/85">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-ember" />
              <span>{GYM_INFO.fullAddress}</span>
            </p>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-paperMuted">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-ember" />
              <div>
                <p className="text-stoneCanvas/85">{GYM_INFO.timings.weekdays}</p>
                <p className="mt-0.5">{GYM_INFO.timings.sunday}</p>
              </div>
            </div>
          </div>

          {/* Social & Direct Buttons */}
          <div>
            <p className="mono-label text-paperMuted">04 // CONNECT</p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={GYM_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border border-obsidianBorder bg-obsidianCard px-4 py-3 text-xs font-medium text-stoneCanvas transition-colors duration-200 hover:border-ember"
              >
                <span className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-ember" />
                  <span>Instagram · {GYM_INFO.instagramHandle}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-paperMuted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" />
              </a>

              <a
                href={GYM_INFO.emailHref}
                className="group flex items-center justify-between border border-obsidianBorder bg-obsidianCard px-4 py-3 text-xs font-medium text-stoneCanvas transition-colors duration-200 hover:border-ember"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-ember" />
                  <span>Gmail · Direct Mail</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-paperMuted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" />
              </a>

              <a
                href={GYM_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border border-obsidianBorder bg-obsidianCard px-4 py-3 text-xs font-medium text-stoneCanvas transition-colors duration-200 hover:border-ember"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-ember" />
                  <span>LinkedIn · {GYM_INFO.linkedinLabel}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-paperMuted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-3 pt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-paperMuted sm:flex-row sm:items-center">
          <p>© {year} {GYM_INFO.brandName}. ALL RIGHTS RESERVED.</p>
          <p>DINDOSHI · MALAD EAST · MUMBAI 400097</p>
        </div>
      </div>
    </footer>
  );
}
