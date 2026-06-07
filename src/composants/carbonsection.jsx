import React, { useState, useEffect, useRef } from 'react';

export default function CarbonSection() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const MAX_TRANSLATE_X = 42; // Le pourcentage maximum de déplacement
  const HEAD_START_RATIO = 1; // L'animation commence quand le top de la section est à 80% de l'écran

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Le décalage : au lieu de commencer à 0 (tout en haut), on commence à 80% de l'écran
      const headStart = windowHeight * HEAD_START_RATIO;
      const scrolled = headStart - rect.top;
      
      // La distance de scroll pour que l'animation passe de 0 à 100%
      const animationDistance = windowHeight * 0.8; 

      if (scrolled <= 0) {
        setScrollProgress(0);
        return;
      }

      // Limite la progression entre 0 et 1. Ça bloque net la lame à la fin.
      const progress = Math.min(scrolled / animationDistance, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const translateX = scrollProgress * MAX_TRANSLATE_X;

  return (
    // h-[300vh] donne l'espace parfait pour : l'entrée + l'animation + la pause de fin
    <div ref={containerRef} className="relative bg-[#111213]">

      {/* Conteneur Sticky */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* Grille technique de fond (CAO) */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />

        {/* ========================================================= */}
        {/* 1. LAYER DU DESSOUS : LES INFORMATIONS TECHNIQUES REVELEES */}
        {/* ========================================================= */}
        <div className="absolute left-0 sm:left-15 w-[62%] lg:w-1/2 h-full flex flex-col justify-center px-4 sm:px-8 lg:pr-20 z-10 lg:-skew-x-6 transform pt-16 sm:pt-0">
          <div className="lg:skew-x-6">

            <h2 className="text-[clamp(2rem,8vw,120px)] font-heming font-black text-white leading-[0.85] mb-4 sm:mb-8">
              PARTENAIRES <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600 tracking-tighter">
                OEM.
              </span>
            </h2>

            <p className="text-zinc-400 font-light text-[clamp(0.6rem,1.5vw,1rem)] tracking-tighter font-azeret leading-relaxed mb-4 sm:mb-10">
              Nos cadres sont produits par des fabricants OEM certifiés — dont <span className="text-white/80">Light Carbon</span> — qui opèrent selon un cahier des charges strict défini par NEC. Chaque pièce intègre de la fibre <span className="text-white/80">Toray</span>, référence mondiale en carbone haute performance. Le grade retenu dépend uniquement de votre usage et de vos objectifs.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 border-t border-white/10 pt-4 sm:pt-8">
              <div>
                <span className="block text-[clamp(1rem,3vw,2.5rem)] font-heming font-bold text-white mb-1">Toray</span>
                <span className="text-zinc-500 font-azeret text-[9px] uppercase tracking-widest">Fibre de référence</span>
              </div>
              <div>
                <span className="block text-[clamp(1rem,3vw,2.5rem)] font-heming font-bold text-white mb-1">OEM</span>
                <span className="text-zinc-500 font-azeret text-[9px] uppercase tracking-widest">Partenaires certifiés</span>
              </div>
              <div>
                <span className="block text-[clamp(1rem,3vw,2.5rem)] font-heming font-bold text-white mb-1">Audit</span>
                <span className="text-zinc-500 font-azeret text-[9px] uppercase tracking-widest">Contrôle à réception</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. AVANT-PLAN : LA LAME CARBONE + LE RIDEAU NOIR MASQUANT  */}
        {/* ========================================================= */}
        <div
          className="absolute inset-y-0 left-0 z-20 flex w-[160vw] will-change-transform"
          style={{
            transform: `translateX(${translateX}%)`,
            transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        >
          {/* Lame Carbone (Parallélogramme) */}
          <div
            className="w-[35vw] md:w-[25vw] h-full bg-repeat relative z-10 shadow-[30px_0_50px_rgba(0,0,0,0.8)]"
            style={{
              clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)',
              backgroundImage: `url('/assets/C-F.jpg')`,
              backgroundSize: '220px 220px'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#111213]/80 via-transparent to-[#111213]/40" />
            <div className="hidden sm:block absolute bottom-12 left-[30%] font-azeret text-[10px] text-white/40 tracking-[0.4em] uppercase [writing-mode:vertical-lr] select-none">
              OEM_CERTIFIED_TORAY
            </div>
          </div>

          {/* Le Rideau Noir */}
          <div
            className="w-[135vw] h-full bg-[#111213] -ml-[12vw] z-0 border-l border-white/5"
          />
        </div>

      </div>
    </div>
  );
}