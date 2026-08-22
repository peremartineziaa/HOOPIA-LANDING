import React, { useState } from 'react';
import { 
  Users, Calendar, Bell, FileText, CheckCircle2, 
  MapPin, Clock, Shield, ChevronRight, Activity, Smartphone, Laptop
} from 'lucide-react';
import { HoopiaLogo } from './HoopiaLogo';

interface AppMockupPreviewProps {
  interactive?: boolean;
  activeTab?: 'coordinator' | 'mobile' | 'match';
  onTabChange?: (tab: 'coordinator' | 'mobile' | 'match') => void;
  className?: string;
}

export const AppMockupPreview: React.FC<AppMockupPreviewProps> = ({
  interactive = true,
  activeTab: controlledTab,
  onTabChange,
  className = '',
}) => {
  const [internalTab, setInternalTab] = useState<'coordinator' | 'mobile' | 'match'>('coordinator');
  const currentTab = controlledTab || internalTab;

  const handleTabSelect = (tab: 'coordinator' | 'mobile' | 'match') => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalTab(tab);
    }
  };

  return (
    <div className={`w-full flex flex-col items-center ${className}`}>
      {/* View Selector Tabs (if interactive) */}
      {interactive && (
        <div className="flex items-center justify-center p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 mb-6 sm:mb-8 shadow-xl max-w-md w-full">
          <button
            id="mockup-tab-coord"
            onClick={() => handleTabSelect('coordinator')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
              currentTab === 'coordinator'
                ? 'bg-orange-600 text-black font-bold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Laptop className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Dashboard Club</span>
          </button>
          <button
            id="mockup-tab-mobile"
            onClick={() => handleTabSelect('mobile')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
              currentTab === 'mobile'
                ? 'bg-orange-600 text-black font-bold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>App Mòbil</span>
          </button>
          <button
            id="mockup-tab-match"
            onClick={() => handleTabSelect('match')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
              currentTab === 'match'
                ? 'bg-orange-600 text-black font-bold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Partit</span>
          </button>
        </div>
      )}

      {/* Main Mockup Container */}
      <div className="relative w-full max-w-5xl rounded-[32px] bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden">
        
        {/* Window Chrome Header for Dashboard/Web */}
        {currentTab === 'coordinator' && (
          <div className="px-4 py-3 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-zinc-500 hidden sm:inline">
                hoopia.app/panell-coordinacio
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-zinc-400 bg-zinc-800 px-2.5 py-0.5 rounded-full border border-zinc-700">
                Temporada 2026/27
              </span>
            </div>
          </div>
        )}

        {/* Tab 1: Coordinator Dashboard (Desktop View) */}
        {currentTab === 'coordinator' && (
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[460px] text-left">
            {/* Sidebar */}
            <div className="hidden md:flex md:col-span-3 lg:col-span-3 bg-zinc-950 border-r border-zinc-800 p-4 flex-col justify-between">
              <div className="space-y-6">
                <div className="px-2 py-1">
                  <HoopiaLogo size="sm" />
                </div>
                
                <nav className="space-y-1">
                  {[
                    { name: 'Inici', icon: Activity, active: true },
                    { name: 'Equips', icon: Users, active: false },
                    { name: 'Calendari', icon: Calendar, active: false },
                    { name: 'Comunicacions', icon: Bell, active: false },
                    { name: 'Documents', icon: FileText, active: false },
                    { name: 'Famílies', icon: Shield, active: false },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                        item.active
                          ? 'bg-orange-600 text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </nav>
              </div>

              {/* User indicator */}
              <div className="pt-4 border-t border-zinc-800 flex items-center gap-2.5 px-2">
                <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-xs font-bold text-black">
                  CO
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Coordinador Esportiu</div>
                  <div className="text-[10px] text-zinc-400">Club de Bàsquet</div>
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="col-span-1 md:col-span-9 lg:col-span-9 p-4 sm:p-6 space-y-5 bg-zinc-900">
              {/* Header Greeting */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-zinc-800">
                <div>
                  <h4 className="text-lg sm:text-xl font-bold font-heading text-white">
                    Bon dia, coordinador!
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Això és el que passa avui al teu club.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Club Actiu
                  </span>
                </div>
              </div>

              {/* Metric Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-orange-500/40 transition-colors">
                  <div className="text-[11px] text-zinc-400 font-medium">Entrenaments avui</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">8</div>
                  <div className="text-[10px] text-orange-500 mt-0.5 font-medium">8 equips en pista</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-orange-500/40 transition-colors">
                  <div className="text-[11px] text-zinc-400 font-medium">Partits cap de setmana</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">12</div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">7 local / 5 visitant</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-orange-500/40 transition-colors">
                  <div className="text-[11px] text-zinc-400 font-medium">Avisos del club</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">5</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5 font-medium">100% notificats</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-orange-500/40 transition-colors">
                  <div className="text-[11px] text-zinc-400 font-medium">Convocatòries</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">94%</div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">Confirmades per famílies</div>
                </div>
              </div>

              {/* Two Column Layout: Events & Messages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Events list */}
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Pròxims entrenaments
                    </span>
                    <span className="text-[11px] text-orange-500 font-semibold">Avui</span>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-white">Cadet A Masculí</div>
                        <div className="text-[10px] text-zinc-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-orange-500" /> 18:30 - 20:00 · Pista 1
                        </div>
                      </div>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-medium px-2 py-0.5 rounded-full">
                        12/12 jugadors
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-white">Júnior Femení</div>
                        <div className="text-[10px] text-zinc-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-orange-500" /> 20:00 - 21:30 · Pista 2
                        </div>
                      </div>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-medium px-2 py-0.5 rounded-full">
                        10/11 jugadors
                      </span>
                    </div>
                  </div>
                </div>

                {/* Communications list */}
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Últimes Comunicacions
                    </span>
                    <span className="text-[11px] text-zinc-400">Temps real</span>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-start gap-2.5">
                      <div className="p-1.5 rounded-lg bg-orange-500/20 text-orange-500 mt-0.5">
                        <Bell className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white truncate">
                          Canvi d'horari partit dissabte
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          Enviat a famílies Cadet A · Fa 35 min
                        </div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-start gap-2.5">
                      <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 mt-0.5">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white truncate">
                          Revisió mèdica temporada 26/27
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          Documentació penjada · Fa 2 h
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Mobile Smartphone App View */}
        {currentTab === 'mobile' && (
          <div className="p-6 sm:p-10 flex flex-col md:flex-row items-center justify-center gap-8 bg-zinc-900">
            {/* Phone Mockup Frame */}
            <div className="w-full max-w-[320px] rounded-[36px] bg-zinc-950 border-4 border-zinc-800 p-3.5 shadow-2xl relative overflow-hidden">
              {/* Dynamic Island / Speaker Notch */}
              <div className="w-24 h-4 bg-zinc-900 rounded-full mx-auto mb-3" />
              
              {/* App Screen Content */}
              <div className="space-y-4 text-left">
                {/* Mobile App Header */}
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <HoopiaLogo size="sm" />
                  <div className="w-7 h-7 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                    <Bell className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Player Profile Card */}
                <div className="p-3.5 rounded-2xl bg-zinc-900 border border-orange-500/30 shadow-md">
                  <div className="text-[11px] text-zinc-400">Hola, família!</div>
                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-orange-600 text-black flex items-center justify-center font-black text-xs">
                        23
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white font-heading">Marc Martínez</div>
                        <div className="text-[10px] text-zinc-400">Cadet A Masculí</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/30">
                      JUGADOR
                    </span>
                  </div>
                </div>

                {/* Next Training */}
                <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center justify-between">
                    <span>Proper entrenament</span>
                    <span className="text-orange-500 font-semibold text-[10px]">AVUI</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-200">
                    <Clock className="w-3.5 h-3.5 text-orange-500" />
                    <span>18:30 - 20:00 h</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Pavelló Municipal d'Esports</span>
                  </div>
                </div>

                {/* Next Match */}
                <div className="p-3.5 rounded-2xl bg-orange-500/10 border border-orange-500/30 space-y-2">
                  <div className="text-[11px] font-bold text-orange-500 uppercase tracking-wider flex items-center justify-between">
                    <span>Proper partit de lliga</span>
                    <span className="text-[10px] bg-orange-600 text-black px-2 py-0.2 rounded-full font-bold">Jor. 4</span>
                  </div>
                  <div className="text-xs font-semibold text-white">
                    Club Bàsquet vs Rival Visitant
                  </div>
                  <div className="text-[11px] text-zinc-300">
                    📅 Dissabte · 11:00 h
                  </div>
                  <div className="pt-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      Convocatòria Confirmada
                    </div>
                  </div>
                </div>

                {/* Mobile Tab Bar */}
                <div className="pt-2 border-t border-zinc-800 grid grid-cols-4 gap-1 text-center">
                  <div className="py-1 flex flex-col items-center text-orange-500">
                    <Activity className="w-4 h-4" />
                    <span className="text-[9px] font-bold mt-0.5">Inici</span>
                  </div>
                  <div className="py-1 flex flex-col items-center text-zinc-400">
                    <Calendar className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Agenda</span>
                  </div>
                  <div className="py-1 flex flex-col items-center text-zinc-400">
                    <Bell className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Avisos</span>
                  </div>
                  <div className="py-1 flex flex-col items-center text-zinc-400">
                    <Users className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Equip</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile App Description */}
            <div className="max-w-md text-left space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/10 text-orange-500 border border-orange-500/20 uppercase tracking-tight">
                Experiència Famílies i Jugadors
              </span>
              <h4 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase tracking-tight">
                Tota la informació del teu fill/a al palmell de la mà.
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Adéu als dubtes de dissabte al matí i als centenars de missatges perduts. Les famílies tenen horaris, seus de partit, convocatòries i comunicats oficials del club actualitzats en temps real.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Confirmació d'assistència a partits en 1 sol toc</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Ubicació i hora exacte del pavelló de joc</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Notificacions oficials sense soroll de xat</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Match & Convocation Card */}
        {currentTab === 'match' && (
          <div className="p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-center gap-8 bg-zinc-900">
            {/* Interactive Match Card Mockup */}
            <div className="w-full max-w-md rounded-2xl bg-zinc-950 border border-zinc-800 p-5 sm:p-6 shadow-2xl space-y-5 text-left">
              {/* Header Match Tag */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-orange-600 text-black text-xs font-black tracking-wide font-heading uppercase">
                  PRÒXIM PARTIT
                </span>
                <span className="text-xs font-semibold text-zinc-400">
                  Lliga Territorial Cadet
                </span>
              </div>

              {/* Matchup Teams */}
              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
                <div className="text-center flex-1">
                  <div className="w-12 h-12 mx-auto rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center font-bold text-sm text-orange-500 mb-1.5">
                    LOCAL
                  </div>
                  <div className="text-xs font-bold text-white">El Teu Club</div>
                  <div className="text-[10px] text-zinc-400">Cadet A</div>
                </div>

                <div className="px-3 text-center">
                  <div className="text-base font-black text-orange-500 font-heading">VS</div>
                  <div className="text-[10px] text-zinc-400 font-mono">11:00 h</div>
                </div>

                <div className="text-center flex-1">
                  <div className="w-12 h-12 mx-auto rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-sm text-zinc-300 mb-1.5">
                    RIVAL
                  </div>
                  <div className="text-xs font-bold text-zinc-200">Club Rival</div>
                  <div className="text-[10px] text-zinc-400">Cadet A</div>
                </div>
              </div>

              {/* Match Details */}
              <div className="space-y-2 text-xs text-zinc-300 bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  <span>Dissabte, 12 d'octubre · 11:00 h (Convocatòria: 10:00 h)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>Pavelló Municipal Els Saioners</span>
                </div>
              </div>

              {/* Attendance Buttons Simulation */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-zinc-300">
                  Estat de la convocatòria:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button className="py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Assistiré (11)</span>
                  </button>
                  <button className="py-2.5 px-3 rounded-xl bg-zinc-800 text-zinc-400 font-medium text-xs flex items-center justify-center gap-1.5 hover:bg-zinc-700">
                    <span>Baixa (1)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Explanatory notes */}
            <div className="max-w-md text-left space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/10 text-orange-500 border border-orange-500/20 uppercase tracking-tight">
                Organització de Partits
              </span>
              <h4 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase tracking-tight">
                Convocatòries clares, sense perseguir ningú.
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Els entrenadors preparen la convocatòria amb 1 clic. Les famílies reben l'avís immediat i confirmen si el jugador podrà assistir o si està de baixa, amb horari exacte de trobada.
              </p>
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="text-xs font-bold text-white flex items-center justify-between">
                  <span>Temps d'estalvi per partit</span>
                  <span className="text-orange-500">Més del 80%</span>
                </div>
                <div className="text-xs text-zinc-400">
                  Sense trucades d'última hora ni llistes manuals de WhatsApp.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
