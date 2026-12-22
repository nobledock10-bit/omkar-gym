import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useTrialModal } from '../context/TrialModalContext';
import { GYM_INFO } from '../data/gymData';
import TrialForm from './TrialForm';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

export default function TrialModal() {
  const { isOpen, prefill, closeTrialModal } = useTrialModal();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') closeTrialModal();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeTrialModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeTrialModal}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trial-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.38, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-hairline bg-white p-6 shadow-2xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <p className="mono-label flex items-center gap-2 text-[#B84218]">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  <span>{GYM_INFO.brandName} · FREE PASS</span>
                </p>
                <h2
                  id="trial-modal-title"
                  className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl"
                >
                  Book Your Free Trial
                </h2>
                <p className="mt-1.5 text-sm text-inkMuted">
                  Experience the floor, meet our coaches, and get a guided session
                  at Shivdham Complex, Malad East.
                </p>
              </div>

              <button
                type="button"
                onClick={closeTrialModal}
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink transition-colors hover:border-ink hover:bg-ink hover:text-stoneCanvas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="pt-6">
              <TrialForm
                compact
                initialGoal={prefill.goal}
                contextNote={prefill.contextNote}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
