import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Database,
  Globe,
  Pause,
  Play,
  Search,
  Workflow,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceCategory } from '../data/siteData';

interface ServicesSectionProps {
  onRequestService: (serviceFormValue: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

function ServiceIcon({ iconKey }: { iconKey: ServiceCategory['iconKey'] }) {
  const iconClass = 'h-5 w-5 text-white';
  switch (iconKey) {
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'search':
      return <Search className={iconClass} aria-hidden="true" />;
    case 'bot':
      return <Bot className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
  }
}

function ServiceCardMedia({
  service,
  isSelected,
}: {
  service: ServiceCategory;
  isSelected: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-900">
      {!imgFailed ? (
        <img
          src={service.image}
          alt={service.imageAlt}
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 text-white">
          <p className="font-display text-base font-semibold">{service.title}</p>
        </div>
      )}

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
      />

      {/* Top corner service index & icon */}
      <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-slate-950/75 backdrop-blur-sm">
          <ServiceIcon iconKey={service.iconKey} />
        </div>
        <span className="font-mono text-xs font-medium text-slate-200 tabular-nums">
          {service.number} / {service.deliverables.length} capabilities
        </span>
      </div>

      {/* Bottom animated micro-workflow strip inside the media frame */}
      <div className="absolute right-4 bottom-3.5 left-4">
        <div className="flex items-center gap-1.5 overflow-hidden text-[11px] font-medium text-slate-200">
          {service.workflow.map((wf, idx) => (
            <div key={wf.stage} className="flex items-center gap-1.5 min-w-0">
              <span
                className={`truncate transition-colors ${
                  isSelected ? 'text-blue-300' : 'text-slate-100'
                }`}
              >
                {wf.title}
              </span>
              {idx < service.workflow.length - 1 && (
                <ArrowRight className="h-3 w-3 shrink-0 text-blue-400" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [modalService, setModalService] = useState<ServiceCategory | null>(null);

  const selectedService =
    SERVICES.find((service) => service.id === activeServiceId) ?? SERVICES[0];

  // Auto-advance the live workflow stage every 2.4s when playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % 4);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeServiceId]);

  const handleSelectService = (serviceId: string) => {
    setActiveServiceId(serviceId);
    setActiveStepIndex(0);
  };

  const progressScale = (activeStepIndex + 1) / 4;

  return (
    <section id="services" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Our Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Engineering, Search Growth, AI Automation & Custom Software.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Select any capability below to watch its live delivery workflow, inspect deliverables,
            or request a tailored proposal.
          </p>
        </div>

        {/* Asymmetric 5-card photographic bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
          {SERVICES.map((service, index) => {
            const isFeatured = index < 2;
            const isSelected = activeServiceId === service.id;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: EASE }}
                onClick={() => handleSelectService(service.id)}
                className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                  isFeatured ? 'md:col-span-3' : 'md:col-span-2'
                } ${
                  isSelected
                    ? 'border-blue-700 ring-1 ring-blue-700/20 bg-slate-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <ServiceCardMedia service={service} isSelected={isSelected} />

                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>

                    <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
                      {service.deliverables.slice(0, 4).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectService(service.id);
                      setModalService(service);
                    }}
                    className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 whitespace-nowrap shrink-0 transition-colors hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 cursor-pointer"
                  >
                    <span>Know More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <span
                    className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-blue-700' : 'text-slate-500 group-hover:text-slate-900'
                    }`}
                  >
                    {isSelected ? 'Active Workflow Below' : 'View Live Workflow'}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Animated Service Workflow & Deliverable Explorer */}
        <div className="mt-12 overflow-hidden rounded-xl border border-slate-800 bg-[#070B14] text-white shadow-xl">
          {/* Top Switcher Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 px-6 py-5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Workflow className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-blue-400">
                  Interactive Service Workflow · {selectedService.number}
                </p>
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  How {selectedService.title} Executes End-to-End
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(service.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeServiceId === service.id
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>

          {/* Animated 4-Stage Workflow Pipeline */}
          <div className="border-b border-slate-800 px-6 py-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Live sequence simulation · Click any stage to inspect its handoff
              </p>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Pause Flow</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Play Flow</span>
                  </>
                )}
              </button>
            </div>

            {/* Compositor-only Animated Progress Connector Bar */}
            <div className="relative mb-6 hidden h-1.5 w-full overflow-hidden rounded-full bg-slate-800 lg:block">
              <motion.div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-sky-300"
                animate={{ scaleX: progressScale }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {selectedService.workflow.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isCompleted = idx < activeStepIndex;

                  return (
                    <button
                      key={step.stage}
                      type="button"
                      onClick={() => {
                        setActiveStepIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`group relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-blue-500 bg-slate-900 shadow-md -translate-y-0.5'
                          : isCompleted
                            ? 'border-slate-700 bg-slate-900/60'
                            : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums ${
                              isActive
                                ? 'text-blue-400'
                                : isCompleted
                                  ? 'text-slate-300'
                                  : 'text-slate-500'
                            }`}
                          >
                            {step.stage}
                          </span>
                          <span
                            className={`font-mono text-[11px] ${
                              isActive ? 'text-blue-300' : 'text-slate-500'
                            }`}
                          >
                            {isActive ? 'Running' : isCompleted ? 'Done' : 'Queued'}
                          </span>
                        </div>

                        <h4 className="mt-2.5 font-display text-base font-bold text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {step.detail}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
                        Handoff: <span className="font-medium text-slate-200">{step.handoff}</span>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Deliverables Checklist + Visual Preview Split */}
          <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-blue-400">
                Complete Capabilities Included in {selectedService.title}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3">
                {selectedService.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-5 lg:col-span-4">
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedService.outcomeSummary}
              </p>
              <button
                type="button"
                onClick={() => onRequestService(selectedService.formOptionValue)}
                className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500 cursor-pointer"
              >
                <span>Discuss {selectedService.title}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {modalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setModalService(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  TeamaxAI Service Specification · {modalService.number}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-950"
                >
                  {modalService.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setModalService(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
              <img
                src={modalService.image}
                alt={modalService.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {modalService.shortDescription}
            </p>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold text-slate-950">
                Included Capabilities
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {modalService.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setModalService(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = modalService.formOptionValue;
                  setModalService(null);
                  onRequestService(target);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                <span>Request Free Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
