import React from 'react';
import { Feather, Share2, Layers, Trophy, HeartHandshake, Sparkles } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  const pillars = [
    {
      id: 'senzill',
      title: 'SENZILL',
      icon: Feather,
      description: 'Sense corbes d\'aprenentatge feixugues. Interfície intuïtiva pensada per a qualsevol persona.',
      badge: 'Zero complicacions',
    },
    {
      id: 'connectat',
      title: 'CONNECTAT',
      icon: Share2,
      description: 'Tots els rols del club comunicats sense necessitat de desenes de grups paral·lels.',
      badge: 'Sincronitzat',
    },
    {
      id: 'organitzat',
      title: 'ORGANITZAT',
      icon: Layers,
      description: 'Cada dada, convocatòria, fitxa i horari al seu lloc precís, disponible a l\'instant.',
      badge: 'Ordre absolut',
    },
    {
      id: 'pensat-clubs',
      title: 'PENSAT PER A CLUBS',
      icon: Trophy,
      description: 'Dissenyat atenent a la realitat autèntica i als reptes del bàsquet no professional.',
      badge: '100% Bàsquet',
    },
  ];

  return (
    <section id="filosofia" className="py-20 sm:py-32 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      {/* Background Court Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/[0.02] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-orange-600/10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3.5 py-1 rounded-full border border-orange-500/20 uppercase font-heading">
              La nostra raó de ser
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold font-heading tracking-wide text-orange-500 uppercase">
            NO VOLEM CREAR UNA EINA MÉS.
          </h3>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            VOLEM FER QUE GESTIONAR UN CLUB <br />
            <span className="text-orange-600">
              SIGUI MÉS SENZILL.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            HOOPIA neix per ajudar les persones que cada dia fan possible que un club funcioni.
          </p>
        </div>

        {/* 4 Concepts Display */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                id={`philosophy-card-${pillar.id}`}
                className="p-7 sm:p-8 rounded-[32px] bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group shadow-xl"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="text-6xl font-black font-heading text-white">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-orange-500 group-hover:scale-105 transition-transform shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="inline-block text-[10px] font-bold uppercase tracking-tight text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-full border border-orange-500/20">
                    {pillar.badge}
                  </span>

                  <h4 className="text-2xl font-black font-heading tracking-tight text-white uppercase">
                    {pillar.title}
                  </h4>

                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center gap-1.5 text-xs text-zinc-500 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>Compromís HOOPIA</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
