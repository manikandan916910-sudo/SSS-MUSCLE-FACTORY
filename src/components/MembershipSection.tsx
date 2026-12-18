import { Check } from 'lucide-react';
import { MEMBERSHIP_PLANS, MembershipPlan } from '../data/gymData';

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  return (
    <section id="membership" className="border-b border-neutral-800 bg-[#0B0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FACC15]">
            Transparent Pricing
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
            MEMBERSHIP <span className="text-[#DC2626]">PLANS</span>
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            Straightforward monthly memberships with zero hidden fees. Pick the plan built for
            your training schedule and goals.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded bg-[#111114] p-7 sm:p-8 transition-transform duration-200 hover:-translate-y-1 ${
                plan.featured
                  ? 'border border-[#DC2626] shadow-[0_0_0_1px_rgba(220,38,38,0.2)]'
                  : 'border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {plan.featured ? (
                      <span className="text-[#FACC15]">Recommended Tier</span>
                    ) : (
                      <span>Monthly Membership</span>
                    )}
                  </p>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white">
                  {plan.name}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">{plan.subtitle}</p>

                {/* Pricing Block */}
                <div className="mt-6 border-y border-neutral-800 py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-neutral-300">First Month</span>
                    <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                      {plan.firstMonthPrice}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-neutral-400">Monthly Renewal</span>
                    <span className="font-display text-xl font-bold text-[#FACC15] tabular-nums">
                      {plan.renewalPrice} / mo
                    </span>
                  </div>
                </div>

                {/* Feature List */}
                <ul className="mt-6 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-neutral-200">
                      <Check
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          plan.featured ? 'text-[#FACC15]' : 'text-[#DC2626]'
                        }`}
                        strokeWidth={2.5}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`w-full py-3.5 px-5 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    plan.featured
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                      : 'bg-[#1A1A1F] text-white border border-neutral-700 hover:border-[#FACC15] hover:text-[#FACC15]'
                  }`}
                >
                  Join Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
