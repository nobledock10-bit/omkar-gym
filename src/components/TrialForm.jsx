import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import {
  buildWhatsAppTrialUrl,
  GYM_INFO,
  TRIAL_GOALS,
  TRIAL_SLOTS,
} from '../data/gymData';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

/**
 * Reusable Free Trial Booking Form used inside TrialModal and on /contact.
 */
export default function TrialForm({
  initialGoal = 'Strength',
  contextNote = '',
  compact = false,
  onSuccess,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    goal: initialGoal || TRIAL_GOALS[0],
    slot: TRIAL_SLOTS[0],
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialGoal && TRIAL_GOALS.includes(initialGoal)) {
      setForm((prev) => ({ ...prev, goal: initialGoal }));
    }
  }, [initialGoal]);

  const validate = () => {
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return false;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    if (onSuccess) onSuccess(form);
  };

  const handleWhatsAppDirect = () => {
    const url = buildWhatsAppTrialUrl({
      name: form.name.trim(),
      phone: form.phone.trim(),
      goal: form.goal,
      slot: form.slot,
      notes: contextNote,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setSubmitted(false);
    setError('');
    setForm({
      name: '',
      phone: '',
      goal: initialGoal || TRIAL_GOALS[0],
      slot: TRIAL_SLOTS[0],
    });
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
          className="border border-hairline bg-stoneCanvas p-6 text-ink sm:p-8"
        >
          <div className="flex h-12 w-12 items-center justify-center bg-ember/15 text-ember">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <p className="mono-label mt-5 text-inkMuted">REQUEST RECEIVED</p>
          <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight">
            Trial Slot Reserved
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-inkMuted">
            Thank you, <span className="font-medium text-ink">{form.name}</span>.
            Our coaching desk has logged your request for{' '}
            <span className="font-medium text-ink">{form.goal}</span> during{' '}
            <span className="font-medium text-ink">{form.slot}</span>. We’ll
            reach out on <span className="font-medium text-ink">{form.phone}</span>{' '}
            shortly.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppTrialUrl({
                name: form.name,
                phone: form.phone,
                goal: form.goal,
                slot: form.slot,
                notes: contextNote,
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-obsidian px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors hover:bg-ember hover:text-obsidian"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Confirm on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="border border-hairline bg-white px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
            >
              Book Another
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          noValidate
          className={compact ? 'space-y-4' : 'space-y-5'}
        >
          {contextNote && (
            <div className="inline-flex items-center gap-2 border border-hairline bg-stoneCanvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-inkMuted">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              <span>{contextNote}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={compact ? 'modal-trial-name' : 'page-trial-name'}
                className="mono-label mb-2 block text-inkMuted"
              >
                Full Name *
              </label>
              <input
                id={compact ? 'modal-trial-name' : 'page-trial-name'}
                type="text"
                required
                placeholder="e.g., Arjun Deshpande"
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  if (error) setError('');
                }}
                className="w-full border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-zinc-400 transition-colors focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={compact ? 'modal-trial-phone' : 'page-trial-phone'}
                className="mono-label mb-2 block text-inkMuted"
              >
                Phone Number *
              </label>
              <input
                id={compact ? 'modal-trial-phone' : 'page-trial-phone'}
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                value={form.phone}
                onChange={(e) => {
                  setForm({ ...form, phone: e.target.value });
                  if (error) setError('');
                }}
                className="w-full border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-zinc-400 transition-colors focus:border-ink focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="mono-label mb-2 block text-inkMuted">
              Primary Goal
            </span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TRIAL_GOALS.map((goal) => {
                const active = form.goal === goal;
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setForm({ ...form, goal })}
                    className={`border px-3 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.1em] transition-all duration-200 ${
                      active
                        ? 'border-ink bg-ink text-stoneCanvas'
                        : 'border-hairline bg-white text-inkMuted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {goal}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor={compact ? 'modal-trial-slot' : 'page-trial-slot'}
              className="mono-label mb-2 block text-inkMuted"
            >
              Preferred Slot
            </label>
            <select
              id={compact ? 'modal-trial-slot' : 'page-trial-slot'}
              value={form.slot}
              onChange={(e) => setForm({ ...form, slot: e.target.value })}
              className="w-full border border-hairline bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-ink focus:outline-none"
            >
              {TRIAL_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p
              role="alert"
              className="border-l-2 border-ember bg-ember/10 px-3 py-2 text-xs font-medium text-[#9F320D]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-ember px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition-colors duration-200 hover:bg-emberHover hover:text-white"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit Request</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppDirect}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-ink bg-white px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-obsidian hover:text-stoneCanvas"
            >
              <MessageCircle className="h-4 w-4 text-ember" />
              <span>Send on WhatsApp</span>
            </button>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-inkMuted">
            WhatsApp desk: {GYM_INFO.phoneDisplay} · Zero obligation free trial
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
