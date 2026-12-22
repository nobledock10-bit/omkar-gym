import { CalendarCheck, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';

/**
 * 1) Desktop floating bottom-right minimal pill/icon action stack (WhatsApp + Call).
 * 2) Mobile (< 768px) Sticky Bottom Action Bar with Call, WhatsApp, Live Map, and Free Trial.
 */
export default function FloatingActions() {
  const { openTrialModal } = useTrialModal();

  return (
    <>
      {/* Desktop Floating Action Stack */}
      <div className="fixed bottom-5 right-5 z-40 hidden flex-row items-center gap-2 md:flex">
        <a
          href={GYM_INFO.callHref}
          aria-label={`Call Omkar Gym on ${GYM_INFO.phoneDisplay}`}
          title={`Call ${GYM_INFO.phoneDisplay}`}
          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-ink shadow-lg backdrop-blur-md transition-all duration-300 hover:border-ink hover:bg-obsidian hover:text-stoneCanvas"
        >
          <Phone className="h-4 w-4 text-ember" />
        </a>

        <a
          href={GYM_INFO.whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Omkar Gym on WhatsApp"
          className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-obsidian px-4 text-stoneCanvas shadow-xl transition-all duration-300 hover:bg-ember hover:text-obsidian"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75 group-hover:bg-obsidian" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember group-hover:bg-obsidian" />
          </span>
          <MessageCircle className="h-4 w-4" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar (< 768px) */}
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-zinc-200 bg-white/95 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <a
          href={GYM_INFO.callHref}
          className="flex flex-col items-center justify-center gap-1 border-r border-zinc-200 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-ink active:bg-stoneCanvas"
        >
          <Phone className="h-4 w-4 text-ink" />
          <span>Call</span>
        </a>

        <a
          href={GYM_INFO.whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 border-r border-zinc-200 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-ink active:bg-stoneCanvas"
        >
          <MessageCircle className="h-4 w-4 text-ink" />
          <span>WhatsApp</span>
        </a>

        <a
          href={GYM_INFO.liveMapUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 border-r border-zinc-200 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-ink active:bg-stoneCanvas"
        >
          <MapPin className="h-4 w-4 text-ink" />
          <span>Live Map</span>
        </a>

        <button
          type="button"
          onClick={() => openTrialModal({ contextNote: 'Mobile Bottom Bar' })}
          className="flex flex-col items-center justify-center gap-1 bg-ember py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-obsidian active:bg-emberHover active:text-white"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Free Trial</span>
        </button>
      </div>
    </>
  );
}
