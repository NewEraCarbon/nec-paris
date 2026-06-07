import React from 'react';

const team = [
    { name: 'MARTINO', role: "L'EXPERT", accent: 'border-emerald-500/20 text-emerald-400', bio: 'Spécialiste Light Carbon depuis 5 ans. Plus de 40 framesets éprouvés sur route. Communique directement en direct avec les ingénieurs des usines à Xiamen. Quand Martino valide une pièce, elle est indestructible.' },
    { name: 'BASILE', role: 'LE TRANCHANT', accent: 'border-cyan-500/20 text-cyan-400', bio: 'Sens commercial infaillible. Négocie les volumes et fixe les prix avec une exigence mathématique : la meilleure marge pour le client, pas pour nous. Si un coût ne passe pas son filtre, le produit dégage.' },
    { name: 'NOA', role: "L'ARCHITECTE", accent: 'border-fuchsia-500/20 text-fuchsia-400', bio: 'Chef d’orchestre opérationnel. Logistique internationale, certifications, relations fournisseurs, expérience client. De la sortie des moules de compression à votre atelier, chaque étape est millimétrée.' }
];

const timeline = [
    { year: '2023', text: 'Premiers protocoles chiffrés et ouverture des canaux avec les usines asiatiques.' },
    { year: '2024', text: 'Réception des échantillons de test. Analyse structurelle et pesée sur table basse (Verdict : 750g).' },
    { year: '2024', text: 'Immatriculation officielle de la SAS NEC Store sur le territoire français.' },
    { year: '2025', text: 'Validation terrain : Premier pop-up store physique à Paris, confrontation réelle.' },
    { year: 'AUJOURD\'HUI', text: 'L’accès direct à la performance brute. Sans intermédiaire. Pour vous.' }
];

export default function AboutPage() {
    return (
        <div className="pt-24 min-h-screen page-shell text-white">
            {/* Background Matrix */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff15_2px,transparent_1.5px)] bg-size-[32px_32px]"></div>
            </div>

            <div className="relative z-10 w-full max-w-[1600px] mx-auto px-10 lg:px-15 py-20">

                {/* MISSION SECTION */}
                <div className="mb-20">
                    <div className="w-full text-left">
                        <p className="font-azeret text-xs font-bold tracking-[0.3em] uppercase text-zinc-500 mb-4">Notre mission</p>
                        <h1 className="text-5xl md:text-7xl font-heming font-black leading-[0.9] uppercase mb-10">
                            Rendre la performance accessible.
                        </h1>
                    </div>

                    <div className="font-azeret text-zinc-400 text-base tracking-tight text-left space-y-6">
                        <p>
                            Le cyclisme est l'un des sports les plus passionnants qui soient. C'est aussi l'un des plus coûteux.
                        </p>
                        <p>
                            Aujourd'hui, accéder à un vélo performant ou à des composants haut de gamme implique souvent des dépenses disproportionnées. Entre les marges des intermédiaires, les coûts marketing et le poids des grandes marques, le prix final n'est plus toujours le reflet de la qualité réelle du produit.
                        </p>
                        <p>
                            Chez NEC Store, nous pensons que la performance ne devrait pas être réservée à une minorité.
                        </p>
                        <p>
                            Notre mission est simple : permettre à davantage de cyclistes d'accéder à des équipements de très haut niveau, sans payer le prix du prestige ou du marketing.
                        </p>
                    </div>
                </div>

                {/* MARCHÉ ASIATIQUE SECTION */}
                <div className="mb-25">
                    <h2 className="text-5xl md:text-7xl font-heming font-black leading-[0.9] uppercase mb-10">
                        Ouvrir les portes du marché asiatique.
                    </h2>

                    <div className="font-azeret text-zinc-400 text-base tracking-tight text-left space-y-6">
                        <p>
                            Depuis plusieurs années, certaines des meilleures usines de carbone au monde produisent des cadres, roues et composants d'une qualité remarquable.
                        </p>
                        <p>
                            Pourtant, acheter directement en Asie reste complexe : délais incertains, communication difficile, frais imprévus, absence de service après-vente et garanties limitées.
                        </p>
                        <p>
                            Nous avons créé NEC Store pour supprimer ces barrières.
                        </p>
                        <p>
                            Nous sélectionnons les fabricants, contrôlons les produits et prenons en charge toute la logistique afin que vous puissiez accéder à ces équipements en toute confiance.
                        </p>
                    </div>
                </div>

                {/* PERFORMANCE SANS RISQUES SECTION */}
                <div className="w-full">
                    <h2 className="text-5xl md:text-7xl font-heming font-black leading-[0.9] uppercase mb-10">
                        La performance sans les risques.
                    </h2>

                    <div className="font-azeret text-zinc-400 text-base tracking-tight text-left space-y-6">
                        <p>Lorsque vous commandez chez NEC Store, vous bénéficiez :</p>
                        <ul className="space-y-3 pl-4">
                            <li className="flex gap-3"><span className="text-white/30">—</span><span>d'une livraison rapide depuis une structure française ;</span></li>
                            <li className="flex gap-3"><span className="text-white/30">—</span><span>d'un interlocuteur unique en français ;</span></li>
                            <li className="flex gap-3"><span className="text-white/30">—</span><span>d'un service après-vente réactif ;</span></li>
                            <li className="flex gap-3"><span className="text-white/30">—</span><span>d'une garantie de 2 ans sur l'ensemble de nos produits ;</span></li>
                            <li className="flex gap-3"><span className="text-white/30">—</span><span>d'une sélection rigoureuse des équipements que nous proposons.</span></li>
                        </ul>
                        <p>Notre objectif n'est pas seulement de vendre du matériel.</p>
                        <p>Notre objectif est de rendre la haute performance plus accessible, plus transparente et plus simple pour tous les cyclistes.</p>
                    </div>
                </div>

                {/* ILS LEUR FONT CONFIANCE SECTION */}
                <div className="mt-25">
                    <h2 className="text-5xl md:text-7xl font-heming font-black leading-[0.9] uppercase mb-6">
                        Ils leur font confiance.
                    </h2>
                    <p className="font-azeret text-zinc-400 text-base tracking-tight text-left mb-12 max-w-3xl">
                        Les plus grands experts du cyclisme, vidéastes et compétiteurs indépendants ont mis à l'épreuve le matériel sur des milliers de kilomètres. Découvrez pourquoi ils considèrent les marques Light Carbon et Kore comme des références incontournables en termes de performance, de fiabilité et de rapport qualité-prix.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                id: 'nQv-9un6Cd8',
                                url: 'https://www.youtube.com/watch?v=nQv-9un6Cd8',
                                desc: "Construction d'un all-road ultime autour d'un cadre carbone chinois : un build complet qui prouve que le meilleur rapport qualité-prix ne vient pas des grandes marques européennes."
                            },
                            {
                                id: 'xplwefbz8ik',
                                url: 'https://www.youtube.com/watch?v=xplwefbz8ik',
                                desc: "Test express des roues carbone Kore 50mm. Verdict sans détour : elles sont bonnes. Un rapport qualité-prix imbattables, une paire de roues qui n'a rien à envier aux grandes marques."
                            },
                            {
                                id: 'c5nIgQ-UxDA',
                                url: 'https://www.youtube.com/watch?v=c5nIgQ-UxDA&t=472s',
                                desc: "Hambini, ingénieur spécialiste des cadres carbone, achète un frameset Light Carbon LCR017D directement chez le fabricant. Analyse technique pointue d'un rapport qualité-prix imbattable."
                            },
                            {
                                id: 'LUlHihI24yI',
                                url: 'https://www.youtube.com/watch?v=LUlHihI24yI&t=114s',
                                desc: "Un cycliste français construit un gravel monstre sous 8 kg pour moins de 2 000€ avec un cadre et des roues Light Carbon. Le résultat parle de lui-même."
                            }
                        ].map((video) => (
                            <a
                                key={video.id}
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group border border-white/5 bg-white/[0.01] overflow-hidden block hover:border-white/20 transition-colors duration-300"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                                        alt=""
                                        className="w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors duration-300">
                                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:bg-white/30 transition-colors duration-300">
                                            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <p className="font-azeret text-sm text-zinc-400 leading-relaxed text-center group-hover:text-zinc-300 transition-colors duration-300">
                                        {video.desc}
                                    </p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}