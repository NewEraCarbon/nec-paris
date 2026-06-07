// src/composants/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/necstoreparis?igsh=MTFoNWk3Zm44NXlidQ%3D%3D&utm_source=qr', icon: InstagramIcon, color: 'hover:text-pink-400' },
  { name: 'YouTube', href: 'https://youtube.com/@necstoreparis?si=ue1krSxkW-mZ-ly5', icon: YoutubeIcon, color: 'hover:text-red-500' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/necstore-paris/', icon: LinkedinIcon, color: 'hover:text-blue-400' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/14nzkAdJUuo/?mibextid=wwXIfr', icon: FacebookIcon, color: 'hover:text-blue-500' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#111213] border-t border-white/5 relative z-10 pt-16 pb-12 font-sans text-white">      
      {/* Trame de fond technique discrète */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:100%_40px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Grille Principale : Alignement vertical centré (items-center) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-16 border-b border-white/5 items-center justify-items-center">
          
          {/* Colonne Manifesto */}
          <div className="space-y-4 flex flex-col items-center justify-center text-center h-full">
            <p className="font-heming text-lg font-bold tracking-wide uppercase leading-tight text-zinc-200">
              Le carbone de compétition.<br />
              <span className="text-zinc-500">Testé en usine.</span><br />
              <span className="text-zinc-500">Certifié en Europe.</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Livré chez vous.</span>
            </p>
          </div>

          {/* Colonne Légal */}
          <div className="space-y-4 flex flex-col items-center justify-center text-center h-full">
            <span className="font-azeret text-[10px] text-zinc-500 uppercase tracking-[0.3em] block">LÉGAL</span>
            <ul className="space-y-2.5 font-azeret text-xs text-zinc-400 flex flex-col items-center">
              <li><Link to="/legal/mentions" className="hover:text-white transition-colors">Mentions légales</Link></li>
              <li><Link to="/legal/cgv" className="hover:text-white transition-colors">CGV</Link></li>
              <li><Link to="/legal/confidentialite" className="hover:text-white transition-colors">Confidentialité (RGPD)</Link></li>
              <li><Link to="/legal/cookies" className="hover:text-white transition-colors">Cookies</Link></li>
            </ul>
          </div>

          {/* Colonne Contact */}
          <div className="space-y-4 flex flex-col items-center justify-center text-center h-full">
            <span className="font-azeret text-[10px] text-zinc-500 uppercase tracking-[0.3em] block">CONTACT</span>
            <ul className="space-y-2.5 font-azeret text-xs text-zinc-400 flex flex-col items-center">
              <li className="text-zinc-500 uppercase text-[10px] tracking-wider">SAS française · Paris</li>
            </ul>
          </div>

        </div>

        {/* Ligne Technique du Bas */}
        <div className="pt-8 flex flex-col lg:flex-row justify-center items-center gap-6 font-azeret text-[10px] text-zinc-400 tracking-wider">
          <div className="flex flex-wrap gap-x-6 gap-y-2 uppercase justify-center">
            <span>© 2026 NEC STORE · TOUS DROITS RÉSERVÉS</span>
          </div>
          
          {/* Bloc de certifications style plaque gravée */}
          <div className="flex flex-wrap gap-4 text-zinc-400 uppercase bg-white/[0.01] px-5 py-2.5 justify-center">
            <div className="flex gap-4 text-[9px] font-bold justify-center">
              <span>Carbone T800</span>
              <span className="text-zinc-800">|</span>
              <span>Certifié EN 14781</span>
              <span className="text-zinc-800">|</span>
              <span>CE 2001/95</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}