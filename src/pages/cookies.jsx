import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Cookies() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 relative">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-6">
        
        {/* Redirection vers l'accueil */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-azeret text-xs uppercase text-zinc-500 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>[ Retour à l'Accueil ]</span>
        </button>

        <div className="border-b border-white/10 pb-6 mb-12">
          <h1 className="text-3xl md:text-4xl font-heming font-black uppercase tracking-tight">Politique Cookies</h1>
        </div>

        <div className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed space-y-10">
          
          <p>
            Le site necstore.com utilise des cookies et technologies similaires pour assurer son bon fonctionnement, 
            sécuriser les transactions et, avec votre accord, mesurer son audience.
          </p>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Cookies strictement nécessaires</h2>
            <p>
              Indispensables au fonctionnement du site (gestion de session, panier, sécurité). Ils ne nécessitent pas votre consentement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Cookies de mesure d’audience</h2>
            <p>
              Permettent d’établir des statistiques de fréquentation anonymisées. Ces cookies ne sont déposés qu’avec votre consentement explicite, 
              recueilli via le bandeau de consentement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Durée de conservation</h2>
            <p>
              La durée de vie des cookies n’excède pas treize (13) mois. Au-delà, votre consentement est à nouveau sollicité.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Gérer vos préférences</h2>
            <p>
              Vous pouvez à tout moment retirer votre consentement en effaçant les cookies depuis les paramètres de votre navigateur. 
              Cette action réinitialise le bandeau de consentement à votre prochaine visite.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}