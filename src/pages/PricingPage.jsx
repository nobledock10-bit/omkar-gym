import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_FAQS, PRICING_PLANS } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import PageHeader from '../components/PageHeader';
import FaqAccordion from '../components/FaqAccordion';
import {
  PageTransition,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function PricingPage() {
  const { openTrialModal } = useTrialModal();

  return (
    <PageTransition>
      <PageHeader
        indexLabel="05 // MEMBERSHIPS"
        title="Transparent"
        accentWord="Pricing."
        subtitle="Simple INR membership tiers with zero hidden card fees. Try the entire studio free before choosing your plan."
      />

      {/* Pricing Cards */}
      <section className="bg-stoneCanvas py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <StaggerGrid className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => {
              const featured = plan.highlighted;
              return (
                <StaggerItem key={plan.id} className="flex">
                  <div
                    className={`flex w-full flex-col justify-between border p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-9 ${
                      featured
                        ? 'border-obsidian bg-obsidian text-stoneCanvas'
                        : 'border-hairline bg-white text-ink hover:border-ink/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                            featured ? 'text-paperMuted' : 'text-inkMuted'
                          }`}
                        >
                          {plan.index} // PLAN
                        </span>

                        {plan.badge && (
                          <span
                            className={`px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] ${
                              featured
                                ? 'bg-ember text-obsidian'
                                : 'border border-hairline bg-stoneCanvas text-ink'
                            }`}
                          >
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                        {plan.name}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          featured ? 'text-paperMuted' : 'text-inkMuted'
                        }`}
                      >
                        {plan.subtitle}
                      </p>

                      {/* Price Display */}
                      <div
                        className={`mt-7 border-y py-6 ${
                          featured ? 'border-obsidianBorder' : 'border-hairline'
                        }`}
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                            {plan.price}
                          </span>
                          <span
                            className={`font-mono text-xs uppercase tracking-[0.1em] ${
                              featured ? 'text-paperMuted' : 'text-inkMuted'
                            }`}
                          >
                            {plan.period}
                          </span>
                        </div>
                        <p
                          className={`mt-2 font-mono text-[10px] uppercase tracking-[0.1em] ${
                            featured ? 'text-ember' : 'text-[#B84218]'
                          }`}
                        >
                          {plan.effectiveRate}
                        </p>
                      </div>

                      {/* Feature Checklist */}
                      <ul className="mt-7 space-y-3.5">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-3 text-sm ${
                              featured ? 'text-stoneCanvas/90' : 'text-inkMuted'
                            }`}
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openTrialModal({
                          contextNote: `Membership Interest: ${plan.name} (${plan.price})`,
                        })
                      }
                      className={`mt-9 inline-flex w-full items-center justify-center gap-2 px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                        featured
                          ? 'bg-ember text-obsidian hover:bg-emberHover hover:text-white'
                          : 'bg-obsidian text-stoneCanvas hover:bg-ember hover:text-obsidian'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <RevealBlock delay={0.12}>
            <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted">
              Rates shown in INR (₹) · Customizable 1-on-1 Personal Training packs available in-studio
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Mini Pricing FAQ */}
      <section className="border-t border-hairline bg-white py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <RevealBlock className="mb-10">
            <p className="mono-label flex items-center gap-2 text-[#B84218]">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              <span>MEMBERSHIP FAQ</span>
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              Good To Know Before Joining.
            </h2>
          </RevealBlock>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>
    </PageTransition>
  );
}
