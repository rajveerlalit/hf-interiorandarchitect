import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileContactBar } from './components/MobileContactBar';
import type { PortfolioProject, ServiceItem } from './data/studioData';

function scrollToContactForm() {
  const el = document.getElementById('contact');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.setTimeout(() => {
    const input = document.getElementById('inquiry-name') as HTMLInputElement | null;
    if (input) {
      input.focus({ preventScroll: true });
    }
  }, 450);
}

export default function App() {
  const [prefill, setPrefill] = useState<{
    scope?: string;
    message?: string;
    nonce: number;
  }>({ nonce: 0 });

  const handleBookConsultation = () => {
    scrollToContactForm();
  };

  const handleEnquireProject = (project: PortfolioProject) => {
    const scopeMap: Record<PortfolioProject['category'], string> = {
      'Living & Dining': 'Living Room & Bedroom Styling',
      'Modular Kitchen': 'Modular Kitchen & Wardrobes',
      Bedrooms: 'Living Room & Bedroom Styling',
      Commercial: 'Commercial & Office Fit-Out',
      Architecture: 'Architectural Planning & 3D Design',
    };
    setPrefill({
      scope: scopeMap[project.category],
      message: `Interested in a similar space to "${project.title}" (${project.areaSqFt} sq. ft. study).`,
      nonce: Date.now(),
    });
    scrollToContactForm();
  };

  const handleSelectServiceForInquiry = (service: ServiceItem) => {
    const matchingScope =
      service.id === 'turnkey-residential'
        ? 'Full Home Turnkey Interiors'
        : service.id === 'modular-kitchen-wardrobes'
          ? 'Modular Kitchen & Wardrobes'
          : service.id === 'architectural-planning'
            ? 'Architectural Planning & 3D Design'
            : service.id === 'carpentry-woodwork'
              ? 'Custom Carpentry & False Ceiling'
              : service.id === 'commercial-fitouts'
                ? 'Commercial & Office Fit-Out'
                : 'Home Renovation & Civil Work';

    setPrefill({
      scope: matchingScope,
      message: `Requesting a consultation and BOQ estimate for ${service.title}.`,
      nonce: Date.now(),
    });
    scrollToContactForm();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#171715]">
      <Header onBookConsultation={handleBookConsultation} />
      <main className="flex-1">
        <Hero onBookConsultation={handleBookConsultation} />
        <PortfolioSection onEnquireProject={handleEnquireProject} />
        <ServicesSection onSelectServiceForInquiry={handleSelectServiceForInquiry} />
        <ProcessSection />
        <ContactSection
          prefillScope={prefill.scope}
          prefillMessage={prefill.message}
          prefillNonce={prefill.nonce}
        />
      </main>
      <Footer />
      <MobileContactBar />
    </div>
  );
}
