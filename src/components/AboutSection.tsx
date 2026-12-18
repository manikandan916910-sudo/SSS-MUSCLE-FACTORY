import { ABOUT_PILLARS } from '../data/gymData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-neutral-800 bg-[#080809] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Mission Copy + Balanced Image */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                Who We Are
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
                ABOUT <span className="text-[#DC2626]">SSS MUSCLE FACTORY</span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                SSS MUSCLE FACTORY is a fitness center dedicated to helping individuals achieve
                their fitness goals. We provide a motivating environment, modern workout
                equipment, and professional guidance to support a healthy and active lifestyle.
              </p>
            </div>

            <div className="relative flex-1 min-h-[280px] lg:min-h-[340px] overflow-hidden rounded border border-neutral-800 bg-[#111113]">
              <SafeImage
                src="/src/assets/images/gym_weights_equipment_1797593334089.jpg"
                alt="Calibrated barbells and dumbbell racks at SSS MUSCLE FACTORY"
                className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080809]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[#FACC15]">
                  Guindy Strength Floor · Inspected Daily
                </p>
                <p className="mt-1 text-sm text-neutral-200">
                  Calibrated Olympic plates, solid steel benches, and structured lifting zones.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Numbered Pillars with Hairline Dividers */}
          <div className="lg:col-span-6 flex flex-col justify-center rounded border border-neutral-800 bg-[#0D0D10] p-6 sm:p-10">
            <div className="divide-y divide-neutral-800">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl font-extrabold text-[#DC2626] tabular-nums shrink-0">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-neutral-300 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
