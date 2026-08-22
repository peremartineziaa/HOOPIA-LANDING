import React from 'react';
import { Send, MessageCircle, PlayCircle, ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  onCtaClick: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onCtaClick }) => {
  const steps = [
    {
      number: '01',
      title: 'CONTACTA',
      subtitle: 'Envia\'ns un missatge.',
      description: 'Omple el formulari o envia\'ns un missatge amb les dades bàsiques del teu club per sol·licitar la vostra candidatura.',
      icon: Send,
    },
    {
      number: '02',
      title: 'PARLEM',
      subtitle: 'Coneixem el teu club i les seves necessitats.',
      description: 'Fem una trucada o reunió curta per entendre com funciona el vostre club i com HOOPIA us pot estalviar hores de feina.',
      icon: MessageCircle,
    },
    {
      number: '03',
      title: 'PROVA HOOPIA',
      subtitle: 'Comencem el pilot i construïm plegats.',
      description: 'Us acompanyem pas a pas en la posada en marxa per a la temporada 2026/27 sense cap cost per al club.',
      icon: PlayCircle,
    },
  ];

  return (
    <section id="com-funciona" className="py-20 sm:py-28 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3.5 py-1 rounded-full border border-orange-500/20 uppercase font-heading">
              Procés Àgil
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            FORMAR PART DEL PILOT <br />
            <span className="text-orange-600">ÉS MOLT SENZILL.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Tres passos clars per començar a transformar la gestió del teu club de bàsquet.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                id={`step-card-${step.number}`}
                className="p-7 sm:p-8 rounded-[32px] bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                {/* Step Top Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl sm:text-5xl font-black font-heading text-white">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700/60 text-orange-500 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-black font-heading tracking-tight text-white uppercase">
                    {step.title}
                  </h3>

                  <div className="text-xs font-bold text-orange-500 uppercase tracking-tight">
                    "{step.subtitle}"
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-1">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center gap-2 text-xs font-semibold text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  <span>Pas {idx + 1} de 3</span>
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
