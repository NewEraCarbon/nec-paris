import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Search, ShoppingCart, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import NavMenu from './navbtn.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getProducts } from '../utils/shopify.js';

const Navigation = () => {
  const { itemCount, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [allProducts, setAllProducts] = useState([]);
  const [fetched, setFetched] = useState(false);
  const [fetchingProducts, setFetchingProducts] = useState(false);
  const [focused, setFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const mobileInputRef = useRef(null);
  const mobileContainerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 250);
    return () => clearTimeout(t);
  }, [query]);

  const fetchProducts = useCallback(async () => {
    if (fetched || fetchingProducts) return;
    setFetchingProducts(true);
    const products = await getProducts();
    setAllProducts(products ?? []);
    setFetched(true);
    setFetchingProducts(false);
  }, [fetched, fetchingProducts]);

  const results = useMemo(() => debouncedQuery.trim().length > 0
    ? allProducts.filter(p =>
        p.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        p.productType?.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        p.tags?.some(t => t.toLowerCase().includes(debouncedQuery.toLowerCase()))
      ).slice(0, 6)
    : [], [debouncedQuery, allProducts]);

  const showDropdown = focused && debouncedQuery.trim().length > 0;

  const handleSelect = (handle) => {
    setQuery('');
    setFocused(false);
    navigate(`/product/${handle}`);
  };

  const handleClear = () => {
    setQuery('');
    searchRef.current?.focus();
  };

  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setFocused(false);
      }
      if (mobileContainerRef.current && !mobileContainerRef.current.contains(e.target)) {
        setMobileSearchOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div className="fixed top-0 w-full md:w-full z-[9999] pointer-events-none">

      {/* 1. LE LOGO */}
      <div className="hidden sm:block absolute top-12 left-12 pointer-events-auto z-10">
        <Link to="/" className="group flex items-center gap-2 select-none">
          <img src="/assets/logo2@2x.png" alt="Logo" className="w-25" />
        </Link>
      </div>

      {/* 2. MOBILE TOP BAR */}
      <div className="sm:hidden w-full pointer-events-auto relative backdrop-blur-sm border-b border-white/10 bg-white/3 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between px-3 py-3">
          <div className="flex items-center">
            <NavMenu />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => { setMobileSearchOpen(o => !o); fetchProducts(); setTimeout(() => mobileInputRef.current?.focus(), 50); }}
              className="pointer-events-auto flex items-center justify-center p-2 text-white hover:bg-white/10 transition rounded-full"
            >
              {mobileSearchOpen ? <X size={16} /> : <Search size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="pointer-events-auto relative flex items-center gap-1.5 font-azeret px-3 py-2 text-[11px] uppercase tracking-[0.15em] text-white hover:bg-white/10 transition"
            >
              <ShoppingCart size={14} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full text-black font-azeret font-black text-[9px] flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <Link to="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
          <img src="/assets/logo2@2x.png" alt="Logo" className="w-20" />
        </Link>

        {/* Barre de recherche mobile dépliable */}
        {mobileSearchOpen && (
          <div className="px-3 pb-3 relative" ref={mobileContainerRef}>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2">
              <Search size={13} className="text-zinc-500 shrink-0" />
              <input
                ref={mobileInputRef}
                type="text"
                value={query}
                placeholder="Rechercher un produit..."
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') { setMobileSearchOpen(false); setQuery(''); }
                  if (e.key === 'Enter' && results.length > 0) { handleSelect(results[0].handle); setMobileSearchOpen(false); }
                }}
                className="bg-transparent text-xs text-white focus:outline-none flex-1 placeholder:text-zinc-600 font-mono"
              />
              {query && <button onClick={() => setQuery('')} className="text-zinc-600 hover:text-white transition-colors"><X size={10} /></button>}
            </div>

            {debouncedQuery.trim().length > 0 && (
              <div className="absolute left-3 right-3 top-full bg-[#0a0a0b] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)] overflow-hidden z-50">
                {fetchingProducts ? (
                  <div className="px-4 py-4 font-azeret text-[10px] text-zinc-600 uppercase tracking-widest text-center animate-pulse">Chargement...</div>
                ) : results.length > 0 ? results.map((product) => {
                  const image = product.images?.edges?.[0]?.node?.url;
                  const price = Math.round(parseFloat(product.priceRange?.minVariantPrice?.amount ?? 0));
                  return (
                    <button
                      key={product.id}
                      onMouseDown={() => { handleSelect(product.handle); setMobileSearchOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 text-left"
                    >
                      {image && <div className="w-9 h-9 bg-zinc-900 shrink-0 flex items-center justify-center"><img src={image} alt={product.title} className="w-full h-full object-contain p-1" /></div>}
                      <div className="flex-1 min-w-0">
                        <p className="font-heming text-xs font-bold uppercase text-white truncate">{product.title}</p>
                        <p className="font-azeret text-[10px] text-zinc-500">{price}€</p>
                      </div>
                    </button>
                  );
                }) : (
                  <div className="px-4 py-4 font-azeret text-[10px] text-zinc-600 uppercase tracking-widest text-center">Aucun résultat</div>
                )}
              </div>
            )}

          </div>
        )}
      </div>

      {/* 3. LE DOCK CENTRAL FLOTTANT (desktop seulement) */}
      <div className="hidden sm:flex w-full justify-center mt-5 sm:mt-8 mx-auto">
        <nav className="pointer-events-auto flex items-center bg-[#111213]/95 backdrop-blur-sm border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] rounded-lg px-3 sm:px-6 pt-2 pb-2 w-auto">
          <div className="flex items-center w-auto justify-between">

            {/* Les Liens */}
            <div className="flex gap-6 lg:gap-8 px-4 sm:px-6 text-[10px] sm:text-[12px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-white font-heming pt-1">
              <Link to="/" className="sm:hidden hover:text-cyan-400 transition-colors whitespace-nowrap">Accueil</Link>
              <Link to="/catalogue" className="hover:text-cyan-400 transition-colors whitespace-nowrap">Catalogue</Link>
              <Link to="/contact" className="hover:text-cyan-400 transition-colors whitespace-nowrap">Contact</Link>
              <Link to="/builder" className="hover:text-cyan-400 transition-colors whitespace-nowrap">Builder</Link>
              <Link to="/a-propos" className="hover:text-cyan-400 transition-colors whitespace-nowrap">À propos</Link>
            </div>

            <div className="hidden sm:block w-px h-6 bg-white/10 mx-4"></div>

            {/* Zone Recherche + Panier */}
            <div className="hidden sm:flex items-center pl-4 pr-2 py-2 gap-4">

              {/* Recherche avec dropdown */}
              <div ref={searchRef} className="relative flex items-center px-2">
                <Search size={14} className="text-zinc-500 mr-2 shrink-0" />
                <input
                  type="text"
                  value={query}
                  placeholder="Rechercher..."
                  onFocus={() => { setFocused(true); fetchProducts(); }}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') { setQuery(''); setFocused(false); }
                    if (e.key === 'Enter' && results.length > 0) handleSelect(results[0].handle);
                  }}
                  className="bg-transparent text-xs text-white focus:outline-none w-24 placeholder:text-zinc-600 font-mono transition-all focus:w-36"
                />
                {query && (
                  <button onClick={handleClear} className="ml-1 text-zinc-600 hover:text-white transition-colors">
                    <X size={10} />
                  </button>
                )}

                {/* Dropdown résultats */}
                {showDropdown && (
                  <div className="absolute top-full left-0 mt-3 w-72 bg-[#0a0a0b] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] rounded-sm overflow-hidden z-50">
                    {fetchingProducts ? (
                      <div className="px-4 py-4 font-azeret text-[10px] text-zinc-600 uppercase tracking-widest text-center animate-pulse">Chargement...</div>
                    ) : results.length > 0 ? (
                      results.map((product) => {
                        const image = product.images?.edges?.[0]?.node?.url;
                        const price = Math.round(parseFloat(product.priceRange?.minVariantPrice?.amount ?? 0));
                        return (
                          <button
                            key={product.id}
                            onMouseDown={() => handleSelect(product.handle)}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 text-left"
                          >
                            {image && (
                              <div className="w-10 h-10 bg-zinc-900 shrink-0 flex items-center justify-center overflow-hidden">
                                <img src={image} alt={product.title} className="w-full h-full object-contain p-1" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="font-heming text-xs font-bold uppercase text-white truncate">{product.title}</p>
                              <p className="font-azeret text-[10px] text-zinc-500">{price}€</p>
                            </div>
                          </button>
                        );
                      })
                    ) : (
                      <div className="px-4 py-4 font-azeret text-[10px] text-zinc-600 uppercase tracking-widest text-center">
                        Aucun résultat
                      </div>
                    )}
                  </div>
                )}

              </div>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-1.5 px-3 py-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <ShoppingCart size={18} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full text-black font-azeret font-black text-[9px] flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navigation;
