import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Layers } from 'lucide-react';
import { HERO_PILLARS, SITE_INFO } from '../data/siteData';

interface HeroProps {
  onBuildTogether: () => void;
  onExploreServices: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero({ onBuildTogether, onExploreServices }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800 bg-[#070B14] text-white"
    >
      {/* Subtle architectural grid & cobalt ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[620px] rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
        {/* Main 2-column Hero Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-sm font-medium tracking-wide text-blue-400">
              TeamaxAI · Digital Engineering, SEO & AI Automation
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.07] tracking-tight text-white text-balance"
            >
              We Build Digital Experiences That Drive Business Growth.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              From high-performance websites and SEO to intelligent AI automation and custom CRM
              solutions, we help businesses transform digitally and grow smarter.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBuildTogether}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 cursor-pointer"
              >
                <span>Let&apos;s Build Together</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 cursor-pointer"
              >
                Explore Our Services
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[290px] overflow-hidden rounded-xl border border-white/12 bg-slate-900 shadow-2xl sm:min-h-[380px]">
              {!imgFailed ? (
                <>
                  <img
                    src={SITE_INFO.heroImage}
                    alt={SITE_INFO.heroImageAlt}
                    width={1600}
                    height={900}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover lg:h-full"
                  />
                  {/* Measured gradient scrim anchoring crisp caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-5 sm:p-6">
                    <p className="text-xs font-medium text-blue-300">
                      TeamaxAI Digital Growth Studio
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
                      Websites · Search Growth · AI Agents · Custom CRM
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-8 text-center text-white">
                  <Layers className="h-10 w-10 text-blue-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold">
                    TeamaxAI Engineering & Automation Studio
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Web Platforms · Search Growth · AI Agents · Custom CRM
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Capabilities Strip below the split */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-800 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 + index * 0.05, ease: EASE }}
              className="flex flex-col"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-blue-400 tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="font-display text-base font-semibold text-white">
                  {pillar.label}
                </h2>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
