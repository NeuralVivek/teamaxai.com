import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/siteData';

const FILTER_OPTIONS = [
  'All Projects',
  'Real Estate & Property',
  'Industrial & Automotive',
  'Hospitality & Lifestyle',
  'SaaS & Platforms',
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];
const EASE = [0.16, 1, 0.3, 1] as const;

function getDisplayHost(project: PortfolioProject): string {
  if (project.url) {
    try {
      return new URL(project.url).hostname.replace(/^www\./, '');
    } catch {
      return project.name;
    }
  }
  return project.name.toLowerCase().replace(/\s+/g, '');
}

function ProjectSoftwarePreview({
  variant,
}: {
  variant: NonNullable<PortfolioProject['mockupVariant']>;
}) {
  if (variant === 'hiredoor') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-slate-900 p-4 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <span className="font-display text-xs font-semibold text-white">
            Hiredoor · Talent Pipeline
          </span>
          <span className="font-mono text-[11px] text-blue-400 tabular-nums">
            142 Active Candidates
          </span>
        </div>
        <div className="my-auto space-y-2 py-2">
          {[
            { role: 'Senior Full-Stack Engineer', applicants: '38 matched', stage: 'Shortlisted' },
            { role: 'Product Growth Lead', applicants: '24 matched', stage: 'Interviews' },
            { role: 'Operations Coordinator', applicants: '51 matched', stage: 'Screening' },
          ].map((item) => (
            <div
              key={item.role}
              className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs"
            >
              <div>
                <p className="font-medium text-white">{item.role}</p>
                <p className="text-[11px] text-slate-400">{item.applicants}</p>
              </div>
              <span className="font-mono text-[11px] text-blue-400">{item.stage}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-[11px] text-slate-400">
          <span>Recruitment Portal</span>
          <span>Structured Hiring Flow</span>
        </div>
      </div>
    );
  }

  if (variant === 'challaneasy') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-slate-950 p-4 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <span className="font-display text-xs font-semibold text-white">
            ChallanEasy · Digital Resolution
          </span>
          <span className="font-mono text-[11px] text-emerald-400 tabular-nums">
            Verified Lookup
          </span>
        </div>
        <div className="my-auto space-y-2 py-2">
          <div className="rounded-md border border-slate-800 bg-slate-900 px-3 py-2.5">
            <p className="text-[11px] text-slate-400">Vehicle / Notice Lookup</p>
            <p className="mt-1 font-mono text-xs font-semibold text-white tabular-nums">
              DL-04-XX-4819 · 2 Notices Found
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-md border border-slate-800 bg-slate-900 p-2.5">
              <p className="text-[11px] text-slate-400">Status</p>
              <p className="mt-0.5 font-medium text-white">Ready to Settle</p>
            </div>
            <div className="rounded-md border border-slate-800 bg-slate-900 p-2.5">
              <p className="text-[11px] text-slate-400">Receipt Sync</p>
              <p className="mt-0.5 font-medium text-blue-400">Instant Digital</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-[11px] text-slate-400">
          <span>Digital Challan Platform</span>
          <span>Guided Workflow</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-slate-900 p-4 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <span className="font-display text-xs font-semibold text-white">
          Investors Avenue · Property Advisory
        </span>
        <span className="font-mono text-[11px] text-blue-400 tabular-nums">
          Curated Assets
        </span>
      </div>
      <div className="my-auto space-y-2 py-2">
        {[
          { zone: 'Commercial High-Street', metric: 'Prime Corridor', focus: 'Rental Yield' },
          { zone: 'Luxury Residential Towers', metric: 'Tier-1 Developers', focus: 'Capital Growth' },
          { zone: 'Pre-Leased Retail Units', metric: 'Verified Tenants', focus: 'Steady Cashflow' },
        ].map((asset) => (
          <div
            key={asset.zone}
            className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/75 px-3 py-2 text-xs"
          >
            <div>
              <p className="font-medium text-white">{asset.zone}</p>
              <p className="text-[11px] text-slate-400">{asset.metric}</p>
            </div>
            <span className="font-mono text-[11px] text-blue-400">{asset.focus}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-[11px] text-slate-400">
        <span>Real Estate Investment</span>
        <span>investorsavenue.co.in</span>
      </div>
    </div>
  );
}

function ProjectThumbnail({ project }: { project: PortfolioProject }) {
  const [imgError, setImgError] = useState(false);

  if (project.mockupVariant) {
    return <ProjectSoftwarePreview variant={project.mockupVariant} />;
  }

  if (project.image && !imgError) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 p-6 text-center text-white">
      <Layers className="h-8 w-8 text-blue-400" aria-hidden="true" />
      <p className="mt-2 font-display text-base font-semibold">{project.name}</p>
      <p className="mt-1 text-xs text-slate-300">{project.category}</p>
    </div>
  );
}

export function PortfolioSection({ onDiscussSimilar }: { onDiscussSimilar: () => void }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Projects');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeFilter === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <section id="our-work" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Our Portfolio</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Selected Client Platforms & Business Websites.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeFilter === option
                    ? 'bg-white text-slate-950 shadow-xs border border-slate-200'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Bento Portfolio Grid (Featured 2-col lead card in All Projects) */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const hasLiveUrl = Boolean(project.url && project.url.trim().length > 0);
            const isLeadSpotlight = activeFilter === 'All Projects' && index === 0;
            const hostLabel = getDisplayHost(project);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: EASE }}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md ${
                  isLeadSpotlight ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Browser Frame + Thumbnail */}
                <div
                  className={`flex flex-col border-b border-slate-200 bg-slate-950 ${
                    isLeadSpotlight ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''
                  }`}
                >
                  {/* Minimal Browser Window Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-slate-700" />
                      <span className="h-2 w-2 rounded-full bg-slate-700" />
                      <span className="h-2 w-2 rounded-full bg-slate-700" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 truncate max-w-[180px]">
                      {hostLabel}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {hasLiveUrl ? 'Live' : 'Case Study'}
                    </span>
                  </div>

                  <div
                    className={`relative w-full overflow-hidden bg-slate-900 ${
                      isLeadSpotlight ? 'aspect-[4/3] lg:h-full lg:aspect-auto' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectThumbnail project={project} />
                  </div>
                </div>

                {/* Details + Actions */}
                <div
                  className={`flex flex-col justify-between ${
                    isLeadSpotlight ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div className="p-6">
                    {/* Unboxed clean metadata line */}
                    <p className="text-xs font-medium text-slate-500">
                      {project.category} <span aria-hidden="true">·</span> {project.yearLabel}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      {project.highlights.join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-6 py-4">
                    {hasLiveUrl ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 whitespace-nowrap shrink-0 transition-colors hover:text-blue-800"
                      >
                        <span>View Project</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 whitespace-nowrap shrink-0 transition-colors hover:text-blue-800 cursor-pointer"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Project Brief
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  {selectedProject.category} · {selectedProject.yearLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-950"
                >
                  {selectedProject.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
              <ProjectThumbnail project={selectedProject} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-700">
              {selectedProject.shortDescription}
            </p>

            <div className="mt-5 border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold text-slate-950">Key Focus Areas</p>
              <p className="mt-1.5 text-sm text-slate-600">
                {selectedProject.highlights.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              {selectedProject.url ? (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-slate-500">
                  Private or staged deployment · Editable URL ready
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  onDiscussSimilar();
                }}
                className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                Build Something Similar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
