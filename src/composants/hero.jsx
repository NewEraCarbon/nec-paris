import React from 'react';
import { Link } from 'react-router-dom';
import { MoveRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] lg:h-screen overflow-hidden bg-[#151719] flex flex-col justify-center lg:justify-start">
      
      {/* COUCHES D'ARRIÈRE-PLAN */}

      {/* NEC Logo watermark — grille espacée, scintillement logo par logo R→L */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="nec-monogram-grid">
          {Array.from({ length: 360 }).map((_, i) => (
            <img
              key={i}
              src="/assets/logo2x2.png"
              alt=""
              className="nec-monogram-logo"
              style={{ animationDelay: `${(14 - (i % 15)) * 0.22}s` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_10%,transparent_100%)]"></div>
      {/* Voile radial sur la zone vélo pour écraser les logos derrière lui */}
      <div className="absolute inset-0 pointer-events-none z-[1]" style={{ background: 'radial-gradient(ellipse 55% 80% at 78% 50%, #151719 10%, transparent 70%)' }}></div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-200 h-200 bg-cyan-900/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between px-5 sm:px-10 lg:px-15 h-full">

        {/* =========================================
            CONTENEUR PRINCIPAL (Mobile: Flux vertical réorganisé)
        ========================================= */}
        <div className="flex flex-col items-start text-left z-20s pt-24 pb-10 lg:pt-0 lg:justify-center lg:h-full w-full lg:max-w-xl xl:max-w-2xl">
          
          {/* 1. L'IMAGE EN PREMIER SUR MOBILE */}
          <div className="block lg:hidden relative w-full h-[40vh] mb-6 overflow-hidden z-0">
            <img
              src="/assets/hero-bike.png"
              alt="Vélo carbone NEC Paris vue mobile"
              onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
              className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-full h-full object-contain opacity-90 drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            />
          </div>

          {/* 2. LE TITRE EN GROS (Aligné à gauche) */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl z-10 font-heming font-black uppercase tracking-tighter leading-[1.1] sm:leading-tight lg:leading-[1.05] text-white w-full">
            La nouvelle ère <br className="hidden lg:block"/>
            du cyclisme.
          </h1>

          {/* 3. LE SOUS-TITRE (Aligné à gauche) */}
          <p className="text-zinc-400 font-light text-sm md:text-base tracking-tighter font-azeret mt-4 mb-6 z-25 max-w-md sm:max-w-lg lg:max-w-none" style={{ textShadow: '0 0 18px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.95), 0 2px 6px rgba(0,0,0,1)' }}>
            Un cahier des charges draconien, validé en soufflerie et par des cycles de tests qualité rigoureux. <br className="hidden sm:block"/>
            La performance de haut niveau, enfin accessible sans compromis financier.
          </p>

          {/* 4. LE BOUTON (En bas à droite sur mobile, à gauche sur PC) */}
          <div className="w-full sm:w-auto flex justify-end lg:justify-start z-40">
            <Link to="/catalogue" className="group w-full sm:w-auto font-heming relative bg-emerald-50/5 border border-white/10 text-white transition-all px-6 py-4 md:px-10 md:py-5 shadow-[0_10px_40px_rgba(0,0,0,0.5)] rounded-lg hover:bg-emerald-50/8 active:scale-95 md:hover:scale-103 duration-300 inline-flex">
              <div className="flex items-center justify-center gap-3 text-xs uppercase tracking-widest font-bold">
                <div className='pt-1'>
                  Explorer le catalogue
                </div>
                <MoveRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

        </div>

        {/* =========================================
            L'IMAGE SUR ORDINATEUR
        ========================================= */}
        <div className="hidden lg:absolute lg:-bottom-20 lg:right-0 xl:right-10 z-0 lg:h-full lg:flex items-center justify-end pointer-events-none lg:w-1/2">
          <img
            src="/assets/hero-bike.png"
            alt="Vélo carbone NEC Paris vue de profil"
            onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
            className="h-[85vh] max-h-[82%] opacity-82 w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] pointer-events-auto transition-all duration-500"
          />
        </div>

      </div>

      {/* Le dégradé du bas */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#111213] to-transparent pointer-events-none z-30"></div>

    </section>
  );
};

export default Hero;