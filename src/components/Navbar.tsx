import React, { useState, useEffect } from 'react';
import { HoopiaLogo } from './HoopiaLogo';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenPilotForm?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPilotForm }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inici', href: '#hero' },
    { name: 'El Problema', href: '#problema' },
    { name: 'La Solució', href: '#solucio' },
    { name: 'Per a qui?', href: '#per-a-qui' },
    { name: 'En Acció', href: '#en-accio' },
    { name: 'Filosofia', href: '#filosofia' },
    { name: 'Programa Pilot', href: '#pilot', isHighlight: true },
    { name: 'Contacte', href: '#contacte' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handlePilotCtaClick = () => {
    setMobileMenuOpen(false);
    if (onOpenPilotForm) {
      onOpenPilotForm();
    } else {
      const contactSection = document.querySelector('#contacte');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/50 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          id="navbar-brand-link"
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2 focus:outline-none"
        >
          <HoopiaLogo size="md" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              id={`nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                link.isHighlight
                  ? 'text-orange-500 hover:text-orange-400 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/20 font-semibold flex items-center gap-1.5'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              {link.isHighlight && <Sparkles className="w-3.5 h-3.5 text-orange-500" />}
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase hidden xl:inline-block">
            Programa Pilot 2026/27
          </span>
          <button
            id="nav-cta-pilot-btn"
            onClick={handlePilotCtaClick}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-tight text-black bg-orange-600 hover:bg-orange-500 transition-all duration-300 shadow-md shadow-orange-600/20 active:scale-[0.98]"
          >
            <span>Vull ser Club Pilot</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            id="nav-mobile-pilot-btn"
            onClick={handlePilotCtaClick}
            className="px-3 py-1.5 rounded-lg font-heading text-xs font-bold text-black bg-orange-600 hover:bg-orange-500 uppercase tracking-tight"
          >
            Pilot 26/27
          </button>
          <button
            id="nav-mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800/50 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-4 pt-3 pb-6 shadow-2xl transition-all animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  link.isHighlight
                    ? 'text-orange-500 bg-orange-500/10 font-semibold flex items-center justify-between border border-orange-500/20'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <span>{link.name}</span>
                {link.isHighlight && (
                  <span className="text-xs bg-orange-600 text-black px-2 py-0.5 rounded-full font-bold">
                    2 CLUBS
                  </span>
                )}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-zinc-800">
              <button
                id="mobile-nav-cta-btn"
                onClick={handlePilotCtaClick}
                className="w-full py-3.5 px-4 rounded-xl font-heading font-bold text-sm uppercase tracking-tight text-black bg-orange-600 hover:bg-orange-500 flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20 active:scale-[0.98]"
              >
                <span>Vull ser Club Pilot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
