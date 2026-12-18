import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onJoinClick: () => void;
  onExplorePrograms: () => void;
}

const FACILITY_METRICS = [
  { label: 'Training Floor', value: '12,000 sq. ft.' },
  { label: 'Daily Hours', value: '5:30 AM – 10:30 PM' },
  { label: 'Student Renewal', value: '₹500 / Month' },
  { label: 'Coaching Standard', value: 'Certified Floor Staff' },
];

export function HeroSection({ onJoinClick, onExplorePrograms }: HeroSectionProps) {
  return (
    <section id="home" className="relative w-full overflow-hidden border-b border-neutral-800 bg-[#080809]">
      {/* Full-bleed background visual with measured dark scrim */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
        <SafeImage
          src="/src/assets/images/hero_gym_interior_1797593333157.jpg"
          alt="SSS MUSCLE FACTORY main strength and conditioning training arena"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080809] via-[#080809]/85 to-[#080809]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-[#FACC15] mb-4">
              SSS MUSCLE FACTORY
            </p>

            <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-extrabold uppercase leading-[0.96] tracking-tight text-white [text-wrap:balance]">
              BUILD YOUR BODY,{' '}
              <span className="text-[#DC2626]">BUILD YOUR CONFIDENCE.</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg sm:text-xl font-medium text-neutral-200 leading-relaxed">
              Transform Your Body. Transform Your Life.
            </p>

            <p className="mt-3 max-w-xl text-sm sm:text-base text-neutral-300 leading-relaxed">
              Calibrated Olympic racks, commercial conditioning turf, and dedicated coaches
              built to turn daily effort into lasting physical strength.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onJoinClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold bg-[#DC2626] text-white rounded hover:bg-[#B91C1C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <span>Join Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExplorePrograms}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-neutral-100 border border-neutral-600 bg-[#0D0D10]/80 rounded hover:border-[#FACC15] hover:text-[#FACC15] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <span>Explore Programs</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column facility strip below the hero */}
      <div className="relative z-10 border-t border-neutral-800 bg-[#0C0C0E]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800">
          {FACILITY_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 sm:px-8 py-5">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                {metric.label}
              </p>
              <p className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-wide text-white tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
