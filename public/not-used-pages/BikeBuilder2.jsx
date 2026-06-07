import React, { useState, useEffect } from 'react';
import { getProducts } from '../../src/utils/shopify.js';
import { useCart } from '../../src/context/CartContext.jsx';
import { ArrowRight, ArrowLeft, ShoppingCart, CheckCircle2 } from 'lucide-react';

// DICTIONNAIRE DE COULEURS POUR LES PASTILLES GRAPHIQUES
const colorDictionary = {
    'noir': '#111111', 'black': '#111111',
    'blanc': '#F9FAFB', 'white': '#F9FAFB',
    'rouge': '#EF4444', 'red': '#EF4444',
    'bleu': '#3B82F6', 'blue': '#3B82F6',
    'gris': '#9CA3AF', 'argent': '#9CA3AF', 'silver': '#9CA3AF',
    'carbon': '#27272A', 'carbone': '#27272A',
    'or': '#FBBF24', 'gold': '#FBBF24',
    'chameleon': '#312E81', // Ajoute tes teintes sur mesure ici !
};

const getHexColor = (name) => {
    const n = name.toLowerCase();
    for (const [key, hex] of Object.entries(colorDictionary)) {
        if (n.includes(key)) return hex;
    }
    return '#3F3F46'; // Couleur grise par défaut si non trouvée
};

const isColorOption = (name) =>
    name.toLowerCase().includes('coul') || name.toLowerCase().includes('color');

const frameIncludesHandlebars = (product) => {
    if (!product) return false;

    const tags = (product.tags || []).map(tag => String(tag).toLowerCase().trim());
    if (tags.includes('cockpit-included')) return true;

    const text = [product.title, product.description, product.handle]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

    return text.includes('cockpit-included');
};

// Nettoie les noms d'options pour charger les fichiers locaux (ex: "Silver Edition" -> "silver-edition")
const formatSlug = (text) => {
    if (!text) return 'default';
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};

export default function BikeBuilder() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState(false);
    const [adding, setAdding] = useState(false);
    const [added, setAdded] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    // Stockage des sélections de produits Shopify
    const [selections, setSelections] = useState({
        frame: null, wheels: null, groupset: null, handlebars: null, saddle: null,
    });

    // Stockage des options de variantes actives (ex: { Couleur: "Noir", Taille: "54" })
    const [variantOptions, setVariantOptions] = useState({
        frame: {}, wheels: {}, groupset: {}, handlebars: {}, saddle: {},
    });

    const { addMultipleItems } = useCart();

    // Définition de tes 5 étapes de montage
    const steps = [
        { id: 'frame', label: '01. CADRE', type: 'frame' },
        { id: 'wheels', label: '02. ROUES', type: 'wheel' },
        { id: 'groupset', label: '03. GROUPE', type: 'groupset' },
        { id: 'handlebars', label: '04. COCKPIT', type: 'cintres' },
        { id: 'saddle', label: '05. SELLE', type: 'selles' }
    ];

    useEffect(() => {
        async function fetchBuilderData() {
            const shopifyProducts = await getProducts();
            if (shopifyProducts === null) {
                setFetchError(true);
            } else {
                setProducts(shopifyProducts);
            }
            setLoading(false);
        }
        fetchBuilderData();
    }, []);

    const frameHasHandlebars = frameIncludesHandlebars(selections.frame);
    const handlebarStepKey = steps.find(step =>
        step.id.includes('handlebar') || step.id.includes('cintre') || step.type.includes('handlebar')
    )?.id;

    const visibleSteps = steps.filter(step =>
        !(step.id === handlebarStepKey && frameHasHandlebars)
    );

    useEffect(() => {
        if (frameHasHandlebars && handlebarStepKey && selections[handlebarStepKey]) {
            setSelections(s => ({ ...s, [handlebarStepKey]: null }));
            setVariantOptions(v => ({ ...v, [handlebarStepKey]: {} }));
        }
    }, [frameHasHandlebars, handlebarStepKey]);

    useEffect(() => {
        if (currentStep >= visibleSteps.length) {
            setCurrentStep(Math.max(visibleSteps.length - 1, 0));
        }
    }, [currentStep, visibleSteps.length]);

    const safeCurrentStep = Math.min(currentStep, visibleSteps.length - 1);
    const currentType = visibleSteps[safeCurrentStep].type;
    const currentStepId = visibleSteps[safeCurrentStep].id;
    const availableOptions = products.filter(p => p.productType?.toLowerCase() === currentType);

    const handleProductSelect = (product) => {
        const defaults = {};
        product.options?.forEach(opt => { defaults[opt.name] = opt.values[0]; });
        setSelections(s => ({ ...s, [currentStepId]: product }));
        setVariantOptions(v => ({ ...v, [currentStepId]: defaults }));
    };

    const handleOptionSelect = (optionName, value) => {
        setVariantOptions(v => ({
            ...v,
            [currentStepId]: { ...v[currentStepId], [optionName]: value },
        }));
    };

    const getSelectedVariant = (stepId) => {
        const product = selections[stepId];
        const opts = variantOptions[stepId];
        if (!product) return null;
        if (!opts || Object.keys(opts).length === 0)
            return product.variants?.edges?.[0]?.node ?? null;
        return (
            product.variants?.edges?.find(({ node }) =>
                node.selectedOptions?.every(o => opts[o.name] === o.value)
            )?.node ?? product.variants?.edges?.[0]?.node ?? null
        );
    };

    const calculateTotalPrice = () => {
        let total = 0;
        steps.forEach(step => {
            if (step.id === handlebarStepKey && frameHasHandlebars) return;
            const variant = getSelectedVariant(step.id);
            if (variant?.price?.amount) {
                total += parseFloat(variant.price.amount);
            } else if (selections[step.id]) {
                total += parseFloat(selections[step.id].priceRange.minVariantPrice.amount);
            }
        });
        return Math.round(total);
    };

    // Helper pour cibler proprement la couleur ou valeur maître pour ton fichier image local
    const getSelectedValueSlug = (stepId) => {
        const opts = variantOptions[stepId];
        if (!opts || Object.keys(opts).length === 0) return 'default-title';
        // On prend en priorité l'option Couleur, sinon la première option disponible
        const colorKey = Object.keys(opts).find(k => isColorOption(k));
        const value = colorKey ? opts[colorKey] : Object.values(opts)[0];
        return formatSlug(value);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
                <span className="font-azeret text-xs text-zinc-600 uppercase tracking-widest animate-pulse">
          // INITIALISATION DU LABORATOIRE DE CONFIGURATION...
                </span>
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="min-h-screen page-shell flex flex-col items-center justify-center gap-4 text-white">
                <span className="font-azeret text-xs text-red-400 uppercase tracking-widest">
          // ERREUR : Connexion à Shopify impossible
                </span>
                <button
                    onClick={() => {
                        setFetchError(false); setLoading(true);
                        getProducts().then(p => {
                            if (p === null) setFetchError(true); else setProducts(p);
                            setLoading(false);
                        });
                    }}
                    className="font-azeret text-[10px] text-zinc-500 uppercase tracking-widest hover:text-white transition-colors underline"
                >
                    Réessayer
                </button>
            </div>
        );
    }

    const selectedProduct = selections[currentStepId];
    const currentOpts = variantOptions[currentStepId];
    const selectedVariant = getSelectedVariant(currentStepId);

    return (
        <div className="min-h-screen page-shell text-white overflow-hidden pt-28 sm:pt-32 lg:pt-28 pb-12 select-none px-4 lg:px-6 xl:px-8">
            <div className="relative overflow-hidden rounded-lg border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.35)] bg-[#090a0b]/90 lg:flex lg:items-stretch">
                {/* =========================================================
          PARTIE GAUCHE : VISUALISEUR DE CALQUES PHOTOSHOP LOCAL
      ========================================================= */}
                <div className="w-full lg:w-[58%] h-[50vh] lg:h-[calc(100vh-6rem)] bg-[#111213] relative flex items-center justify-center p-10 border-r border-white/5 lg:rounded-l-lg overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
                    </div>
                    <div className="absolute bottom-6 left-10 font-azeret text-[10px] text-zinc-600 tracking-widest select-none">
                        NEC PARIS
                    </div>

                    <div className="relative w-full max-w-[800px] aspect-[16/10] flex items-center justify-center z-10">

                        {/* Z-10 : Les Roues */}
                        {selections.wheels && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/wheels-${getSelectedValueSlug('wheels')}.png`} alt="Wheels"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10 animate-fadeIn" />
                        )}

                        {/* Z-20 : Dérailleur Arrière (Groupset Back) */}
                        {selections.groupset && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/group-back-${getSelectedValueSlug('groupset')}.png`} alt="Groupset Back"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20 animate-fadeIn" />
                        )}

                        {/* Z-30 : Le Cadre */}
                        {selections.frame && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/frame-${getSelectedValueSlug('frame')}.png`} alt="Frame"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-30 animate-fadeIn" />
                        )}

                        {/* Z-40 : Pédalier Avant (Groupset Front) */}
                        {selections.groupset && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/group-front-${getSelectedValueSlug('groupset')}.png`} alt="Groupset Front"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-40 animate-fadeIn" />
                        )}

                        {/* Z-50 : Le Cockpit */}
                        {selections.handlebars && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/handlebars-${getSelectedValueSlug('handlebars')}.png`} alt="Handlebars"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-50 animate-fadeIn" />
                        )}

                        {/* Z-60 : La Selle */}
                        {selections.saddle && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/saddle-${getSelectedValueSlug('saddle')}.png`} alt="Saddle"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-60 animate-fadeIn" />
                        )}

                    </div>
                </div>

                {/* =========================================================
          PARTIE DROITE : COCKPIT DE CONFIGURATION (SLICK DESIGN)
      ========================================================= */}
                <div className="w-full lg:w-[42%] h-auto lg:h-[calc(100vh-6rem)] bg-black/30 backdrop-blur-2xl flex flex-col justify-between p-8 md:pt-10 md:px-12 md:pb-12 z-20 relative lg:rounded-r-lg border-l border-white/5 shadow-[inset_0_0_25px_rgba(0,0,0,0.18)]">
                    

                    <div className="flex-1 min-h-0 overflow-y-auto pr-1 scrollbar-none">
                        {/* En-tête */}
                        <div className="pb-6 mb-2">
                            <h1 className="text-3xl font-heming font-black uppercase tracking-tight">CONFIGURATION</h1>
                            <div className="w-full h-1 bg-white/10 mt-2 relative rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                                />
                            </div>
                        </div>

                        {/* Onglets de navigation horizontaux */}
                        <div className="grid grid-cols-5 gap-1 mb-8 font-azeret text-[9px] tracking-wider text-center">
                            {visibleSteps.map((step, idx) => (
                                <button
                                    key={step.id}
                                    onClick={() => setCurrentStep(idx)}
                                    className={`pb-2 border-b-2 transition-all font-bold truncate ${currentStep === idx
                                        ? 'border-emerald-400 text-white font-black'
                                        : 'border-transparent text-zinc-600 hover:text-zinc-400'
                                        }`}
                                >
                                    {step.label.split('. ')[1]}
                                </button>
                            ))}
                        </div>

                        {/* Liste des modules Shopify de l'étape */}
                        <div className="space-y-3">
                            {availableOptions.map((product) => {
                                const isSelected = selections[currentStepId]?.id === product.id;
                                const displayPrice = Math.round(parseFloat(product.priceRange.minVariantPrice.amount));

                                return (
                                    <div key={product.id} className="group/item">
                                        {/* Carte descriptive de la pièce */}
                                        <div
                                            onClick={() => handleProductSelect(product)}
                                            className={`p-4 border cursor-pointer transition-all duration-300 flex items-center justify-between ${isSelected
                                                ? 'bg-white text-black border-white'
                                                : 'bg-[#111213]/50 border-white/5 text-white hover:border-white/20 hover:bg-[#111213]'
                                                }`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-black/20 p-1 flex items-center justify-center border border-white/5 shrink-0">
                                                    <img
                                                        src={product.images.edges[0]?.node?.url}
                                                        alt={product.title}
                                                        loading="lazy"
                                                        className="max-h-full max-w-full object-contain"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="font-heming font-bold text-sm uppercase tracking-wide leading-tight">
                                                        {product.title}
                                                    </h3>
                                                    <p className={`font-azeret text-[10px] mt-0.5 ${isSelected ? 'text-zinc-600' : 'text-zinc-500'}`}>
                                                        {product.tags?.[0] || 'NEC SPEC'}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="font-heming font-bold text-lg shrink-0 ml-2">+{displayPrice}€</span>
                                        </div>

                                        {/* ACCORDÉON DES VARIANTES AVEC PASTILLES COULEURS AUTOMATIQUES */}
                                        {isSelected && product.options?.some(o => o.values.length > 1 && o.name !== "Title") && (
                                            <div className="border border-white/10 border-t-0 bg-[#0a0b0c]/90 px-5 py-5 space-y-5 animate-fadeIn rounded-b-lg">
                                                {product.options.map(option => {
                                                    if (option.values.length <= 1 || option.name === "Title") return null;
                                                    const isColor = isColorOption(option.name);

                                                    return (
                                                        <div key={option.name} className="space-y-0">
                                                            <div className="flex items-center justify-between pb-1.5">
                                                                <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest font-medium">
                                                                    {option.name}
                                                                </span>
                                                                {currentOpts[option.name] && (
                                                                    <span className="font-azeret text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                                                                        {currentOpts[option.name]}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            {isColor ? (
                                                                /* RENDU EN PASTILLES DE COULEUR DISCRETES */
                                                                <div className="flex gap-3 flex-wrap pt-1">
                                                                    {option.values.map(val => {
                                                                        const chosen = currentOpts[option.name] === val;
                                                                        return (
                                                                            <button
                                                                                key={val}
                                                                                title={val}
                                                                                onClick={() => handleOptionSelect(option.name, val)}
                                                                                className={`w-8 h-8 rounded-full border-2 transition-all relative flex items-center justify-center ${chosen
                                                                                    ? 'border-cyan-400 scale-110 shadow-[0_0_15px_rgba(43,255,255,0.25)]'
                                                                                    : 'border-white/20 hover:border-white/50 hover:scale-105'
                                                                                    }`}
                                                                                style={{ backgroundColor: getHexColor(val) }}
                                                                            >
                                                                            </button>
                                                                        );
                                                                    })}
                                                                </div>
                                                            ) : (
                                                                /* RENDU EN BOUTONS DE TEXTE CLASSIQUES (TAILLES, VERSIONS...) */
                                                                <div className="flex gap-2 flex-wrap">
                                                                    {option.values.map(val => {
                                                                        const chosen = currentOpts[option.name] === val;

                                                                        // Analyse de disponibilité de la variante
                                                                        const variant = product.variants?.edges?.find(({ node }) =>
                                                                            node.selectedOptions?.some(o => o.name === option.name && o.value === val)
                                                                        )?.node;
                                                                        const unavailable = variant && !variant.availableForSale;

                                                                        return (
                                                                            <button
                                                                                key={val}
                                                                                disabled={unavailable}
                                                                                onClick={() => handleOptionSelect(option.name, val)}
                                                                                className={`px-4 py-2 font-azeret text-[10px] font-bold uppercase tracking-widest transition-all duration-200 border ${chosen
                                                                                    ? 'bg-emerald-400 text-black border-emerald-400 shadow-[0_4px_12px_rgba(52,211,153,0.15)]'
                                                                                    : unavailable
                                                                                        ? 'bg-white/[0.01] text-zinc-700 border-white/5 cursor-not-allowed line-through'
                                                                                        : 'bg-black/40 text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                                                                                    }`}
                                                                            >
                                                                                {val}
                                                                            </button>
                                                                        );
                                                                    })}
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}

                                                {/* Sous-total dynamique de la pièce configurée */}
                                                {selectedVariant?.price?.amount && (
                                                    <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                                                        <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest">// MODULE_PRICE</span>
                                                        <span className="font-heming text-md font-black text-emerald-400">
                                                            {Math.round(parseFloat(selectedVariant.price.amount))}€
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {availableOptions.length === 0 && (
                                <div className="py-12 text-center border border-dashed border-white/5 bg-white/[0.01]">
                                    <span className="font-azeret text-[9px] text-zinc-600 uppercase tracking-widest">
                  // ATTENTE_D_INJECTION_MODULES_SHOPIFY
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* =========================================================
            PANNEAU DE FINNALISATION DU PRIX ET COMMANDE
        ========================================================= */}
                    <div className="pt-6 border-t border-white/10 mt-6 space-y-5 shrink-0">
                        <div className="flex justify-between items-baseline">
                            <span className="font-azeret text-xs text-zinc-500 uppercase tracking-widest">TOTAL</span>
                            <span className="text-4xl font-heming font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
                                {calculateTotalPrice()}€
                            </span>
                        </div>

                        <div className="flex gap-4">
                            {currentStep > 0 && (
                                <button
                                    onClick={() => setCurrentStep(currentStep - 1)}
                                    className="px-6 py-4 border border-white/10 hover:bg-white/5 transition-all text-white flex items-center justify-center"
                                >
                                    <ArrowLeft size={16} />
                                </button>
                            )}

                            {currentStep < steps.length - 1 ? (
                                <button
                                    onClick={() => setCurrentStep(currentStep + 1)}
                                    className="flex-1 bg-white text-black font-heming font-bold uppercase tracking-widest text-xs py-4 hover:bg-zinc-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                >
                                    <span>Étape Suivante</span>
                                    <ArrowRight size={16} />
                                </button>
                            ) : (
                                <button
                                    disabled={adding || !Object.values(selections).some(Boolean)}
                                    onClick={async () => {
                                        setAdding(true);
                                        const items = visibleSteps
                                            .map(step => {
                                                const v = getSelectedVariant(step.id);
                                                return v?.id ? { variantId: v.id, quantity: 1 } : null;
                                            })
                                            .filter(Boolean);
                                        await addMultipleItems(items);
                                        setAdding(false);
                                        setAdded(true);
                                        setTimeout(() => setAdded(false), 3000);
                                    }}
                                    className="flex-1 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-heming font-black uppercase tracking-widest text-xs py-4 shadow-[0_0_30px_rgba(52,211,153,0.2)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {added ? <CheckCircle2 size={16} /> : <ShoppingCart size={16} />}
                                    <span>{adding ? 'Injection...' : added ? 'Ajouté !' : 'Commander le montage'}</span>
                                </button>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}