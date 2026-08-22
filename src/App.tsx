import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { AudienceSection } from './components/AudienceSection';
import { InActionSection } from './components/InActionSection';
import { PhilosophySection } from './components/PhilosophySection';
import { PilotProgramSection } from './components/PilotProgramSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToContact = () => {
    const contactSection = document.querySelector('#contacte');
    if (contactSection) {
      const navHeight = 80;
      const elementPosition = contactSection.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-neutral-100 selection:bg-[#FF6800] selection:text-white relative">
      {/* Top Navbar */}
      <Navbar onOpenPilotForm={scrollToContact} />

      {/* 1. HERO */}
      <HeroSection onCtaClick={scrollToContact} />

      {/* 2. EL PROBLEMA */}
      <ProblemSection />

      {/* 3. LA SOLUCIÓ */}
      <SolutionSection onCtaClick={scrollToContact} />

      {/* 4. PER A QUI ÉS HOOPIA? */}
      <AudienceSection />

      {/* 5. HOOPIA EN ACCIÓ */}
      <InActionSection />

      {/* 6. LA FILOSOFIA */}
      <PhilosophySection />

      {/* 7. PROGRAMA PILOT (Secció més important) */}
      <PilotProgramSection onCtaClick={scrollToContact} />

      {/* 8. COM FUNCIONA */}
      <HowItWorksSection onCtaClick={scrollToContact} />

      {/* 9. CONTACTE */}
      <ContactSection />

      {/* 10. FOOTER */}
      <Footer />
    </div>
  );
}
