import React, { useState } from 'react';
import { 
  Building2, Compass, Award, Heart, Check, Users, Sparkles
} from 'lucide-react';

export const AudienceSection: React.FC = () => {
  const [activeRole, setActiveRole] = useState<number>(0);

  const roles = [
    {
      id: 'directives',
      title: 'DIRECTIVES',
      tagline: 'Una visió més clara del club i del seu funcionament.',
      icon: Building2,
      roleDescription: 'Presidents, secretaris i membres de la junta directiva.',
      benefits: [
        'Panell global de l\'estat de tots els equips del club',
        'Centralització de la documentació oficial i assegurances',
        'Control i tranquil·litat sobre la gestió operativa',
      ],
      quoteTag: 'Visió i control global',
    },
    {
      id: 'coordinadors',
      title: 'COORDINADORS',
      tagline: 'Menys temps coordinant informació i més temps gestionant esport.',
      icon: Compass,
      roleDescription: 'Direcció esportiva i coordinació de pistes i categories.',
      benefits: [
        'Organització ràpida d\'horaris de pistes i entrenaments',
        'Assignació clara d\'entrenadors i equips',
        'Avisos generals i canvis de calendari en un sol clic',
      ],
      quoteTag: 'Eficiència esportiva',
    },
    {
      id: 'entrenadors',
      title: 'ENTRENADORS',
      tagline: 'La informació que necessiten, quan la necessiten.',
      icon: Award,
      roleDescription: 'Cos tècnic, primers i segons entrenadors.',
      benefits: [
        'Convocatòries i confirmacions d\'assistència immediates',
        'Llistes d\'assistència a entrenaments i partits',
        'Contacte directe amb el seu grup d\'esportistes',
      ],
      quoteTag: 'Focus en la pista',
    },
    {
      id: 'families',
      title: 'FAMÍLIES',
      tagline: 'Una manera més senzilla d\'estar informades.',
      icon: Heart,
      roleDescription: 'Pares, mares, tutors i els mateixos jugadors/es.',
      benefits: [
        'Horaris i ubicacions dels partits sempre actualitzats',
        'Confirmació de viatges i partits sense grups caòtics',
        'Informació directa i oficial de la vida del club',
      ],
      quoteTag: 'Tranquil·litat i claredat',
    },
  ];

  return (
    <section id="per-a-qui" className="py-20 sm:py-28 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      {/* Background glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-orange-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3.5 py-1 rounded-full border border-orange-500/20 uppercase font-heading">
              Tots els integrants del club
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            UN CLUB. MOLTES PERSONES. <br />
            <span className="text-orange-600">UNA SOLA PLATAFORMA.</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Cada rol té unes necessitats específiques. HOOPIA ofereix l'experiència ideal per a cadascun d'ells.
          </p>
        </div>

        {/* 4 Audience Cards */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, idx) => {
            const Icon = role.icon;
            const isSelected = activeRole === idx;
            return (
              <div
                key={role.id}
                id={`audience-card-${role.id}`}
                onClick={() => setActiveRole(idx)}
                className={`cursor-pointer p-6 sm:p-7 rounded-[32px] transition-all duration-300 flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-zinc-900 border-orange-600 shadow-xl shadow-orange-600/10 scale-[1.02]'
                    : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="space-y-4">
                  {/* Icon and Tag */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-orange-600 text-black shadow-md'
                          : 'bg-zinc-800 text-orange-500 border border-zinc-700/60'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tight bg-zinc-800 px-2.5 py-1 rounded-full border border-zinc-700/50">
                      {role.quoteTag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-black font-heading tracking-tight text-white uppercase">
                    {role.title}
                  </h3>

                  {/* Highlighted Quote from Prompt */}
                  <div className="p-3.5 rounded-2xl bg-zinc-800/50 border border-zinc-700/50">
                    <p className="text-xs font-semibold text-orange-400 leading-snug">
                      "{role.tagline}"
                    </p>
                  </div>

                  {/* Bullet Benefits */}
                  <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-zinc-300">
                    {role.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                  <span>{role.roleDescription}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
