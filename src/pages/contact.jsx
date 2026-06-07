import React, { useState } from 'react';
import { Send, Terminal, Activity, CheckCircle2, RefreshCw } from 'lucide-react';

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/necstoreparis?igsh=MTFoNWk3Zm44NXlidQ%3D%3D&utm_source=qr', icon: InstagramIcon, color: 'hover:text-pink-400 hover:border-pink-400/30' },
  { name: 'YouTube', href: 'https://youtube.com/@necstoreparis?si=ue1krSxkW-mZ-ly5', icon: YoutubeIcon, color: 'hover:text-red-500 hover:border-red-500/30' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/necstore-paris/', icon: LinkedinIcon, color: 'hover:text-blue-400 hover:border-blue-400/30' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/14nzkAdJUuo/?mibextid=wwXIfr', icon: FacebookIcon, color: 'hover:text-blue-500 hover:border-blue-500/30' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'sur-mesure',
    specs: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Nouvel état pour afficher un chargement sur le bouton pendant l'envoi
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMessage('');

    const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Si Formspree répond que c'est bon, on affiche l'écran de succès
        setIsSubmitted(true);
      } else {
        // Si Formspree renvoie une erreur (ex: mauvais ID)
        setErrorMessage("Erreur serveur. Veuillez réessayer ou utiliser l'e-mail direct.");
      }
    } catch (error) {
      // Si l'utilisateur n'a pas internet ou que le réseau coupe
      setErrorMessage("Erreur réseau. Impossible de joindre le serveur.");
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', inquiryType: 'sur-mesure', specs: '' });
    setIsSubmitted(false);
    setErrorMessage('');
  };

  return (
    <div className="pt-24 min-h-screen page-shell text-white relative flex items-center justify-center overflow-hidden pb-20">

      {/* BACKGROUND */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-heming font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0">
        SYSTEM.REQ
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none opacity-65">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="absolute top-0 right-1/4 w-[40vw] h-[40vw] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[40vw] h-[40vw] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* CONSOLE */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 mt-10">

        <div className='mb-8 mt-6'>
          <h2 className="text-4xl md:text-6xl font-heming font-black text-white uppercase tracking-tighter">
            Nous <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">Contacter</span>
          </h2>
        </div>

        {/* RÉSEAUX SOCIAUX */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {socials.map(({ name, href, icon: Icon, color }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={name}
              className={`flex flex-col items-center gap-2 group`}
            >
              <div className={`flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 text-zinc-400 transition-all duration-300 ${color} group-hover:bg-white/10`}>
                <Icon />
              </div>
              <span className="font-azeret text-[9px] uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">{name}</span>
            </a>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row w-full bg-[#0a0b0c]/80 backdrop-blur-2xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)] rounded-sm overflow-hidden">

          {/* PANNEAU DE GAUCHE */}
          <div className="w-full lg:w-1/3 bg-black/60 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-400"></div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Terminal size={18} className="text-emerald-400" />
                <span className="font-azeret text-xs uppercase tracking-widest text-zinc-500">Portail de communication</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-heming font-black uppercase leading-[0.9]">
                Connexion <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Directe.</span>
              </h1>

              <p className="font-azeret text-xs text-zinc-400 leading-relaxed max-w-xs pb-4">
                Soumettez vos spécifications de montage ou vos questions techniques. Notre bureau d'études vous répondra sous 24 heures.
              </p>

              <h2 className="text-2xl font-heming uppercase pt-4 text-zinc-200">
                NOUS CONTACTER DIRECTEMENT
              </h2>

              <div className="pt-0 -mt-2">
                <div>
                  <span className="font-azeret text-[9px] text-zinc-400 block uppercase tracking-widest">CONTACT</span>
                  <p className="font-azeret text-sm text-zinc-400 mt-1">Utilisez le formulaire ci-contre, nous répondons sous 24h.</p>
                </div>
              </div>
            </div>
          </div>

          {/* PANNEAU DE DROITE */}
          <div className="w-full lg:w-2/3 p-8 md:pt-8 md:pl-10 relative">

            <div className="flex items-center justify-between mb-6 border-b-2 border-white/10 pb-4">
              <h2 className="text-xl font-heming font-bold uppercase tracking-wider">Envoyer une demande</h2>
            </div>

            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.2)]">
                  <CheckCircle2 size={32} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-heming font-bold uppercase tracking-wide text-white">
                    TRANSMISSION RÉUSSIE
                  </h3>
                  <p className="font-azeret text-[10px] text-emerald-400 tracking-[0.3em] uppercase font-bold">
                    STATUS: SECURE_LOG_OK
                  </p>
                </div>

                <p className="font-azeret text-xs text-zinc-400 max-w-sm leading-relaxed">
                  Le dossier technique de <span className="text-white font-medium">{formData.name}</span> a été injecté avec succès. Notre équipe analyse vos spécifications sous 24h.
                </p>

                <button
                  onClick={handleReset}
                  className="pt-8 font-azeret text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors uppercase tracking-widest flex items-center gap-2 group mx-auto"
                >
                  <RefreshCw size={10} className="group-hover:rotate-180 transition-transform duration-500" />
                  Nouvelle transmission
                </button>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 group">
                    <label className="font-azeret text-[12px] text-zinc-400 uppercase text-left tracking-widest group-focus-within:text-white transition-colors block">Nom & Prénom</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/20 pb-3 font-azeret text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors rounded-none placeholder-zinc-800"
                      placeholder="Votre nom"
                      required
                    />
                  </div>

                  <div className="space-y-2 group">
                    <label className="font-azeret text-[12px] text-zinc-400 uppercase text-left tracking-widest group-focus-within:text-white transition-colors block">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/20 pb-3 font-azeret text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors rounded-none placeholder-zinc-800"
                      placeholder="Votre email"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2 group">
                  <label className="font-azeret text-[12px] text-zinc-400 uppercase text-left tracking-widest group-focus-within:text-white transition-colors block">Type de demande</label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full bg-[#0a0b0c] border-b border-white/20 pb-3 font-azeret text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none cursor-pointer rounded-none"
                  >
                    <option value="sur-mesure">&gt; Montage</option>
                    <option value="autre">&gt; Requête générale</option>
                    <option value="livraison">&gt; Livraison</option>
                  </select>
                </div>

                <div className="space-y-2 group">
                  <label className="font-azeret text-[12px] text-zinc-400 uppercase text-left tracking-widest group-focus-within:text-white transition-colors block">
                    <span>Spécifications Techniques </span>
                    <span className="text-zinc-600"> [MAX 1000 CHAR]</span>
                  </label>
                  <textarea
                    rows="4"
                    name="specs"
                    value={formData.specs}
                    onChange={handleChange}
                    className="w-full bg-black/20 border border-white/10 p-4 font-azeret text-sm text-white focus:outline-none focus:border-emerald-400 focus:bg-emerald-400/5 transition-colors resize-none placeholder-zinc-800"
                    placeholder="Détaillez ici les composants souhaités, les contraintes de poids, ou la géométrie recherchée..."
                  ></textarea>
                </div>

                {/* Affichage de l'erreur réseau si elle existe */}
                {errorMessage && (
                  <p className="font-azeret text-xs text-red-400 uppercase tracking-wider">{errorMessage}</p>
                )}

                {/* Bouton d'envoi adapté pour le chargement */}
                <button 
                  type="submit" 
                  disabled={isSending} // Désactive le bouton pendant l'envoi
                  className="w-1/2 relative hover:bg-zinc-200 hover:text-zinc-900 bg-zinc-900 text-zinc-200 font-azeret border border-white/10 transition-colors duration-300 py-5 mt-4 flex items-center justify-center gap-4 overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.8)_50%,transparent_75%)] translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out"></div>
                  <Send size={18} className="relative z-10 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  <span className="font-azeret text-xs uppercase tracking-[0.2em] relative z-10 pt-1">
                    {isSending ? "Transmission..." : "Envoyer"}
                  </span>
                </button>

              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}