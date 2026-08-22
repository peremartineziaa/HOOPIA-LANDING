import React from 'react';
import { 
  MessageSquare, FileSpreadsheet, Mail, CalendarX, FileWarning, 
  HelpCircle, AlertTriangle, ArrowDown, Sparkles
} from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const dispersedTools = [
    {
      name: 'WhatsApp',
      icon: MessageSquare,
      color: 'from-green-500/20 to-green-600/5 text-green-400 border-green-500/30',
      tag: 'Xats infinits',
      issue: 'Missatges perduts, fotos borroses de fitxes i pares preguntant el mateix 10 vegades.',
    },
    {
      name: 'Excel',
      icon: FileSpreadsheet,
      color: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30',
      tag: 'Fulls desfasats',
      issue: 'Cinc versions diferents del mateix document i dades desactualitzades cada setmana.',
    },
    {
      name: 'Correus',
      icon: Mail,
      color: 'from-blue-500/20 to-blue-600/5 text-blue-400 border-blue-500/30',
      tag: 'Bústies col·lapsades',
      issue: 'Cadenes de correus interminables on ningú sap quin és l\'últim fitxer adjunt vàlid.',
    },
    {
      name: 'Calendaris',
      icon: CalendarX,
      color: 'from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/30',
      tag: 'Descoordinació',
      issue: 'Canvis d\'última hora de pavelló o d\'horari que no arriben a temps a tothom.',
    },
    {
      name: 'Documents',
      icon: FileWarning,
      color: 'from-rose-500/20 to-rose-600/5 text-rose-400 border-rose-500/30',
      tag: 'Papers i fitxers dispersos',
      issue: 'Autoritzacions mèdiques, DNIs i fitxes repartides entre carpetes personals.',
    },
  ];

  return (
    <section id="problema" className="py-20 sm:py-28 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      {/* Background soft red/orange warning glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>La realitat del dia a dia</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            GESTIONAR UN CLUB NO HAURIA DE SER UN CAOS.
          </h2>

          <p className="text-base sm:text-lg text-orange-500 font-semibold uppercase tracking-tight">
            WhatsApp, Excel, correus, calendaris, documents...
          </p>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Quan la informació està repartida per tot arreu, coordinar el dia a dia del club consumeix massa temps.
          </p>
        </div>

        {/* Visual Composition of Dispersed Chaos */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {dispersedTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="p-5 rounded-[24px] bg-zinc-900 border border-zinc-800 flex flex-col justify-between relative group hover:border-zinc-700 transition-all duration-300 shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-zinc-800 border border-zinc-700/50 text-orange-500">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-base font-bold font-heading text-white uppercase tracking-tight">
                      {tool.name}
                    </h3>
                    <div className="text-[11px] font-bold text-orange-500 uppercase tracking-tight mt-0.5 mb-2">
                      {tool.tag}
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {tool.issue}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center gap-1.5 text-[10px] text-zinc-500 font-medium uppercase tracking-wider">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Dispers</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Central Dispersed Sensation Connector Visual */}
          <div className="my-8 flex flex-col items-center justify-center">
            <div className="h-10 w-[1px] bg-gradient-to-b from-zinc-700 to-orange-500" />
            <div className="p-2 rounded-full bg-orange-600/20 border border-orange-500 text-orange-500 animate-bounce">
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>

          {/* Highlighted Quote Box */}
          <div className="p-8 sm:p-10 rounded-[32px] bg-zinc-900 border border-zinc-800 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-orange-600/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-2">
              <Sparkles className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <blockquote className="text-2xl sm:text-3xl md:text-4xl font-black font-heading text-white tracking-tighter uppercase leading-snug">
                “Menys temps buscant informació.
                <br />
                <span className="text-orange-500">Més temps fent créixer el club.”</span>
              </blockquote>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
