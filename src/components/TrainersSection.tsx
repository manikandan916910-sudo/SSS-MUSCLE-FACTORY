import { TRAINERS, TrainerProfile } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface TrainersSectionProps {
  onBookTrainer: (trainer: TrainerProfile) => void;
}

export function TrainersSection({ onBookTrainer }: TrainersSectionProps) {
  return (
    <section id="trainers" className="border-b border-neutral-800 bg-[#0B0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FACC15]">
            Coaching Team
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
            EXPERT <span className="text-[#DC2626]">TRAINERS</span>
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            Dedicated strength and conditioning specialists committed to safe biomechanics,
            consistent accountability, and real results.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="group flex flex-col overflow-hidden rounded border border-neutral-800 bg-[#111114] transition-colors duration-200 hover:border-neutral-700"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#17171B]">
                <SafeImage
                  src={trainer.photo}
                  alt={`${trainer.name} — ${trainer.specialization}`}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-400">
                    <span className="text-[#FACC15]">{trainer.specialization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{trainer.experience}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {trainer.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-neutral-400">
                    {trainer.certifications}
                  </p>

                  <p className="mt-3 text-sm text-neutral-300 leading-relaxed">{trainer.bio}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => onBookTrainer(trainer)}
                    className="w-full py-2.5 px-4 text-sm font-semibold rounded border border-neutral-700 bg-[#17171C] text-white hover:border-[#DC2626] hover:bg-[#DC2626] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    Book Floor Assessment
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
