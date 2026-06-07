import React from 'react';
import { Zap, Wind, ShieldCheck } from 'lucide-react';

const Features = () => {
  return (
    <section className="py-16 sm:py-32 px-5 sm:px-8 bg-[#151719]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-16">
          <h3 className="text-xl sm:text-3xl font-light tracking-tighter">L'ingénierie dans les <span className="font-bold">détails.</span></h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 auto-rows-[200px] sm:auto-rows-[250px]">
          
          <div className="md:col-span-2 border border-white/10 bg-[#1c1f22] p-6 sm:p-10 flex flex-col justify-between group hover:border-zinc-500 transition-colors relative overflow-hidden rounded-none">
            <div className="absolute -right-10 -top-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
               <Wind size={200} strokeWidth={0.5} />
            </div>
            <Wind className="text-zinc-100 mb-6 relative z-10" size={24} strokeWidth={1} />
            <div className="relative z-10">
              <h4 className="text-lg sm:text-xl font-medium mb-2">Aérodynamisme Intégré</h4>
              <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-sm">Câblerie 100% invisible et profils de tubes tronqués (Kamm Tail) pour réduire la traînée de 15% face au vent.</p>
            </div>
          </div>

          <div className="border border-white/10 bg-[#1c1f22] p-6 sm:p-10 flex flex-col justify-between hover:border-zinc-500 transition-colors rounded-none">
            <Zap className="text-zinc-100 mb-6" size={24} strokeWidth={1} />
            <div>
              <h4 className="text-lg sm:text-xl font-medium mb-2">Réactivité</h4>
              <p className="text-xs sm:text-sm text-zinc-400 font-light">Bases asymétriques pour une relance explosive.</p>
            </div>
          </div>

          <div className="md:col-span-3 border border-white/10 bg-[#1c1f22] p-6 sm:p-10 flex flex-col md:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 hover:border-zinc-500 transition-colors rounded-none">
            <div className="flex items-start sm:items-center gap-4 sm:gap-6 mb-4 md:mb-0 w-full sm:flex-1">
               <div className="w-10 sm:w-12 h-10 sm:h-12 border border-white/20 flex items-center justify-center bg-[#151719] flex-shrink-0">
                  <ShieldCheck size={20} strokeWidth={1} />
               </div>
               <div className="flex-1">
                 <h4 className="text-base sm:text-xl font-medium">Certification ISO 4210</h4>
                 <p className="text-xs sm:text-sm text-zinc-400 font-light">Garantie 5 ans sur l'ensemble de nos cadres et fourches.</p>
               </div>
            </div>
            <button className="text-[8px] sm:text-[10px] uppercase tracking-widest font-mono border-b border-zinc-600 hover:border-white transition-colors pb-1 whitespace-nowrap">
              Voir les tests
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;