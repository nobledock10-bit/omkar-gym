import { ArrowUpRight, Calendar, Check, Clock } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import PageHeader from '../components/PageHeader';
import ArchitecturalFrame from '../components/ArchitecturalFrame';
import { PageTransition, RevealBlock } from '../components/MotionPrimitives';

export default function ProgramsPage() {
  const { openTrialModal } = useTrialModal();

  const mapProgramGoal = (id) => {
    if (id === 'functional-conditioning') return 'General Fitness';
    if (id === 'body-recomposition') return 'Fat Loss';
    if (id === 'personal-coaching') return 'Strength';
    return 'Muscle Gain';
  };

  return (
    <PageTransition>
      <PageHeader
        indexLabel="02 // TRAINING PROGRAMS"
        title="Disciplines Built For"
        accentWord="Progress."
        subtitle="Four focused training tracks grounded in biomechanics, progressive overload, and coaching accountability—tailored for real schedules in Malad East."
      />

      <section className="bg-stoneCanvas py-20 md:py-28">
        <div className="mx-auto max-w-7xl divide-y divide-hairline px-5 sm:px-8 lg:px-10">
          {PROGRAMS.map((program, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={program.id}
                className={`grid grid-cols-1 items-center gap-10 py-16 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-16 lg:py-24`}
              >
                {/* Image Column */}
                <RevealBlock
                  className={`group lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ArchitecturalFrame
                    src={program.image}
                    alt={program.alt}
                    aspectClass="aspect-[4/3]"
                    badge={`${program.index} // ${program.category}`}
                    showArrow={false}
                  />
                </RevealBlock>

                {/* Editorial Details Column */}
                <RevealBlock
                  delay={0.08}
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted">
                    <span className="inline-flex items-center gap-1.5 text-[#B84218]">
                      <Clock className="h-3.5 w-3.5" />
                      {program.duration}
                    </span>
                    <span aria-hidden="true" className="text-zinc-300">
                      /
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-ember" />
                      {program.frequency}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-tight text-ink sm:text-4xl">
                    {program.title}
                  </h2>

                  <p className="mt-2 font-medium text-ink">{program.subtitle}</p>

                  <p className="mt-4 text-[15px] leading-relaxed text-inkMuted">
                    {program.description}
                  </p>

                  {/* Target Audience Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {program.audience.map((tag) => (
                      <span
                        key={tag}
                        className="border border-hairline bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Breakdown Checklist */}
                  <ul className="mt-7 space-y-2.5 border-t border-hairline pt-6">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-inkMuted"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() =>
                        openTrialModal({
                          goal: mapProgramGoal(program.id),
                          contextNote: `Program: ${program.title}`,
                        })
                      }
                      className="inline-flex items-center gap-2 bg-obsidian px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors duration-200 hover:bg-ember hover:text-obsidian"
                    >
                      <span>Book Free Trial</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </RevealBlock>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="border-t border-hairline bg-white py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div className="max-w-xl">
            <p className="mono-label text-[#B84218]">NOT SURE WHERE TO START?</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              Let A Coach Map Your First 8 Weeks.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-inkMuted">
              Come in for a complimentary trial session—we’ll assess your
              baseline mobility, discuss goals, and recommend the right track.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openTrialModal({ contextNote: 'Programs Consultation Trial' })
            }
            className="inline-flex shrink-0 items-center gap-2 bg-ember px-7 py-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-emberHover hover:text-white"
          >
            <span>Claim Free Trial</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </PageTransition>
  );
}
