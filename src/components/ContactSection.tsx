import React, { useState } from 'react';
import { 
  Mail, Instagram, Send, CheckCircle2, Copy, Check, 
  Sparkles, ArrowRight, ShieldCheck, HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LeadFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<LeadFormData>({
    nom: '',
    cognoms: '',
    club: '',
    carrec: '',
    email: '',
    telefon: '',
    esportistes: '',
    missatge: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hoopia@outlook.es');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.nom.trim() || !formData.club.trim() || !formData.email.trim()) {
      setErrorMsg('Si us plau, omple els camps obligatoris (Nom, Club i Email).');
      return;
    }

    setIsSubmitting(true);

    // Save lead to localStorage for local persistence
    try {
      const existingLeads = JSON.parse(localStorage.getItem('hoopia_pilot_leads') || '[]');
      const newLead = {
        ...formData,
        submittedAt: new Date().toISOString(),
      };
      existingLeads.push(newLead);
      localStorage.setItem('hoopia_pilot_leads', JSON.stringify(existingLeads));
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF6800', '#FFA033', '#FFFFFF', '#16A34A'],
        });
      } catch {
        // confetti fallback
      }
    }, 600);
  };

  return (
    <section id="contacte" className="py-24 sm:py-32 bg-zinc-950 relative overflow-hidden bg-court-pattern">
      {/* Background glow */}
      <div className="absolute top-1/2 right-10 w-[550px] h-[550px] bg-orange-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-orange-500 bg-orange-500/10 px-3.5 py-1 rounded-full border border-orange-500/20 uppercase font-heading">
              Sol·licitud Programa Pilot
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter text-white uppercase leading-none">
            EL TEU CLUB POT SER <br />
            <span className="text-orange-600">UN DELS 2 PRIMERS.</span>
          </h2>

          <p className="text-base sm:text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Si vols conèixer HOOPIA i valorar si encaixa amb el teu club, parlem.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="p-7 rounded-[32px] bg-zinc-900 border border-zinc-800 space-y-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-orange-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                    Correu Oficial
                  </div>
                  <div className="text-lg font-bold text-white font-mono">
                    hoopia@outlook.es
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <a
                  href="mailto:hoopia@outlook.es?subject=Sol·licitud%20Club%20Pilot%20HOOPIA"
                  className="flex-1 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-black font-heading font-bold text-xs uppercase tracking-tight text-center transition-colors shadow-md"
                >
                  Enviar correu
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="py-3 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title="Copiar correu"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Copiat!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-zinc-400" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Instagram Card */}
            <div className="p-7 rounded-[32px] bg-zinc-900 border border-zinc-800 space-y-3 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-orange-500 shadow-md">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                    Missatge Directe
                  </div>
                  <div className="text-base font-bold text-white font-heading uppercase">
                    Instagram DM
                  </div>
                </div>
              </div>

              <p className="text-sm text-zinc-400 pt-1 leading-relaxed">
                També pots enviar-nos un DM a Instagram amb la paraula <strong className="text-orange-500">PILOT</strong>.
              </p>
            </div>

            {/* Direct Trust Notes */}
            <div className="p-6 rounded-[24px] bg-zinc-900/50 border border-zinc-800/80 space-y-2 text-xs text-zinc-400">
              <div className="flex items-center gap-2 text-zinc-300 font-semibold">
                <ShieldCheck className="w-4 h-4 text-orange-500" />
                <span>Privacitat i confidencialitat</span>
              </div>
              <p>
                Les dades proporcionades s'utilitzaran exclusivament per contactar amb la direcció del club sobre el programa pilot 2026/27.
              </p>
            </div>

          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-[32px] bg-zinc-900 border border-zinc-800 shadow-2xl relative">
              
              {submitted ? (
                /* Success State */
                <div className="py-12 px-4 text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-3 max-w-md mx-auto">
                    <h3 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase">
                      Gràcies per contactar amb HOOPIA.
                    </h3>
                    <p className="text-zinc-400 text-base leading-relaxed">
                      Revisarem la informació i ens posarem en contacte amb tu molt aviat per parlar del vostre club.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-800 border border-zinc-700/50 text-xs text-zinc-400 max-w-sm mx-auto">
                    Has registrat la candidatura per al club: <strong className="text-white">{formData.club || 'El teu club'}</strong>.
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        nom: '',
                        cognoms: '',
                        club: '',
                        carrec: '',
                        email: '',
                        telefon: '',
                        esportistes: '',
                        missatge: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-orange-500 hover:text-orange-400 underline"
                  >
                    Enviar una altra consulta
                  </button>
                </div>
              ) : (
                /* Lead Application Form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-zinc-800 pb-4">
                    <h3 className="text-2xl font-black font-heading text-white uppercase tracking-tight">
                      Formulari de Candidatura Pilot
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Omple el formulari per sol·licitar una de les 2 places pilot de la temporada 2026/27.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Nom & Cognoms */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                        Nom *
                      </label>
                      <input
                        id="form-input-nom"
                        type="text"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleInputChange}
                        placeholder="Ex. Jordi"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                        Cognoms
                      </label>
                      <input
                        id="form-input-cognoms"
                        type="text"
                        name="cognoms"
                        value={formData.cognoms}
                        onChange={handleInputChange}
                        placeholder="Ex. Roca i Pons"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Club & Càrrec */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                        Club de Bàsquet *
                      </label>
                      <input
                        id="form-input-club"
                        type="text"
                        name="club"
                        required
                        value={formData.club}
                        onChange={handleInputChange}
                        placeholder="Nom del teu club"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                        Càrrec dins del club
                      </label>
                      <input
                        id="form-input-carrec"
                        type="text"
                        name="carrec"
                        value={formData.carrec}
                        onChange={handleInputChange}
                        placeholder="Ex. Coordinador esportiu / President"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email & Telèfon */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        id="form-input-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="correu@club.cat"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                        Telèfon de contacte
                      </label>
                      <input
                        id="form-input-telefon"
                        type="tel"
                        name="telefon"
                        value={formData.telefon}
                        onChange={handleInputChange}
                        placeholder="600 00 00 00"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Nombre aproximat d'esportistes */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                      Nombre aproximat d'esportistes
                    </label>
                    <select
                      id="form-select-esportistes"
                      name="esportistes"
                      value={formData.esportistes}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    >
                      <option value="">Selecciona una franja aproximada...</option>
                      <option value="Menys de 50 esportistes">Menys de 50 esportistes</option>
                      <option value="50 - 100 esportistes">50 - 100 esportistes</option>
                      <option value="100 - 250 esportistes">100 - 250 esportistes</option>
                      <option value="250 - 500 esportistes">250 - 500 esportistes</option>
                      <option value="Més de 500 esportistes">Més de 500 esportistes</option>
                    </select>
                  </div>

                  {/* Missatge */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                      Missatge (Opcional)
                    </label>
                    <textarea
                      id="form-textarea-missatge"
                      name="missatge"
                      rows={3}
                      value={formData.missatge}
                      onChange={handleInputChange}
                      placeholder="Explica'ns una mica sobre la situació actual de gestió del vostre club..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="form-submit-pilot-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-xl font-heading font-bold text-base uppercase tracking-tight text-black bg-orange-600 hover:bg-orange-500 transition-all duration-300 shadow-lg shadow-orange-600/20 active:scale-[0.99] flex items-center justify-center gap-2.5 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Enviant sol·licitud...</span>
                      ) : (
                        <>
                          <span>Vull formar part del pilot</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
