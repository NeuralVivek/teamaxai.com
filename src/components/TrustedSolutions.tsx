import { motion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

export function TrustedSolutions() {
  const pillars = [
    {
      index: '01',
      title: 'Websites Built to Convert',
      description:
        'Clean codebases, semantic SEO architecture, and intuitive customer journeys engineered to turn visitors into inquiries.',
    },
    {
      index: '02',
      title: 'Search & Organic Momentum',
      description:
        'Structured technical optimization, keyword targeting, and local search authority that build compounding inbound traffic.',
    },
    {
      index: '03',
      title: 'Intelligent AI Operations',
      description:
        'Custom AI agents, WhatsApp workflows, and customizable CRM pipelines that remove repetitive manual follow-ups.',
    },
  ];

  return (
    <section
      id="about"
      className="relative border-b border-slate-200 bg-slate-50 bg-architectural-grid-light py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700">Trusted Technology & Solutions</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Complete Digital Growth Systems—Not Just Standalone Websites.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              TeamaxAI is a digital technology and AI solutions agency helping businesses establish
              a strong online presence, generate qualified leads, automate daily operations, and
              scale with modern software. Rather than treating design, search visibility, and
              automation as separate silos, we connect website engineering, SEO, AI agents, and
              custom software into one cohesive growth engine.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-slate-300"
                >
                  <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
