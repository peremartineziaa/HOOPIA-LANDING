import React, { useState } from 'react';
import { Eye, Smartphone, Laptop, CheckCircle, ShieldCheck, Zap } from 'lucide-react';
import { AppMockupPreview } from './AppMockupPreview';

export const InActionSection: React.FC = () => {
  const [selectedScreen, setSelectedScreen] = useState<'coordinator' | 'mobile' | 'match'>('coordinator');

  return (
    <section id="en-accio" className="py-20 sm:py-28 bg-zinc-950 relative overflow-hidden bg-court-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3.5 py-1 rounded-full border border-orange-500/20 uppercase font-heading">
              Interfície Real
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            VEURE-HO ÉS <span className="text-orange-600">ENTENDRE-HO.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Explora com es veu la plataforma HOOPIA en acció, tant en la versió web de coordinació com en l'aplicació mòbil per a famílies i entrenadors.
          </p>
        </div>

        {/* Feature Highlights Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs sm:text-sm text-zinc-300">
            <CheckCircle className="w-4 h-4 text-orange-500" />
            <span>Panell clar de coordinació i pistes</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs sm:text-sm text-zinc-300">
            <Smartphone className="w-4 h-4 text-orange-500" />
            <span>App mòbil dissenyada per a famílies</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs sm:text-sm text-zinc-300">
            <Zap className="w-4 h-4 text-orange-500" />
            <span>Convocatòries i confirmacions en temps real</span>
          </div>
        </div>

        {/* Main Showcase Preview */}
        <div className="mt-12">
          <AppMockupPreview 
            interactive={true} 
            activeTab={selectedScreen}
            onTabChange={setSelectedScreen}
          />
        </div>

      </div>
    </section>
  );
};
