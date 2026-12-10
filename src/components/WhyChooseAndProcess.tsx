import { motion } from 'motion/react';
import {
  Briefcase,
  Building2,
  Car,
  Compass,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Rocket,
  ShoppingBag,
} from 'lucide-react';
import { INDUSTRIES, WHY_CHOOSE_ITEMS, WORK_PROCESS_STEPS } from '../data/siteData';

const EASE = [0.16, 1, 0.3, 1] as const;

const INDUSTRY_ICONS = [
  Building2,
  Hotel,
  Factory,
  Car,
  Compass,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Rocket,
];

export function WhyChooseAndProcess() {
  return (
    <>
      {/* Section 7: Why Choose TeamaxAI */}
      <section className="border-b border-slate-200 bg-slate-50 bg-architectural-grid-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Why Choose TeamaxAI</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Built for Performance, Search Visibility & Long-Term Scale.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE }}
                className="border-t border-slate-300 pt-5"
              >
                <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Our Work Process */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-700">Our Work Process</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                A Clear Four-Step Path From Idea to Scalable Growth.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Every project follows a structured delivery cadence with transparent milestones.
            </p>
          </div>

          <div className="relative mt-12">
            {/* Subtle horizontal connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 right-12 left-12 hidden h-px bg-slate-200 lg:block"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WORK_PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
                  className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/85 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-950 font-mono text-xs font-semibold text-white tabular-nums">
                        {step.step}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        Phase {idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500">
                    Output: {step.deliverable}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Industries We Serve */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Industries We Serve</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Tailored Digital Solutions Across Ten Core Sectors.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[idx] ?? Building2;
              return (
                <div
                  key={industry.name}
                  className="bg-white p-5 transition-colors duration-150 hover:bg-slate-50"
                >
                  <Icon className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-950">
                    {industry.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{industry.focus}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
