import React from 'react';
import Hero from '../composants/hero.jsx';
import CategorySelection from '../composants/p2.jsx';
import Stats from '../composants/stats.jsx';
import CarbonSection from '../composants/carbonsection.jsx';
import Confiance from '../composants/conf.jsx';
export default function Home() {
  return (
    <div className="page-shell min-h-screen w-full text-zinc-100 font-sans selection:bg-white selection:text-[#151719] overflow-hidden">
      <Hero />
      <CategorySelection />
      <Stats />
      <div className="hidden sm:block">
        <CarbonSection />
      </div>
      <Confiance />
    </div>
  );
};
