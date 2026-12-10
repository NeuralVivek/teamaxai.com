import {
  CONTACT_CONFIG,
  NAV_LINKS,
  PORTFOLIO_PROJECTS,
  SERVICES,
  SITE_INFO,
} from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#04070E] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="TeamaxAI Home"
              className="inline-flex items-center"
            >
              <BrandLogo className="h-14 sm:h-16" />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              TeamaxAI is a digital technology and AI automation agency building high-performance
              websites, SEO growth systems, AI agents, and customizable CRM software for modern
              businesses.
            </p>

            <div className="mt-6 space-y-1.5 text-sm text-slate-400">
              <p className="tabular-nums">
                WhatsApp Enquiry:{' '}
                <a
                  href={`https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    CONTACT_CONFIG.whatsappPrefillText,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-blue-400"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-slate-500">{CONTACT_CONFIG.location}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">All Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio Links & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Selected Portfolio</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PORTFOLIO_PROJECTS.slice(0, 5).map((project) => (
                <li key={project.id}>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {project.name}
                    </a>
                  ) : (
                    <a
                      href="#our-work"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {project.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-display text-sm font-semibold text-white">Connect</h3>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              {CONTACT_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_INFO.brandName} ({SITE_INFO.domain}). All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-slate-400 transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-slate-400 transition-colors hover:text-white cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
