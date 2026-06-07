import React, { useState, useEffect } from 'react';
import { getProducts } from '../utils/shopify';
import { MoveRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

// Dictionnaire de couleurs
const colorDictionary = {
  'noir': '#111111', 'black': '#111111',
  'blanc': '#F9FAFB', 'white': '#F9FAFB',
  'rouge': '#EF4444', 'red': '#EF4444',
  'bleu': '#3B82F6', 'gris': '#9CA3AF',
  'carbon': '#27272A', 'carbone': '#27272A',
  'argent': '#D1D5DB', 'or': '#FBBF24'
};

const getHexColor = (colorName) => {
  const normalized = colorName.toLowerCase();
  for (const [key, hex] of Object.entries(colorDictionary)) {
    if (normalized.includes(key)) return hex;
  }
  return '#3F3F46';
};

const categories = [
  { id: 'all', label: 'TOUT VOIR' },
  { id: 'frame', label: 'CADRES' },
  { id: 'wheel', label: 'ROUES' },
  { id: 'selles', label: 'SELLES' }
];

// Liste des types à masquer dans le catalogue uniquement
const hiddenTypes = ['cintres', 'saddle', 'handlebar', 'groupset', 'tires', 'boitier', 'guidoline'];

// Valeurs Shopify acceptées par catégorie (insensible à la casse déjà gérée)
const categoryMatchers = {
  frame: ['frame', 'frames', 'cadre', 'cadres'],
  wheel: ['wheel', 'wheels', 'roue', 'roues'],
  selles: ['selles', 'selle', 'saddle', 'saddles', 'seat', 'seats'],
};

// Poids par défaut pour les produits dont Shopify ne remonte pas le poids sur les variants
const WEIGHT_FALLBACK = {
  'lcg071-d': '1110g',
};

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const [activeFilter, setActiveFilter] = useState(initialFilter);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCatalog() {
      try {
        const shopifyProducts = await getProducts();
        setProducts(shopifyProducts || []);
      } catch (e) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCatalog();
  }, []);

  // FILTRAGE AMÉLIORÉ :
  // 1. Si activeFilter est 'all', on affiche tout SAUF les types cachés
  // 2. Sinon, on affiche seulement le type sélectionné
  const typeOrder = { frame: 0, wheel: 1 };

  const filteredProducts = products
    .filter(p => {
      const pType = p.productType?.toLowerCase() || '';
      if (activeFilter === 'all') return !hiddenTypes.includes(pType);
      const allowed = categoryMatchers[activeFilter];
      return allowed ? allowed.includes(pType) : pType === activeFilter;
    })
    .sort((a, b) => {
      const aOrder = typeOrder[a.productType?.toLowerCase()] ?? 99;
      const bOrder = typeOrder[b.productType?.toLowerCase()] ?? 99;
      return aOrder - bOrder;
    });

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#111213]">
        <span className="font-azeret text-xs text-zinc-600 uppercase tracking-widest animate-pulse">
          // Synchronisation de la matrice catalogue...
        </span>
      </div>
    );
  }

  return (
    <section className="relative w-full bg-transparent border-b border-white/5 py-20">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff15_2px,transparent_1.5px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_10%,transparent_80%)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-10 lg:px-15">
        <div className="flex flex-col gap-12 mb-12 -mt-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-heming font-black text-white uppercase tracking-tighter pt-15 pb-3">
              Composants <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">Haute Performance</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-6 py-2.5 font-azeret text-xs uppercase tracking-widest font-bold transition-all duration-300 ${activeFilter === cat.id
                  ? 'bg-white text-black font-black'
                  : 'bg-white/[0.02] text-zinc-400 border border-white/10 hover:bg-white/5 hover:text-white'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#3A3A3A] border border-[#3A3A3A]">
          {filteredProducts.map((product) => {
            const rawId = product.id.split('/').pop();
            const image = product.images.edges[0]?.node?.url || "/assets/placeholder.png";
            const price = Math.round(parseFloat(product.variants?.edges[0]?.node?.price?.amount || product.priceRange?.minVariantPrice?.amount || 0));
            
            const firstVariant = product.variants?.edges[0]?.node;
            const weight = (() => {
              if (!firstVariant || !(firstVariant.weight > 0)) return WEIGHT_FALLBACK[product.handle] || "N/A";
              const w = firstVariant.weight;
              const u = (firstVariant.weightUnit || '').toUpperCase();
              const grams = u === 'GRAMS' || u === 'G' ? w
                : u === 'POUNDS' || u === 'LB' ? w * 453.592
                : u === 'OUNCES' || u === 'OZ' ? w * 28.3495
                : w * 1000; // KILOGRAMS default
              return `${Math.round(grams)}g`;
            })();

            const colorOption = product.options?.find(opt => {
              const name = opt.name.toLowerCase();
              return name.includes('coul') || name.includes('color');
            });
            const availableColors = colorOption ? colorOption.values : [];

            return (
              <div
                key={product.id}
                onClick={() => navigate(`/product/${product.handle}`)}
                className="group relative bg-[#111213] p-8 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:bg-zinc-950 cursor-pointer"
              >
                <div className="-mt-2 mb-6 h-55 flex items-center justify-center relative z-10">
                  <div className="absolute w-32 h-32 bg-white/[0.02] blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <img
                    src={image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-500 ease-out"
                  />
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5 relative z-10">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-heming font-bold text-white tracking-wide uppercase leading-tight max-w-[70%] line-clamp-2">
                      {product.title}
                    </h3>
                    <span className="text-xl font-heming font-black text-zinc-400 group-hover:text-emerald-400 transition-colors duration-300">
                      {price}€
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="border-l border-white/10 pl-2">
                      <span className="block text-[12px] font-azeret text-zinc-500 uppercase tracking-widest">Poids</span>
                      <span className="text-xs font-azeret text-white font-medium">{weight}</span>
                    </div>
                    <div className="border-l border-white/10 pl-2 flex flex-col justify-between">
                      <span className="block text-[12px] font-azeret text-zinc-500 uppercase tracking-widest">Coloris</span>
                      {availableColors.length > 0 ? (
                        <div className="flex gap-1.5 mt-1 flex-wrap mx-auto">
                          {availableColors.map((colorName, idx) => (
                            <div key={idx} title={colorName} className="w-5 h-5 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: getHexColor(colorName) }} />
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs font-azeret text-white font-medium">Standard</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 group-hover:w-full transition-all duration-500 ease-out" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}