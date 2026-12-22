import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

export default function FaqAccordion({ items, dark = false }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={`border-t ${dark ? 'border-obsidianBorder' : 'border-hairline'}`}
    >
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`border-b ${
              dark ? 'border-obsidianBorder' : 'border-hairline'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors sm:py-6"
            >
              <span className="flex items-baseline gap-4">
                <span
                  className={`font-mono text-[11px] tracking-[0.12em] ${
                    isOpen
                      ? 'text-ember'
                      : dark
                      ? 'text-paperMuted'
                      : 'text-inkMuted'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span
                  className={`font-display text-sm font-bold uppercase tracking-wide sm:text-base ${
                    dark
                      ? 'text-stoneCanvas group-hover:text-ember'
                      : 'text-ink group-hover:text-[#B84218]'
                  } transition-colors`}
                >
                  {item.question}
                </span>
              </span>

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                  isOpen
                    ? 'border-ember bg-ember text-obsidian'
                    : dark
                    ? 'border-obsidianBorder text-stoneCanvas group-hover:border-ember'
                    : 'border-hairline text-ink group-hover:border-ink'
                }`}
              >
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  className="overflow-hidden"
                >
                  <p
                    className={`pb-6 pl-9 pr-4 text-sm leading-relaxed sm:pr-12 sm:text-[15px] ${
                      dark ? 'text-paperMuted' : 'text-inkMuted'
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
