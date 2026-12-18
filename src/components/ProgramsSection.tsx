import { ArrowUpRight } from 'lucide-react';
import { TRAINING_PROGRAMS, TrainingProgram } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface ProgramsSectionProps {
  onExploreProgram: (program: TrainingProgram) => void;
}

export function ProgramsSection({ onExploreProgram }: ProgramsSectionProps) {
  return (
    <section id="programs" className="border-b border-neutral-800 bg-[#080809] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FACC15]">
              Structured Disciplines
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              TRAINING <span className="text-[#DC2626]">PROGRAMS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-neutral-300 leading-relaxed">
            Six focused training disciplines designed to build raw strength, endurance, lean
            muscle, and measurable athletic progress.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TRAINING_PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col overflow-hidden rounded border border-neutral-800 bg-[#101013] transition-colors duration-200 hover:border-neutral-700"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16161A]">
                <SafeImage
                  src={program.image}
                  alt={program.title}
                  className={`h-full w-full object-cover ${
                    program.imagePosition || 'object-center'
                  } transition-transform duration-300 group-hover:scale-[1.04]`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101013] via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                    <span className="font-display text-sm font-bold text-[#FACC15] tabular-nums">
                      {program.index}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{program.schedule}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {program.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                    {program.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800/80">
                  <button
                    type="button"
                    onClick={() => onExploreProgram(program)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FACC15] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-4 w-4 text-[#DC2626] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
