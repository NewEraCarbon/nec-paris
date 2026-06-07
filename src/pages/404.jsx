import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen page-shell flex flex-col items-center justify-center text-white relative overflow-hidden">

      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-heming font-black text-white/[0.03] whitespace-nowrap pointer-events-none select-none z-0">
        404
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 text-center px-6">
        <span className="font-azeret text-[10px] text-emerald-400 uppercase tracking-[0.3em] font-bold">
          ERREUR 404
        </span>
        <h1 className="text-5xl md:text-7xl font-heming font-black uppercase tracking-tighter leading-none">
          Page<br />Introuvable
        </h1>
        <p className="font-azeret text-xs text-zinc-500 max-w-xs leading-relaxed">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="mt-4 flex items-center gap-2 font-azeret text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Retour à l'accueil
        </Link>
      </div>

    </div>
  );
}
