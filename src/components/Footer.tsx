import React from 'react';
import { HoopiaLogo } from './HoopiaLogo';
import { Instagram, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-orange-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-800/80">
          
          {/* Brand & Slogan Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="inline-block">
              <HoopiaLogo size="md" showSubline={true} />
            </div>

            <p className="text-xl sm:text-2xl font-black font-heading text-white tracking-tighter uppercase">
              "Tot el teu club. <span className="text-orange-600">En un sol lloc.</span>"
            </p>

            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              HOOPIA és la plataforma pensada per centralitzar, organitzar i simplificar la gestió i comunicació dels clubs de bàsquet no professionals.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="mailto:hoopia@outlook.es"
                aria-label="Email HOOPIA"
                className="p-2.5 rounded-xl bg-zinc-900 hover:bg-orange-600 text-zinc-400 hover:text-black border border-zinc-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram HOOPIA"
                className="p-2.5 rounded-xl bg-zinc-900 hover:bg-orange-600 text-zinc-400 hover:text-black border border-zinc-800 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white font-heading">
              Navegació
            </div>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  id="footer-link-inici"
                  href="#hero"
                  onClick={(e) => handleLinkClick(e, '#hero')}
                  className="hover:text-white transition-colors"
                >
                  Inici
                </a>
              </li>
              <li>
                <a
                  id="footer-link-hoopia"
                  href="#solucio"
                  onClick={(e) => handleLinkClick(e, '#solucio')}
                  className="hover:text-white transition-colors"
                >
                  HOOPIA
                </a>
              </li>
              <li>
                <a
                  id="footer-link-pilot"
                  href="#pilot"
                  onClick={(e) => handleLinkClick(e, '#pilot')}
                  className="text-orange-500 hover:text-orange-400 font-semibold transition-colors"
                >
                  Programa Pilot 26/27
                </a>
              </li>
              <li>
                <a
                  id="footer-link-contacte"
                  href="#contacte"
                  onClick={(e) => handleLinkClick(e, '#contacte')}
                  className="hover:text-white transition-colors"
                >
                  Contacte
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white font-heading">
              Canals
            </div>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  id="footer-link-instagram"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-orange-500" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-link-email"
                  href="mailto:hoopia@outlook.es"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-orange-500" />
                  <span>hoopia@outlook.es</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <span className="inline-block text-[10px] font-bold uppercase tracking-tight text-orange-500 bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-full">
                Bàsquet no professional
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Scroll To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © 2026 HOOPIA. Tots els drets reservats.
          </div>

          <div className="flex items-center gap-4">
            <span>Fase Pilot 2026/27</span>
            <button
              id="footer-scroll-top-btn"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>Amunt</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
