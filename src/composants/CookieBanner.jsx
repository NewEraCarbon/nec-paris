import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('nec-cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('nec-cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('nec-cookie-consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{ zIndex: 99998 }}
      className="fixed bottom-0 left-0 right-0 pointer-events-auto"
    >
      {/* Barre principale */}
      <div
        style={{ backgroundColor: 'rgba(14, 15, 18, 0.96)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
        className="border-t border-white/10 px-5 py-4 sm:px-10"
      >
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

          <div className="flex items-start gap-3 flex-1">
            <div className="w-1 h-full min-h-[2rem] bg-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-azeret text-[11px] text-zinc-300 leading-relaxed">
                Ce site utilise des cookies fonctionnels (Shopify, formulaires) nécessaires à son fonctionnement.{' '}
                <Link to="/legal/cookies" className="text-emerald-400 hover:underline" onClick={accept}>
                  En savoir plus
                </Link>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={decline}
              className="font-azeret text-[11px] text-zinc-500 hover:text-white transition-colors uppercase tracking-widest px-3 py-1.5"
            >
              Refuser
            </button>
            <button
              onClick={accept}
              className="font-azeret text-[11px] font-bold uppercase tracking-widest px-5 py-2 bg-white text-black hover:bg-zinc-200 transition-colors"
            >
              Accepter
            </button>
            <button
              onClick={decline}
              className="text-zinc-600 hover:text-white transition-colors p-1"
              aria-label="Fermer"
            >
              <X size={14} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
