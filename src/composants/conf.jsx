import React from 'react';

const trustPoints = [
  {
    id: '01',
    title: 'APPROBATION PRODUITS',
    text: 'Chaque article que nous mettons en ligne doit être durable, performant et abordable — trois critères non négociables. S\'il ne correspond pas à notre vision du cyclisme, il ne passe pas la sélection.',
    accent: 'bg-emerald-400',
    hash: 'APPRO-V1.0'
  },
  {
    id: '02',
    title: 'CERTIFICATIONS CE',
    text: 'Toutes nos pièces respectent la directive européenne 2001/95/CE et la norme EN 14781. Documents de conformité disponibles sur demande.',
    accent: 'bg-cyan-400',
    hash: 'CERT-EU-95'
  },
  {
    id: '03',
    title: 'PROXIMITÉ',
    text: 'Achetez sans crainte : notre SAV réactif répond vite, notre logistique française assure une livraison rapide. Un vrai interlocuteur, une vraie garantie — vous êtes entre de bonnes mains.',
    accent: 'bg-fuchsia-400',
    hash: 'LOC-FR-LIVE'
  }
];

export default function TrustSection() {
  return (
    <section className="relative w-full py-15 bg-[#111213] border-b border-white/5 overflow-hidden">
      
      {/* =========================================
          BACKGROUND : Grille CAO subtile
      ========================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-15">
        
        {/* =========================================
            HEADER : Titre et introduction
        ========================================= */}
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-heming font-black text-white leading-[0.9]">
              LA CONFIANCE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">
                SE MÉRITE.
              </span>
            </h2>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-10 mb-8 sm:mb-16">
          
          <div className="w-full pt-6 md:pt-10">
            <p className="text-zinc-400 font-light text-xs sm:text-lg leading-tight tracking-tight font-azeret">
              Chaque référence de notre catalogue engage notre réputation.
            </p>
            <p className="text-white/90 font-light text-xs sm:text-lg leading-tight tracking-tight font-azeret">Voilà les engagements que nous nous imposons.</p>
          </div>
        </div>

        {/* =========================================
            CARTES : Les 3 piliers
        ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {trustPoints.map((point) => (
            <div 
              key={point.id}
              className="group relative flex flex-col p-6 sm:p-10 bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-colors duration-500"
            >
              {/* Ligne d'accentuation en haut qui s'étend au survol */}
              {/* Ligne lumineuse au survol */}
              <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r ${point.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Numéro géant en filigrane */}
              <div className="absolute top-2 sm:top-4 right-3 sm:right-6 text-8xl sm:text-[120px] font-heming font-black text-white/[0.03] leading-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-500">
                {point.id}
              </div>

              <div className="relative z-10 flex flex-col h-full">
                {/* Numéro et Titre */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <h3 className="text-lg sm:text-2xl font-heming font-bold text-white tracking-wide">
                    {point.title}
                  </h3>
                </div>

                {/* Texte descriptif */}
                <p className="text-zinc-400 font-azeret text-xs sm:text-sm  mb-8 sm:mb-12 text-left">
                  {point.text}
                </p>

                {/* Faux code de contrôle / esthétique technique (poussé vers le bas) */}
                <div className="mt-auto pt-4 sm:pt-6 border-t border-white/10 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-azeret text-[9px] sm:text-[10px] tracking-[0.2em] text-white">PROTOCOLE</span>
                  <span className="font-azeret text-[8px] sm:text-[10px] tracking-widest text-zinc-500">{point.hash}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}