import React from 'react';
import { ArrowRight, ChevronDown, Sparkles, ShieldCheck, Flame } from 'lucide-react';
import { HoopiaLogo } from './HoopiaLogo';
import { AppMockupPreview } from './AppMockupPreview';

interface HeroSectionProps {
  onCtaClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCtaClick }) => {
  const scrollToExplore = () => {
    const element = document.querySelector('#solucio');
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
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-zinc-950 bg-court-pattern select-none"
    >
      {/* Ambient background glow accents matching Professional Polish theme */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Basketball Court Vector Watermark */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[350px] opacity-10 pointer-events-none hidden md:block">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white" strokeWidth="0.25">
          <circle cx="50" cy="50" r="45" />
          <circle cx="50" cy="0" r="45" />
          <circle cx="50" cy="100" r="45" />
          <rect x="10" y="10" width="80" height="80" />
          <line x1="50" y1="10" x2="50" y2="90" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Centered Content */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Badge: PROGRAMA PILOT 2026/27 */}
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-4 py-1.5 rounded-full border border-orange-500/20 uppercase font-heading">
              Programa Pilot 2026/27
            </span>
          </div>

          {/* Main Big Headline */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-heading tracking-tighter uppercase leading-[0.92] text-white">
            <span>EL TEU CLUB.</span>
            <br />
            <span className="text-zinc-500">
              MÉS CONNECTAT.
            </span>
            <br />
            <span className="text-orange-600">
              MÉS ORGANITZAT.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">
            HOOPIA és la plataforma pensada per simplificar la gestió i connectar totes les persones del teu club de bàsquet.
          </p>

          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <button
              id="hero-primary-cta-btn"
              onClick={onCtaClick}
              className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-black font-bold px-8 py-4 rounded-xl transition-all uppercase tracking-tight shadow-lg shadow-orange-600/20 active:scale-[0.98] flex items-center justify-center gap-3 group"
            >
              <span>Vull ser Club Pilot</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              id="hero-secondary-cta-btn"
              onClick={scrollToExplore}
              className="w-full sm:w-auto border border-zinc-700 bg-zinc-900/50 text-white font-bold px-8 py-4 rounded-xl hover:bg-zinc-800 transition-all uppercase tracking-tight flex items-center justify-center gap-2"
            >
              <span>Descobreix HOOPIA</span>
              <ChevronDown className="w-5 h-5 text-zinc-400" />
            </button>
          </div>

          {/* Role badge pill & Trust indicators */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 border-t border-zinc-800/80 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="w-9 h-9 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">DIR</div>
                <div className="w-9 h-9 rounded-full border-2 border-black bg-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-200">COO</div>
                <div className="w-9 h-9 rounded-full border-2 border-black bg-orange-600 flex items-center justify-center text-[10px] text-black font-bold">FAM</div>
              </div>
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider text-left">
                Dissenyat per a directives, coordinadors i famílies
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-500" />
                <span>2 clubs màx.</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Cost 0 € pilot</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Mockup Composition */}
        <div className="mt-14 sm:mt-20">
          <AppMockupPreview interactive={true} />
        </div>

      </div>
    </section>
  );
};
