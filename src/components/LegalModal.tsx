import { X } from 'lucide-react';
import { CONTACT_CONFIG, SITE_INFO } from '../data/siteData';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-medium text-blue-700">{SITE_INFO.domain}</p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-950"
            >
              {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close legal document"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
          {isPrivacy ? (
            <>
              <p>
                {SITE_INFO.brandName} respects your privacy. Any contact details, business
                information, or project requirements submitted through our consultation form are
                collected solely to evaluate your request and communicate regarding our web
                development, SEO, AI automation, or custom CRM services.
              </p>
              <h3 className="font-display text-base font-semibold text-slate-950">
                Information We Collect
              </h3>
              <p>
                We collect only the information you voluntarily provide, including your full name,
                business name, email address, phone number, selected service, and project notes.
                We do not sell, rent, or trade personal information to third parties.
              </p>
              <h3 className="font-display text-base font-semibold text-slate-950">
                Data Security & Contact
              </h3>
              <p>
                To request access, correction, or deletion of any inquiry details you have shared
                with us, please email{' '}
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="font-medium text-blue-700 underline"
                >
                  {CONTACT_CONFIG.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                By accessing {SITE_INFO.domain}, you agree to these Terms and Conditions. All
                website copy, visual previews, and custom software demonstrations on this site are
                provided for informational and consultation purposes.
              </p>
              <h3 className="font-display text-base font-semibold text-slate-950">
                Custom Solutions & Illustrative Previews
              </h3>
              <p>
                Any metrics or dashboard previews shown for the {SITE_INFO.brandName} AI-Powered
                CRM represent sample configurations illustrating potential capabilities. Final
                project scopes, timelines, deliverables, and pricing are governed by written
                service agreements executed between {SITE_INFO.brandName} and the client.
              </p>
              <h3 className="font-display text-base font-semibold text-slate-950">
                External Portfolio Links
              </h3>
              <p>
                Links to third-party client websites are provided to showcase completed work.{' '}
                {SITE_INFO.brandName} is not responsible for ongoing content changes or third-party
                operations on external domains.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-950 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
