import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectBudget: string;
  projectDetails: string;
}

const BUDGET_OPTIONS = [
  'Under $1,500',
  '$1,500 – $4,000',
  '$4,000 – $10,000',
  '$10,000+',
  'Flexible / Need Recommendation',
];

function buildWhatsAppEnquiryUrl(form: FormState): string {
  const message = [
    '*New Project Enquiry – TeamaxAI*',
    `• Name: ${form.fullName.trim()}`,
    `• Business: ${form.businessName.trim()}`,
    `• Email: ${form.email.trim()}`,
    `• Phone: ${form.phone.trim()}`,
    `• Service: ${form.serviceRequired}`,
    `• Budget: ${form.projectBudget}`,
    `• Details: ${form.projectDetails.trim()}`,
  ].join('\n');

  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    serviceRequired: preselectedService || SERVICES[0].formOptionValue,
    projectBudget: BUDGET_OPTIONS[1],
    projectDetails: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or organization name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 10) {
      nextErrors.projectDetails = 'Please share a brief overview of your goals (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const whatsappDirectUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    CONTACT_CONFIG.whatsappPrefillText,
  )}`;

  const whatsappWithFormUrl = buildWhatsAppEnquiryUrl(form);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);

    // Launch pre-filled WhatsApp enquiry via an anchor element rather than window.open
    const link = document.createElement('a');
    link.href = whatsappWithFormUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: High-contrast WhatsApp Consultation Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#070B14] p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-blue-400">WhatsApp Enquiry & Consultation</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Let&apos;s Build Something That Moves Your Business Forward.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                All project enquiries are currently handled directly via WhatsApp so you get fast,
                direct communication with our team—whether you need a website, SEO growth, AI
                automation, or a custom AI-powered CRM.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-slate-800 pt-7">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-xl border border-emerald-500/40 bg-slate-900 p-5 transition-colors hover:border-emerald-400 hover:bg-slate-800/90"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-white">
                    Direct WhatsApp Enquiry
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-slate-200 tabular-nums">
                    {CONTACT_CONFIG.phoneDisplay}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-emerald-400">
                    Click to open WhatsApp chat instantly
                  </p>
                </div>
              </a>

              <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4 text-xs leading-relaxed text-slate-400">
                <p className="font-semibold text-slate-200">How WhatsApp Enquiry Works</p>
                <p className="mt-1">
                  Fill out your project details in the form and click send—your structured enquiry
                  opens directly in WhatsApp to{' '}
                  <span className="font-mono text-slate-200 tabular-nums">
                    {CONTACT_CONFIG.phoneDisplay}
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated White Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-9">
              {submitted ? (
                <div className="py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">
                    Ready to Send on WhatsApp
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Thank you, <span className="font-semibold text-slate-900">{form.fullName}</span>.
                    Your structured enquiry for{' '}
                    <span className="font-semibold text-slate-900">{form.serviceRequired}</span> (
                    {form.businessName}) has been prepared for WhatsApp{' '}
                    <span className="font-mono font-medium text-slate-900 tabular-nums">
                      {CONTACT_CONFIG.phoneDisplay}
                    </span>
                    .
                  </p>

                  <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    <p className="font-semibold text-slate-950">WhatsApp Message Preview</p>
                    <p className="mt-1 text-xs text-slate-600">
                      Service: {form.serviceRequired} · Budget: {form.projectBudget}
                    </p>
                    <p className="mt-2 text-xs text-slate-600">{form.projectDetails}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappWithFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Continue in WhatsApp ({CONTACT_CONFIG.phoneDisplay})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          fullName: '',
                          businessName: '',
                          email: '',
                          phone: '',
                          serviceRequired: SERVICES[0].formOptionValue,
                          projectBudget: BUDGET_OPTIONS[1],
                          projectDetails: '',
                        });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Edit or Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      WhatsApp Project Enquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Complete the fields below to send your enquiry directly to our WhatsApp desk (
                      <span className="font-mono tabular-nums">{CONTACT_CONFIG.phoneDisplay}</span>).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="e.g., Arjun Sharma"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Business Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => {
                          setForm({ ...form, businessName: e.target.value });
                          if (errors.businessName)
                            setErrors({ ...errors, businessName: undefined });
                        }}
                        placeholder="e.g., Apex Enterprises"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                      />
                      {errors.businessName && (
                        <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-900">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-900">
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Service Required
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        value={form.serviceRequired}
                        onChange={(e) =>
                          setForm({ ...form, serviceRequired: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.formOptionValue}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Complete Digital Growth Package">
                          Complete Digital Growth Package (Web + SEO + AI)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="projectBudget"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Project Budget
                      </label>
                      <select
                        id="projectBudget"
                        name="projectBudget"
                        value={form.projectBudget}
                        onChange={(e) => setForm({ ...form, projectBudget: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                      >
                        {BUDGET_OPTIONS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="block text-sm font-medium text-slate-900"
                    >
                      Project Details <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={form.projectDetails}
                      onChange={(e) => {
                        setForm({ ...form, projectDetails: e.target.value });
                        if (errors.projectDetails)
                          setErrors({ ...errors, projectDetails: undefined });
                      }}
                      placeholder="Tell us about your business goals, target timeline, or existing website/CRM..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.projectDetails && (
                      <p className="mt-1 text-xs text-red-600">{errors.projectDetails}</p>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-500">
                      Opens directly in WhatsApp ({CONTACT_CONFIG.phoneDisplay}) with your summary.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
