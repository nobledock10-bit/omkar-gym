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
import { GYM_INFO } from '../data/gymData';
import PageHeader from '../components/PageHeader';
import TrialForm from '../components/TrialForm';
import { PageTransition, RevealBlock } from '../components/MotionPrimitives';

const DIRECT_CARDS = [
  {
    id: 'call',
    label: 'CALL DESK',
    value: GYM_INFO.phoneDisplay,
    sub: 'Tap to call directly during studio hours',
    href: GYM_INFO.callHref,
    icon: Phone,
    external: false,
  },
  {
    id: 'whatsapp',
    label: 'WHATSAPP',
    value: 'Message Omkar Gym',
    sub: 'Fastest way to confirm a Free Trial slot',
    href: GYM_INFO.whatsappLink,
    icon: MessageCircle,
    external: true,
  },
  {
    id: 'map',
    label: 'LIVE MAP & DIRECTIONS',
    value: 'Shivdham Complex, Malad East',
    sub: GYM_INFO.addressLine1,
    href: GYM_INFO.liveMapUrl,
    icon: MapPin,
    external: true,
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: GYM_INFO.instagramHandle,
    sub: 'Floor updates, lifts & training culture',
    href: GYM_INFO.instagramUrl,
    icon: Instagram,
    external: true,
  },
  {
    id: 'gmail',
    label: 'GMAIL / EMAIL',
    value: GYM_INFO.email,
    sub: 'Partnerships, coaching & general inquiries',
    href: GYM_INFO.emailHref,
    icon: Mail,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: GYM_INFO.linkedinLabel,
    sub: 'Connect professionally with the founder',
    href: GYM_INFO.linkedinUrl,
    icon: Linkedin,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader
        indexLabel="06 // CONTACT & BOOKING"
        title="Book Your"
        accentWord="Free Trial."
        subtitle="Visit us at Shivdham Complex, Dindoshi, Malad East—or send a quick message on WhatsApp, call directly, or reserve your slot below."
      />

      {/* 2-Column Conversion Layout */}
      <section className="bg-stoneCanvas py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Full Free Trial Form */}
            <RevealBlock className="lg:col-span-7">
              <div className="border border-hairline bg-white p-6 sm:p-10">
                <p className="mono-label flex items-center gap-2 text-[#B84218]">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  <span>TRIAL RESERVATION FORM</span>
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
                  Claim A Complimentary Session
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                  Submit your details for an immediate callback, or send your
                  slot straight to our WhatsApp desk in one tap.
                </p>

                <div className="mt-8">
                  <TrialForm initialGoal="Strength" />
                </div>

                {/* Timings strip */}
                <div className="mt-8 flex flex-wrap items-start gap-3 border-t border-hairline pt-6 text-sm text-inkMuted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                      Operating Hours
                    </p>
                    <p className="mt-1">
                      {GYM_INFO.timings.weekdays} · {GYM_INFO.timings.sunday}
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Right: Direct Action Cards */}
            <RevealBlock delay={0.1} className="lg:col-span-5">
              <p className="mono-label mb-4 text-inkMuted">
                DIRECT CHANNELS & SOCIALS
              </p>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {DIRECT_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <a
                      key={card.id}
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noreferrer' : undefined}
                      className="group flex items-start justify-between gap-4 border border-hairline bg-white p-5 transition-all duration-200 hover:border-ink hover:shadow-md"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-stoneCanvas text-ember transition-colors group-hover:border-obsidian group-hover:bg-obsidian">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-inkMuted">
                            {card.label}
                          </p>
                          <p className="mt-1 break-all font-display text-sm font-bold text-ink group-hover:text-[#B84218]">
                            {card.value}
                          </p>
                          <p className="mt-0.5 text-xs text-inkMuted">
                            {card.sub}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-inkMuted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" />
                    </a>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Full-Width Interactive Live Google Map */}
      <section className="border-t border-obsidianBorder bg-obsidian text-stoneCanvas">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mono-label flex items-center gap-2 text-ember">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                <span>LIVE PIN · MALAD EAST</span>
              </p>
              <p className="mt-2 max-w-2xl text-sm text-stoneCanvas/90 sm:text-base">
                {GYM_INFO.fullAddress}
              </p>
            </div>
            <a
              href={GYM_INFO.liveMapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 bg-ember px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-emberHover hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Live Map</span>
            </a>
          </div>
        </div>

        <div className="w-full border-t border-obsidianBorder">
          <iframe
            title="Omkar Gym Malad East Interactive Google Map"
            src={GYM_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-editorial-filter block h-[380px] w-full border-0 sm:h-[460px]"
          />
        </div>
      </section>
    </PageTransition>
  );
}
