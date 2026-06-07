import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, ArrowUpRight, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const NavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setIsOpen: openCart, itemCount } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const overlay = (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 10000 }}
      className={`transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      {/* Backdrop sombre — couvre uniquement la zone à DROITE du panneau */}
      <div
        style={{ position: 'absolute', top: 0, bottom: 0, right: 0, left: 'min(85vw, 380px)', zIndex: 10010, backgroundColor: 'rgba(0,0,0,0.72)' }}
        onClick={() => setIsOpen(false)}
      />

      {/* Panneau — backdrop-filter sur la vraie page, pas sur un overlay noir */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, bottom: 0,
          zIndex: 10020,
          width: '85vw',
          maxWidth: '380px',
          backgroundColor: 'rgba(6, 6, 7, 0.45)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
        className={`border-r border-white/10 p-6 flex flex-col justify-between shadow-[30px_0_60px_rgba(0,0,0,0.95)] transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none" />

        <div className="relative z-20">
          <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-10">
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-500 font-azeret">
              Navigation
            </span>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
              className="rounded-full p-2 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-3">
            {[
              { title: 'Catalogue', path: '/catalogue' },
              { title: 'Builder', path: '/builder' },
              { title: 'Contact', path: '/contact' },
              { title: 'À propos', path: '/a-propos' },
            ].map((link, index) => (
              <Link
                key={index}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between py-3 border-b border-transparent hover:border-white/5 transition-all duration-300"
              >
                <span className="text-3xl font-heming font-black tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all duration-300">
                  {link.title}
                </span>
                <ArrowUpRight size={16} className="text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </Link>
            ))}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => { setIsOpen(false); openCart(true); }}
          className="relative z-20 w-full flex items-center justify-between py-3 border-b border-transparent hover:border-white/5 transition-all duration-300 group"
        >
          <span className="text-3xl font-heming font-black tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all duration-300">
            Panier
          </span>
          <div className="flex items-center gap-2">
            {itemCount > 0 && (
              <span className="w-5 h-5 bg-emerald-400 text-black font-azeret font-black text-[10px] flex items-center justify-center">
                {itemCount}
              </span>
            )}
            <ShoppingCart size={16} className="text-zinc-600 group-hover:text-white transition-colors duration-300" />
          </div>
        </button>

        <div className="relative z-20 pt-6 border-t border-white/5">
          <div className="text-[10px] font-azeret text-zinc-400 tracking-wider">
            © 2026 NEC STORE PARIS.<br />
            Performance & Carbon engineering.
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-full p-2 text-white hover:bg-white/10 active:bg-white/20 transition-colors flex items-center justify-center focus:outline-none"
      >
        <Menu size={20} />
      </button>

      {createPortal(overlay, document.body)}
    </>
  );
};

export default NavMenu;
