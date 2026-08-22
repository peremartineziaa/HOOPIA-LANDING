import React from 'react';
import { 
  Sparkles, CheckCircle2, ArrowRight, ShieldCheck, 
  Flame, Target, Gift, HelpCircle
} from 'lucide-react';

interface PilotProgramSectionProps {
  onCtaClick: () => void;
}

export const PilotProgramSection: React.FC<PilotProgramSectionProps> = ({ onCtaClick }) => {
  const requirements = [
    'Clubs de bàsquet no professionals',
    'Directives o coordinadors implicats en el projecte',
    'Ganes de provar una nova manera de gestionar el club',
    'Feedback sincer per ajudar-nos a millorar HOOPIA',
  ];

  const benefits = [
    'Accés al pilot de HOOPIA',
    'Acompanyament durant el procés',
    'Possibilitat d\'influir en el desenvolupament del producte',
    'Ser un dels primers clubs a provar HOOPIA',
  ];

  return (
    <section 
      id="pilot" 
      className="py-24 sm:py-36 bg-zinc-950 relative overflow-hidden bg-court-pattern"
    >
      {/* High-impact Orange Glow and Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[550px] bg-orange-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-10 w-96 h-96 bg-orange-600/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Main High-Impact Orange Master Card matching Professional Polish theme */}
        <div className="bg-orange-600 p-8 sm:p-14 rounded-[32px] text-black flex flex-col shadow-2xl shadow-orange-600/15 relative overflow-hidden">
          {/* Subtle watermark in master card */}
          <div className="absolute top-0 right-0 w-80 h-80 opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-black" strokeWidth="0.3">
              <circle cx="50" cy="50" r="45" />
              <line x1="50" y1="5" x2="50" y2="95" />
              <circle cx="50" cy="50" r="18" />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 relative z-10">
            <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80 flex items-center gap-2">
              <Flame className="w-4 h-4" />
              <span>La secció més important</span>
            </span>

            <span className="text-xs font-bold uppercase tracking-wider bg-black/10 px-3.5 py-1 rounded-full border border-black/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-black animate-ping" />
              <span>Convocatòria Oberta · 2 Places</span>
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black mb-2 uppercase leading-none tracking-tighter text-black relative z-10">
            BUSQUEM 2 CLUBS PILOT
          </h2>

          <div className="text-lg sm:text-xl font-bold uppercase tracking-tight mb-4 text-black/90 relative z-10">
            Temporada 2026/27
          </div>

          <p className="text-base sm:text-xl mb-8 font-medium text-black/80 max-w-2xl leading-relaxed relative z-10">
            Estem seleccionant 2 clubs de bàsquet que vulguin provar la plataforma la temporada 2026/27 i formar part activa de la seva evolució.
          </p>

          {/* 3 Metric Stat Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 relative z-10">
            <div className="bg-black/5 rounded-2xl p-5 text-center border border-black/10">
              <div className="text-4xl sm:text-5xl font-black italic">2</div>
              <div className="text-[11px] uppercase font-bold tracking-tight mt-1">Clubs</div>
              <div className="text-[10px] text-black/60 font-medium">Places limitades</div>
            </div>
            <div className="bg-black/5 rounded-2xl p-5 text-center border border-black/10">
              <div className="text-4xl sm:text-5xl font-black italic">1</div>
              <div className="text-[11px] uppercase font-bold tracking-tight mt-1">Temporada</div>
              <div className="text-[10px] text-black/60 font-medium">2026/27 sencera</div>
            </div>
            <div className="bg-black/10 rounded-2xl p-5 text-center border border-black/20">
              <div className="text-4xl sm:text-5xl font-black italic">0€</div>
              <div className="text-[11px] uppercase font-bold tracking-tight mt-1">Cost Pilot</div>
              <div className="text-[10px] text-black/80 font-bold">100% gratuït</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10 border-t border-black/10 pt-6">
            <button
              id="pilot-section-cta-btn"
              onClick={onCtaClick}
              className="w-full sm:w-auto bg-black text-white font-bold px-10 py-4 rounded-2xl uppercase tracking-tighter hover:opacity-90 transition-opacity shadow-lg shadow-black/30 flex items-center justify-center gap-3 group text-base sm:text-lg"
            >
              <span>Inscriu el teu club ara</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-black/80">
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>La participació en el programa pilot no té cap cost.</span>
            </div>
          </div>
        </div>

        {/* Two Columns: Què busquem? vs Què obté el club? */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Column 1: Què busquem? */}
          <div className="bg-zinc-900 border border-zinc-800 p-7 sm:p-9 rounded-[32px] space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white font-heading">
                      QUÈ BUSQUEM?
                    </h3>
                    <p className="text-xs text-zinc-400">Perfil dels 2 clubs candidats</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-orange-500 uppercase bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
                  Candidats
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {requirements.map((req, i) => (
                  <div key={i} className="bg-zinc-800/50 p-3.5 rounded-xl border border-zinc-700/50 flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-500 shrink-0 text-xs font-bold">
                      ✓
                    </div>
                    <span className="text-sm text-zinc-300 font-medium">{req}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Què obté el club? */}
          <div className="bg-zinc-900 border border-zinc-800 p-7 sm:p-9 rounded-[32px] space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white font-heading">
                      QUÈ OBTÉ EL CLUB?
                    </h3>
                    <p className="text-xs text-zinc-400">Avantatges exclusius per als clubs pilot</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-orange-500 uppercase bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
                  Avantatges
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {benefits.map((ben, i) => (
                  <div key={i} className="bg-zinc-800/50 p-3.5 rounded-xl border border-zinc-700/50 flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-500 shrink-0 text-xs font-bold">
                      ★
                    </div>
                    <span className="text-sm text-zinc-300 font-medium">{ben}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
