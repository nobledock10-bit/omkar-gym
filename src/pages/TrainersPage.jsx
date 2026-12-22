import { ArrowUpRight, Award } from 'lucide-react';
import { TRAINERS } from '../data/gymData';
import { useTrialModal } from '../context/TrialModalContext';
import PageHeader from '../components/PageHeader';
import ArchitecturalFrame from '../components/ArchitecturalFrame';
import {
  PageTransition,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function TrainersPage() {
  const { openTrialModal } = useTrialModal();

  return (
    <PageTransition>
      <PageHeader
        indexLabel="04 // COACHING ROSTER"
        title="Guided By"
        accentWord="Craft."
        subtitle="No hype-driven shouting. Our coaches bring structured biomechanics, patient precision, and honest accountability to every training block."
      />

      <section className="bg-stoneCanvas py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TRAINERS.map((trainer) => (
              <StaggerItem key={trainer.id}>
                <article className="group flex h-full flex-col border border-hairline bg-white transition-colors duration-300 hover:border-ink/40">
                  <ArchitecturalFrame
                    src={trainer.image}
                    alt={trainer.alt}
                    aspectClass="aspect-[3/4]"
                    imgClassName="object-top"
                    badge={`${trainer.index} // ${trainer.experience}`}
                    showArrow={false}
                    className="border-0 border-b border-hairline"
                  />

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="mono-label text-[#B84218]">{trainer.role}</p>
                      <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                        {trainer.name}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-inkMuted">
                        {trainer.bio}
                      </p>

                      {/* Specializations */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {trainer.specializations.map((spec) => (
                          <span
                            key={spec}
                            className="border border-hairline bg-stoneCanvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>

                      {/* Certifications */}
                      <ul className="mt-6 space-y-2 border-t border-hairline pt-5">
                        {trainer.certifications.map((cert) => (
                          <li
                            key={cert}
                            className="flex items-start gap-2.5 text-xs text-inkMuted"
                          >
                            <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
                            <span>{cert}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openTrialModal({
                          goal: 'Strength',
                          contextNote: `1-on-1 Session with ${trainer.name}`,
                        })
                      }
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-obsidian px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-stoneCanvas transition-colors duration-200 hover:bg-ember hover:text-obsidian"
                    >
                      <span>Book 1-on-1 Session</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Coaching Standard Note */}
      <section className="border-t border-hairline bg-white py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="mono-label text-[#B84218]">PRIVATE COACHING PHILOSOPHY</p>
          <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
            Every New Member Starts With A Movement Screen.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-inkMuted">
            Before loading the barbell, we check ankle mobility, hip hinge
            control, shoulder stability, and injury history—so your training
            builds durable strength rather than fatigue.
          </p>
          <button
            type="button"
            onClick={() =>
              openTrialModal({ contextNote: 'Complimentary Coach Consultation' })
            }
            className="mt-8 inline-flex items-center gap-2 bg-ember px-7 py-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-emberHover hover:text-white"
          >
            <span>Book Free Assessment</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </PageTransition>
  );
}
