import React from 'react';

const statsData = [
  {
    id: 1,
    value: '-60%',
    label: 'vs grandes marques EU',
    accent: 'from-cyan-400 to-blue-500',
    glow: 'group-hover:text-cyan-100'
  },
  {
    id: 2,
    value: 'Sub 7kg',
    label: 'ultralight',
    accent: 'from-emerald-400 to-cyan-400',
    glow: 'group-hover:text-emerald-100'
  },
  {
    id: 3,
    value: '2 ANS',
    label: 'Garantie constructeur',
    accent: 'from-purple-500 to-fuchsia-500',
    glow: 'group-hover:text-purple-100'
  },
  {
    id: 4,
    value: '48h',
    label: 'livraison France',
    accent: 'from-zinc-100 to-zinc-400',
    glow: 'group-hover:text-white'
  }
];

const Stats = () => {
  return (
    // bg-transparent permet au fond de pixels ronds du dessus de continuer ici sans coupure
    // py-14 réduit drastiquement la hauteur pour faire un bandeau compact
    <section className="relative w-full bg-transparent border-b border-white/5">
      
      <div className="relative z-10 w-full max-w-[1600px] mx-auto">
        
        {/* Grille responsiva de 4 colonnes */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
          
          {statsData.map((stat) => (
            <div 
              key={stat.id}
              className="group relative flex flex-col items-center text-center p-4 sm:p-6 border border-white/5 backdrop-blur-sm overflow-hidden hover:bg-white/[0.03] transition-all duration-500"
            >
              {/* Ligne lumineuse au survol */}
              <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r ${stat.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Halo lumineux */}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 sm:w-24 h-16 sm:h-24 bg-white/5 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

              {/* La Valeur - responsive text sizes */}
              <h3 className={`text-3xl sm:text-4xl md:text-5xl font-heming font-black text-white mb-2 tracking-tighter transition-colors duration-500 ${stat.glow}`}>
                {stat.value}
              </h3>
              
              {/* Le Label */}
              <p className="font-azeret text-[8px] sm:text-[10px] text-zinc-400 uppercase tracking-[0.2em] max-w-[160px] sm:max-w-[180px] leading-relaxed group-hover:text-zinc-300 transition-colors duration-500">
                {stat.label}
              </p>
              
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Stats;