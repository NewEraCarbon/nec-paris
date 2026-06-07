import React from 'react';
import { MoveRight } from 'lucide-react';
import { Link } from 'react-router-dom';
// import NavLogo from './navlogo';

const categories = [
  {
    id: 1,
    title: 'CADRES',
    subtitle: 'Aérodynamisme & Rigidité',
    image: '/assets/IMAGE_CADRE-removebg-preview.png',
    accentColor: 'group-hover:text-emerald-400',
    gradient: null,
    filter: 'frame',
  },
  {
    id: 2,
    title: 'ROUES',
    subtitle: 'Inertie minimale',
    image: '/assets/roval-detour.png',
    accentColor: 'group-hover:text-cyan-400',
    gradient: null,
    filter: 'wheel',
  },
  {
    id: 6,
    title: 'SELLES',
    subtitle: 'Confort millimétré',
    image: '/assets/selle-detour.png',
    accentColor: 'group-hover:text-red-400',
    gradient: null,
    filter: 'selles',
  },
  {
    id: 3,
    title: 'GROUPE',
    subtitle: 'Transmission & Précision',
    image: null,
    accentColor: 'group-hover:text-orange-400',
    gradient: 'linear-gradient(135deg, #1a1008 0%, #2a1f0e 40%, #111213 100%)',
    filter: null,
  },
  {
    id: 4,
    title: 'PÉDALIERS',
    subtitle: 'Puissance & Légèreté',
    image: null,
    accentColor: 'group-hover:text-rose-400',
    gradient: 'linear-gradient(135deg, #0e0e1a 0%, #16102a 40%, #111213 100%)',
    filter: null,
  },
];

const CategorySelection = () => {
  return (
    <section className="relative w-full min-h-[80vh] bg-[#111213] py-20 flex flex-col items-center justify-center overflow-hidden pb-15 md:pb-20">

      {/* =========================================
          LE BACKGROUND SIMPLE : MATRICE DE PIXELS RONDS
      ========================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff15_2px,transparent_1.5px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)]"></div>
      </div>

      {/* Gradient vertical de fond */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#111213] to-transparent pointer-events-none z-0" />

      {/* En-tête de la section */}
      <div className="text-center z-20 mb-12 md:mb-16 space-y-4 px-5">
        <h2 className="text-3xl md:text-6xl font-heming font-bold text-white uppercase tracking-tighter">
          Explorez <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">la gamme</span>
        </h2>
        <p className="text-zinc-500 font-azeret text-xs md:text-sm tracking-widest uppercase">
          Sélectionnez votre composant
        </p>
      </div>

      {/* =========================================
          LE CONTENEUR DES CARTES (RESPONSIVE AJUSTÉ)
      ========================================= */}
      {/* Modification ici : h-[80vh] min-h-[600px] sur mobile, et retour à md:h-[500px] md:min-h-0 sur PC */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-5 md:px-10 h-[80vh] min-h-[600px] md:min-h-0 md:h-[500px] flex flex-col md:flex-row gap-2 md:gap-6 md:-skew-x-6">

        {categories.map((cat) => {
          const isComingSoon = cat.id === 3 || cat.id === 4;
          const Wrapper = isComingSoon ? 'div' : Link;
          const wrapperProps = isComingSoon
            ? { key: cat.id, className: "group relative flex-1 h-full overflow-hidden cursor-default bg-zinc-900 transition-all duration-500 ease-in-out opacity-60" }
            : { key: cat.id, to: cat.filter ? `/catalogue?filter=${cat.filter}` : '/catalogue', className: "group relative flex-1 h-full overflow-hidden cursor-pointer bg-zinc-900 transition-all duration-500 ease-in-out hover:flex-[2.2]" };

          return (
            <Wrapper {...wrapperProps}>
              {cat.image ? (
                <>
                  <div
                    className="absolute inset-0 w-full h-full md:hidden bg-cover bg-center transition-all duration-600 opacity-62 group-hover:opacity-92"
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />
                  <div
                    className="hidden sm:flex absolute inset-[-40%] w-[150%] h-[150%] bg-cover bg-center skew-x-6 transition-all duration-600 opacity-62 group-hover:opacity-92"
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />
                </>
              ) : (
                <div
                  className="absolute inset-0 transition-opacity duration-600 opacity-80 group-hover:opacity-100"
                  style={{ background: cat.gradient }}
                />
              )}

              {/* Couche d'assombrissement */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/35 via-black/20 to-transparent mix-blend-multiply" />

              {/* Coming Soon overlay */}
              {isComingSoon && (
                <div className="absolute bottom-5 right-4 z-30 pointer-events-none md:skew-x-6">
                  <span className="font-azeret text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400">
                    COMING SOON...
                  </span>
                </div>
              )}

              {/* Contenu centré */}
              <div className="absolute inset-0 flex flex-col justify-end items-center pb-6 md:pb-8 px-3 md:skew-x-6">
                <p className="text-zinc-400 font-azeret text-[10px] md:text-xs uppercase tracking-[0.2em] mb-2 text-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {cat.subtitle}
                </p>
                <h3 className={`text-2xl md:text-base lg:text-xl xl:text-2xl font-heming font-bold text-white transition-colors duration-300 leading-tight text-center ${cat.accentColor}`}>
                  {cat.title}
                </h3>
              </div>
              {/* Bordure lumineuse au survol */}
              {!isComingSoon && (
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 transition-colors duration-500 pointer-events-none z-20" />
              )}
            </Wrapper>
          );
        })}

      </div>
    </section>
  );
};

export default CategorySelection;