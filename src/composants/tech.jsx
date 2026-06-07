import React, { useEffect, useState } from 'react';

const Tech = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // On repasse sur le fond bg-gray-600 comme demandé
    <section className="relative py-32 flex flex-col items-center bg-[#111213] overflow-hidden border-y border-white/10">
      
      {/* 2. LE TROU CENTRAL (La Fenêtre 3D) */}
      <div className="relative w-full max-w-2xl h-50 md:h-112.5 -skew-x-6 overflow-hidden bg-black shadow-2xl group mx-4">
        
        {/* LA TEXTURE CARBONE (La vraie correction pour le scroll) */}
        {/* J'ai mis -inset-[100%] pour que l'image soit géante. Ainsi, on a la place de la faire glisser. */}
        <div 
          className="absolute -inset-full opacity-80 skew-x-6"
          style={{
            /* COMMENT UTILISER TA TEXTURE : 
               Place ton image dans le dossier "public" de ton projet Vite.
               Puis remplace le lien URL ci-dessous par : url('/nom-de-ton-image.jpg') 
            */
            backgroundImage: `url('/assets/AdobeStock_224319891.jpeg')`,
            backgroundSize: '750px', // Change cette valeur (ex: cover, ou 800px) selon la taille de ton image
            backgroundRepeat: 'repeat',
            
            /* C'est ça qui la fait bouger vers la DROITE au scroll (le "+" et le scrollY) */
            transform: `translateX(${scrollY * 0.4}px)`,
          }}
        ></div>

        {/* LES OMBRES PROFONDES DU TROU */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_30px_100px_rgba(0,0,0,1)] z-10"></div>
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] z-10"></div>

        {/* LE VÉLO (Au centre du trou) */}
        <div className="absolute inset-0 z-20 flex items-center justify-center skew-x-6">
            
            {/* L'emplacement pour ton Vélo */}
            <div className="w-full h-full flex items-center justify-center drop-shadow-[0_40px_50px_rgba(0,0,0,0.9)]">
              <img src="/assets/Screenshot 2026-05-13 230134.png" alt="Vélo en 3D" className="max-w-full max-h-full object-contain" loading="lazy" />
            </div>
            
        </div>
      </div>

      {/* 3. LES STATISTIQUES (En bas, sous le trou) */}
      <div className="relative z-10 grid grid-cols-2 gap-24 mt-16 text-center border-t border-gray-500 pt-12">
        <div>
          <p className="text-5xl font-light mb-1 text-white">780<span className="text-xl text-gray-300">g</span></p>
          <p className="text-[10px] uppercase tracking-[0.2em] font-mono text-gray-300">Poids (Taille M)</p>
        </div>
        <div>
          <p className="text-5xl font-light mb-1 text-white">142<span className="text-xl text-gray-300">Nm</span></p>
          <p className="text-[10px] uppercase tracking-[0.2em] font-mono text-gray-300">Rigidité Boîtier</p>
        </div>
      </div>

    </section>
  );
};

export default Tech;