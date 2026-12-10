import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AiCrmHighlight } from './components/AiCrmHighlight';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustedSolutions } from './components/TrustedSolutions';
import { WhyChooseAndProcess } from './components/WhyChooseAndProcess';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('Website Development');
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestConsultation = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar onConsultationClick={() => handleRequestConsultation()} />

        <main id="main-content">
          <Hero
            onBuildTogether={() => handleRequestConsultation()}
            onExploreServices={() => scrollToSection('services')}
          />

          <TrustedSolutions />

          <ServicesSection
            onRequestService={(serviceValue) => handleRequestConsultation(serviceValue)}
          />

          <AiCrmHighlight
            onExploreCrm={() => handleRequestConsultation('AI-Powered CRM')}
          />

          <PortfolioSection
            onDiscussSimilar={() => handleRequestConsultation('Website Development')}
          />

          <WhyChooseAndProcess />

          <FaqSection />

          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer onOpenLegal={(type) => setLegalType(type)} />

        <LegalModal type={legalType} onClose={() => setLegalType(null)} />
      </div>
    </MotionConfig>
  );
}
