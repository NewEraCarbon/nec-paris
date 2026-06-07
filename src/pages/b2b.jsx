import React, { useState } from 'react';

const advantages = [
    { id: '01', title: 'TARIFS DÉGRESSIFS', text: "Jusqu'à -20% selon votre volume mensuel de commandes." },
    { id: '02', title: 'COMPTE DÉDIÉ', text: 'Historique des commandes, devis rapides en 2h, et ligne directe avec notre équipe.' },
    { id: '03', title: 'LIVRAISON EXPRESS', text: 'Priorité absolue sur la préparation logistique. Livraison 24h garantie en France.' }
];

const tiers = [
    { id: ' #01', qty: '1 à 4 pièces', discount: 'Prix public', popular: false },
    { id: ' #02', qty: '5 à 9 pièces', discount: '-10%', popular: false },
    { id: ' #03', qty: '10 à 19 pièces', discount: '-15%', popular: true },
    { id: ' #04', qty: '20 pièces et +', discount: '-20%', popular: false }
];

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

export default function B2BPage() {
    const [formData, setFormData] = useState({ name: '', company: '', email: '', volume: '', message: '' });
    const [isSending, setIsSending] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSending(true);
        setErrorMessage('');
        try {
            const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ ...formData, _subject: 'Demande B2B - NEC Store' }),
            });
            if (response.ok) {
                setIsSubmitted(true);
            } else {
                setErrorMessage("Erreur serveur. Veuillez nous contacter directement à contact@necparis.com");
            }
        } catch {
            setErrorMessage("Erreur réseau. Vérifiez votre connexion et réessayez.");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="pt-24 min-h-screen page-shell text-white">
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff15_2px,transparent_1.5px)] bg-size-[32px_32px]"></div>
            </div>

            <div className="relative z-10 w-full max-w-400 px-5 sm:px-10 lg:px-15 py-10 sm:py-20">

                <div>
                    <div className="w-full text-left">
                        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-heming font-black leading-[0.85] uppercase">
                            PROGRAMME B2B
                        </h1>
                        <h2 className="text-3xl sm:text-5xl md:text-6xl font-heming font-bold tracking-tight uppercase mt-4 sm:mt-8 text-white/60 mb-3">
                            Avantages.
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
                    {advantages.map((adv) => (
                        <div key={adv.id} className="p-5 sm:p-8 border-l-4 border-cyan-800 bg-white/[0.01] hover:bg-white/3 transition-colors">
                            <h3 className="text-lg sm:text-xl font-heming font-bold mb-3 tracking-wide">{adv.title}</h3>
                            <p className="font-azeret text-xs sm:text-sm text-zinc-400">{adv.text}</p>
                        </div>
                    ))}
                </div>

                <div className="mb-12 sm:mb-18">
                    <div className="w-full text-left">
                        <h2 className="text-3xl sm:text-5xl md:text-6xl font-heming font-bold tracking-tight uppercase mt-4 sm:mt-8 text-white/60 mb-3">
                            Tarifs.
                        </h2>
                    </div>

                    <div className="relative z-10 w-full max-w-[1600px] mx-auto px-0">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#3A3A3A]">
                            {tiers.map((tier, index) => (
                                <div key={index} className="relative border border-[#3A3A3A] py-4 px-4 sm:px-6 bg-[#111213] hover:bg-white/3 transition-colors flex flex-col justify-between">
                                    <div>
                                        <span className="font-azeret text-zinc-500 text-[10px] uppercase tracking-wider">Palier</span>
                                        <span className="font-azeret text-zinc-500 text-[10px] uppercase tracking-wider">{tier.id}</span>
                                        <span className="font-azeret text-base sm:text-lg text-white font-medium block">{tier.qty}</span>
                                    </div>
                                    <div>
                                        <span className="font-azeret text-zinc-500 text-[10px] uppercase tracking-wider block">Remise</span>
                                        <span className="text-2xl sm:text-3xl font-heming font-black text-white uppercase">{tier.discount}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="max-w-3xl border-t border-white/10 pt-8 sm:pt-10 mx-auto px-5 sm:px-0">
                    <h2 className="text-2xl sm:text-4xl font-heming font-black uppercase mb-6 sm:mb-10">Parlons de votre projet</h2>

                    {isSubmitted ? (
                        <div className="flex flex-col items-center gap-4 py-12 text-center">
                            <span className="font-azeret text-xs text-emerald-400 uppercase tracking-widest">Demande reçue</span>
                            <p className="font-heming text-2xl font-black uppercase">Nous vous répondons sous 2h.</p>
                            <button onClick={() => { setIsSubmitted(false); setFormData({ name: '', company: '', email: '', volume: '', message: '' }); }} className="font-azeret text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest underline transition-colors">
                                Nouvelle demande
                            </button>
                        </div>
                    ) : (
                        <form className="space-y-4 sm:space-y-6 font-heming" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Nom et prénom" required className="w-full bg-white/[0.02] border border-white/10 px-4 sm:px-5 py-3 sm:py-4 text-sm text-white placeholder-zinc-600 rounded-lg focus:outline-none focus:border-cyan-950 transition-colors" />
                                <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Nom de l'entreprise" className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 sm:px-5 py-3 sm:py-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-950 transition-colors" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Adresse email" required className="w-full rounded-lg bg-white/[0.02] border border-white/10 px-4 sm:px-5 py-3 sm:py-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-950 transition-colors" />
                                <input type="text" name="volume" value={formData.volume} onChange={handleChange} placeholder="Volume estimé (pièces/an)" className="w-full bg-white/[0.02] rounded-lg border border-white/10 px-4 sm:px-5 py-3 sm:py-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-950 transition-colors" />
                            </div>
                            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Détails de votre demande (cadres, roues, configuration...)" rows="4" className="w-full bg-white/[0.02] border rounded-lg border-white/10 px-4 sm:px-5 py-3 sm:py-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-950 transition-colors resize-none"></textarea>

                            {errorMessage && <p className="font-azeret text-xs text-red-400 uppercase tracking-wider">{errorMessage}</p>}

                            <button type="submit" disabled={isSending} className="px-6 sm:px-8 py-3 sm:py-4 bg-white/85 text-black font-black text-xs rounded-lg tracking-[0.2em] uppercase transition-all hover:scale-102 hover:bg-white/90 duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                                {isSending ? 'Envoi en cours...' : 'ENVOYER MA DEMANDE'}
                            </button>
                        </form>
                    )}
                </div>

            </div>
        </div>
    );
}
