import React from 'react';
import { 
  Users, Calendar, Megaphone, FolderClosed, UserCheck, ClipboardList, 
  CheckCircle2, Sparkles, ArrowRight
} from 'lucide-react';

interface SolutionSectionProps {
  onCtaClick: () => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onCtaClick }) => {
  // STRICTLY the 6 features requested by the user
  const features = [
    {
      id: 'equips',
      emoji: '🏀',
      title: 'EQUIPS',
      description: 'Organitza els equips i les persones del club.',
      icon: Users,
      highlight: 'Plantilles, categories i rols actualitzats',
    },
    {
      id: 'calendari',
      emoji: '📅',
      title: 'CALENDARI',
      description: 'Entrenaments, partits i activitats.',
      icon: Calendar,
      highlight: 'Sincronització de pistes, horaris i seus',
    },
    {
      id: 'comunicacio',
      emoji: '📢',
      title: 'COMUNICACIÓ',
      description: 'Informa les persones adequades en cada moment.',
      icon: Megaphone,
      highlight: 'Avisos directes sense soroll de xats',
    },
    {
      id: 'documents',
      emoji: '📁',
      title: 'DOCUMENTS',
      description: 'Mantén la informació important ordenada i accessible.',
      icon: FolderClosed,
      highlight: 'Fitxes, autoritzacions i normatives segures',
    },
    {
      id: 'persones',
      emoji: '👥',
      title: 'PERSONES',
      description: 'Directiva, coordinadors, entrenadors, jugadors i famílies.',
      icon: UserCheck,
      highlight: 'Tots els perfils connectats en un sol espai',
    },
    {
      id: 'organitzacio',
      emoji: '📋',
      title: 'ORGANITZACIÓ',
      description: 'Una visió més clara del dia a dia del club.',
      icon: ClipboardList,
      highlight: 'Menys estrès operatiu i més agilitat',
    },
  ];

  return (
    <section id="solucio" className="py-20 sm:py-28 bg-zinc-950 relative overflow-hidden bg-court-pattern">
      {/* Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-orange-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3.5 py-1 rounded-full border border-orange-500/20 uppercase font-heading">
              La Solució HOOPIA
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            TOT EL TEU CLUB. <br className="hidden sm:inline" />
            <span className="text-orange-600">EN UN SOL LLOC.</span>
          </h2>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            HOOPIA centralitza la informació i les eines que el teu club necessita per organitzar millor el seu dia a dia.
          </p>
        </div>

        {/* 6 Features Grid */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                id={`feature-card-${feature.id}`}
                className="p-6 sm:p-7 rounded-[32px] bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 shadow-xl flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Top Bar with Emoji & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                      <span>{feature.emoji}</span>
                    </div>
                    <div className="p-2 rounded-full bg-zinc-800 text-orange-500">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black font-heading tracking-tight text-white uppercase">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Highlight Tag */}
                <div className="mt-6 pt-4 border-t border-zinc-800/80">
                  <div className="bg-zinc-800/50 p-2.5 rounded-xl border border-zinc-700/50 flex items-center gap-2 text-xs font-bold text-orange-500 uppercase tracking-tight">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{feature.highlight}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Prompt Below Solution Grid */}
        <div className="mt-14 text-center">
          <button
            onClick={onCtaClick}
            className="border border-zinc-700 bg-zinc-900/60 text-white hover:bg-zinc-800 font-bold px-8 py-4 rounded-xl transition-all uppercase tracking-tight inline-flex items-center gap-3 shadow-md group"
          >
            <span>Vols veure com encaixa amb el teu club?</span>
            <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
