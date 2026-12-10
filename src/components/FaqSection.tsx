import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services does TeamaxAI provide for business growth?',
    answer:
      'TeamaxAI builds full-stack websites (React.js, Next.js, MERN), executes technical and on-page SEO, manages Meta Ads and Google Ads campaigns, develops WhatsApp AI and n8n automation workflows, and delivers customizable AI-powered CRM and custom business software.',
  },
  {
    question: 'How do Technical SEO and On-Page SEO help websites rank on Google?',
    answer:
      'Technical SEO ensures search engines can crawl, index, and load your website cleanly with fast Core Web Vitals, XML sitemaps, canonical tags, and Schema.org markup, while On-Page SEO aligns titles, meta descriptions, semantic headings, internal links, and keyword-focused content with buyer intent.',
  },
  {
    question: 'Do you manage both Google Ads and Meta Ads alongside SEO?',
    answer:
      'Yes. We pair long-term organic SEO with targeted Google Ads (Search and Performance) and Meta Ads (Facebook and Instagram) campaigns connected to dedicated landing pages and WhatsApp lead capture.',
  },
  {
    question: 'Is the TeamaxAI AI-Powered CRM customizable for our sales workflow?',
    answer:
      'Yes. Our AI-powered CRM is designed as a customizable solution tailored to your pipeline stages, WhatsApp lead capture, automated follow-up reminders, team roles, and analytics reporting.',
  },
  {
    question: 'How can I start a project or consultation with TeamaxAI?',
    answer:
      'You can complete the project enquiry form on our website or message us directly on WhatsApp at +91 85956 61099 to discuss your website, SEO, ads, or AI automation requirements.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium text-blue-700">Frequently Asked Questions</p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance"
          >
            Common Questions About Websites, SEO, Ads &amp; AI Automation.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/60">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={item.question} className="px-5 py-4 sm:px-6 sm:py-5">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left font-display text-base font-semibold text-slate-950 transition-colors hover:text-blue-700 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="mt-3 text-sm leading-relaxed text-slate-600"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
