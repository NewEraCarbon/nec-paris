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
        frame: null, wheels: null, groupset: null, handlebar: null, saddle: null, tires: null, boitier: null, guidoline: null,
    });

    // Stockage des options de variantes actives
    const [variantOptions, setVariantOptions] = useState({
        frame: {}, wheels: {}, groupset: {}, handlebar: {}, saddle: {}, tires: {}, boitier: {}, guidoline: {},
    });

    // Choix du pédalier : stock (inclus dans le groupe) ou Kore Ti carbone (upgrade)
    const [crankset, setCrankset] = useState({ choice: 'stock', chainrings: '', arms: '170mm' });

    const { addMultipleItems } = useCart();

    // Config du pédalier Kore par groupe
    const KORE_CFG = {
        'shimano-105-di2':     { saving: 180, price: 259, chainrings: ['50/34', '52/36'], variantId: 'gid://shopify/ProductVariant/57386971791737' },
        'shimano-105-12speeds':{ saving: 180, price: 259, chainrings: ['50/34', '52/36'], variantId: 'gid://shopify/ProductVariant/57386971791737' },
        'mini-groupe-105-di2': { saving: 90,  price: 199, chainrings: ['50/34', '52/36'], variantId: 'gid://shopify/ProductVariant/57391274754425' },
        'sram-apex-axs':       { saving: 190, price: 259, chainrings: ['46T', '48T'],     variantId: 'gid://shopify/ProductVariant/57386971791737' },
    };
    const KORE_ARMS = ['165mm', '170mm'];

    // Poids groupsets connus localement
    const GROUPSET_WEIGHTS_G = {
        'mini-groupe-105-di2': 2700,
        'sram-apex-axs':       3000,
    };

    // Poids pneus par taille (paire, en grammes)
    const TIRES_WEIGHTS_G = {
        'gp-5000':           { '30': 540, '32': 560, '35': 730 },
        'hutchinson-twareg': { '38': 940, '40': 1010, '45': 1270 },
    };

    // Poids composants uniques (guidoline, boîtier)
    const MISC_WEIGHTS_G = {
        'guidoline-lezard-skin': 140,
        't47':                   80,
    };

    const steps = [
        { id: 'frame',    label: '01. CADRE',               type: 'frame' },
        { id: 'wheels',   label: '02. ROUES',               type: 'wheel' },
        { id: 'groupset', label: '03. GROUPE',              type: 'groupset' },
        { id: 'saddle',   label: '04. SELLE',               type: 'saddle' },
        { id: 'tires',    label: '05. PNEU',                type: 'tires' },
        { id: 'boitier',  label: '06. BOÎTIER DE PÉDALIER', type: 'boitier' },
        { id: 'guidoline',label: '07. GUIDOLINE',           type: 'guidoline' }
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
    const visibleSteps = steps;

    // Steps obligatoires : on ne peut pas avancer sans avoir fait un choix
    const REQUIRED_STEPS = new Set(['frame', 'wheels', 'groupset', 'saddle']);

    const isStepComplete = (stepId) => {
        if (stepId === 'frame') {
            if (!selections.frame) return false;
            // Toutes les options du cadre doivent être choisies
            const opts = variantOptions.frame || {};
            const product = selections.frame;
            const allOptsSet = product.options?.every(opt =>
                opt.values.length <= 1 || opts[opt.name]
            ) ?? true;
            // Si pas cockpit-included, le cockpit doit être sélectionné
            const cockpitOk = frameHasHandlebars || !!selections.handlebar;
            return allOptsSet && cockpitOk;
        }
        if (!REQUIRED_STEPS.has(stepId)) return true;
        return !!selections[stepId];
    };

    useEffect(() => {
        if (frameHasHandlebars && selections.handlebar) {
            setSelections(s => ({ ...s, handlebar: null }));
            setVariantOptions(v => ({ ...v, handlebar: {} }));
        }
    }, [frameHasHandlebars]);

    useEffect(() => {
        if (currentStep >= visibleSteps.length) {
            setCurrentStep(Math.max(visibleSteps.length - 1, 0));
        }
    }, [currentStep, visibleSteps.length]);

    const safeCurrentStep = Math.min(currentStep, visibleSteps.length - 1);
    const currentType = visibleSteps[safeCurrentStep].type;
    const currentStepId = visibleSteps[safeCurrentStep].id;

    const isStepUnlocked = (idx) => {
        if (idx === 0) return true;
        return visibleSteps.slice(0, idx).every(step => isStepComplete(step.id));
    };

    const canAdvance = isStepComplete(currentStepId);
    const allRequiredComplete = [...REQUIRED_STEPS].every(id => isStepComplete(id));
    const cockpitProducts = products.filter(p => p.productType?.toLowerCase() === 'handlebar');
    const selectedFrameHandle = selections.frame?.handle?.toLowerCase() || '';
    const availableOptions = products.filter(p => {
        if (p.productType?.toLowerCase() !== currentType) return false;
        if (p.handle === 'mini-groupe-105-di2' && !selectedFrameHandle.includes('lcr-018-d')) return false;
        return true;
    });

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
            const variant = getSelectedVariant(step.id);
            if (variant?.price?.amount) {
                total += parseFloat(variant.price?.amount || 0);
            } else if (selections[step.id]) {
                total += parseFloat(selections[step.id]?.priceRange?.minVariantPrice?.amount || 0);
            }
        });
        // Cockpit fusionné dans l'étape cadre
        if (!frameHasHandlebars) {
            const hVariant = getSelectedVariant('handlebar');
            if (hVariant?.price?.amount) total += parseFloat(hVariant.price.amount || 0);
        }
        // Supplément pédalier Kore si sélectionné
        if (crankset.choice === 'kore' && selections.groupset) {
            const cfg = KORE_CFG[selections.groupset.handle];
            if (cfg) total += cfg.price;
        }
        return Math.round(total);
    };

    // Poids des composants frameset hors cadre nu (ajoutés côté builder uniquement)
    const FRAMESET_EXTRA_G = 400 + 50 + 160; // fourche + jeu de direction + axes
    const HANDLEBAR_G = 320;                  // guidon (si cockpit-included)

    // Poids de cadre nu par handle + taille (fallback si Shopify n'a pas de poids)
    const FRAME_WEIGHTS_G = {
        'lcg071-d':  { 49: 1110, 52: 1140, 55: 1170, 58: 1200 },
        'lcgo074-d': { 49: 1200, 52: 1230, 55: 1280, 58: 1330 },
        'lcr-018-d': { _default: 1100 }, // poids constant quelle que soit la taille
    };

    const toGrams = (weight, unit) => {
        const u = (unit || 'KILOGRAMS').toUpperCase();
        if (u === 'GRAMS' || u === 'G') return weight;
        if (u === 'POUNDS' || u === 'LB') return weight * 453.592;
        if (u === 'OUNCES' || u === 'OZ') return weight * 28.3495;
        return weight * 1000;
    };

    const getFrameBaseGrams = () => {
        const product = selections.frame;
        if (!product) return 0;
        const variant = getSelectedVariant('frame');
        if (variant?.weight > 0) return toGrams(parseFloat(variant.weight), variant.weightUnit);
        const map = FRAME_WEIGHTS_G[product.handle];
        if (!map) return 0;
        if (map._default !== undefined) return map._default;
        const opts = variantOptions.frame || {};
        const sizeKey = Object.keys(opts).find(k => !isColorOption(k));
        const size = sizeKey ? parseInt(opts[sizeKey]) : null;
        return (size && map[size]) ? map[size] : Object.values(map).find(v => typeof v === 'number') || 0;
    };

    const calculateTotalWeight = () => {
        let totalWeight = 0;

        // Cadre + frameset extras
        const frameGrams = getFrameBaseGrams();
        if (frameGrams > 0) {
            totalWeight += frameGrams + FRAMESET_EXTRA_G;
            if (frameHasHandlebars) totalWeight += HANDLEBAR_G;
        }

        // Tous les autres composants sauf le cadre
        const otherSteps = [...steps.filter(s => s.id !== 'frame').map(s => s.id),
                            ...(!frameHasHandlebars ? ['handlebar'] : [])];
        otherSteps.forEach(stepId => {
            const variant = getSelectedVariant(stepId);
            let grams = variant?.weight ? toGrams(parseFloat(variant.weight), variant.weightUnit) : 0;

            // Poids depuis tables locales si Shopify = 0
            if (grams === 0) {
                if (stepId === 'groupset' && selections.groupset)
                    grams = GROUPSET_WEIGHTS_G[selections.groupset.handle] || 0;

                if (stepId === 'tires' && selections.tires) {
                    const map = TIRES_WEIGHTS_G[selections.tires.handle];
                    if (map) {
                        const size = String(parseInt(variantOptions.tires?.Taille || variantOptions.tires?.taille || '0'));
                        grams = map[size] || Object.values(map)[0] || 0;
                    }
                }

                if (['guidoline', 'boitier'].includes(stepId) && selections[stepId])
                    grams = MISC_WEIGHTS_G[selections[stepId].handle] || 0;
            }

            // Delta pédalier Kore
            if (stepId === 'groupset' && crankset.choice === 'kore' && selections.groupset && grams > 0) {
                const cfg = KORE_CFG[selections.groupset.handle];
                if (cfg) grams -= cfg.saving;
            }

            if (grams > 0) totalWeight += grams;
        });

        return totalWeight > 0 ? Math.round(totalWeight) : null;
    };

    // Slug spécifique pour les roues — basé sur le handle produit
    const getWheelsSlug = () => {
        const product = selections.wheels;
        if (!product) return null;
        if (product.handle === 'kore-no-logo') return 'no-logo';
        return 'default-title'; // Kore Cyclone et autres → roues avec logo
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
                            <img src={`/assets/BIKEBUILDER/LCR-018/wheels-${getWheelsSlug()}.png`} alt="Wheels"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10 animate-fadeIn" />
                        )}

                        {/* Z-15 : Pneu */}
                        {selections.tires && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/tires-${getSelectedValueSlug('tires')}.png`} alt="Tires"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-15 animate-fadeIn" />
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
                        {selections.handlebar && (
                            <img src={`/assets/BIKEBUILDER/LCR-018/handlebars-${getSelectedValueSlug('handlebars')}.png`} alt="handlebar"
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20 animate-fadeIn" />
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
                <div className="w-full lg:w-[42%] h-auto lg:h-[calc(100vh-6rem)] bg-black/30 backdrop-blur-2xl flex flex-col p-8 md:pt-10 md:px-12 md:pb-12 z-20 relative lg:rounded-r-lg border-l border-white/5 shadow-[inset_0_0_25px_rgba(0,0,0,0.18)]">
                    <div className="flex-1 min-h-0 flex flex-col">
                        <div className="flex-shrink-0">
                            {/* En-tête */}
                            <div className="pb-6 mb-2">
                                <h1 className="text-3xl font-heming font-black uppercase tracking-tight">CONFIGURATION</h1>
                                <div className="w-full h-1 bg-white/10 mt-2 relative rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                                        style={{ width: `${((currentStep + 1) / visibleSteps.length) * 100}%` }}
                                    />
                                </div>
                            </div>

                            {/* Onglets de navigation horizontaux */}
                            <div className="relative mb-8">
                                <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                                    <div className="flex gap-4 md:gap-6 font-azeret text-xs md:text-xs tracking-widest text-center min-w-min pb-2 pr-12">
                                        {visibleSteps.map((step, idx) => {
                                            const unlocked = isStepUnlocked(idx);
                                            return (
                                                <button
                                                    key={step.id}
                                                    disabled={!unlocked}
                                                    onClick={() => unlocked && setCurrentStep(idx)}
                                                    className={`pb-2 border-b-2 transition-all font-bold whitespace-nowrap flex-shrink-0 ${currentStep === idx
                                                        ? 'border-emerald-400 text-white font-black'
                                                        : unlocked
                                                            ? 'border-transparent text-zinc-500 hover:text-zinc-300 cursor-pointer'
                                                            : 'border-transparent text-zinc-700 opacity-40 cursor-not-allowed'
                                                        }`}
                                                >
                                                    {step.label.split('. ')[1]}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                {/* Fade gradient on the right */}
                                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black/80 via-black/40 to-transparent pointer-events-none" />
                                {/* Right scroll arrow }
                                <button
                                    onClick={() => {
                                        const container = document.querySelector('.overflow-x-auto');
                                        if (container) container.scrollBy({ left: 150, behavior: 'smooth' });
                                    }}
                                    className="absolute right-0 top-0 bottom-0 flex items-center justify-center pr-2 text-white hover:text-emerald-400 transition-colors z-10 drop-shadow-md"
                                >
                                    <ArrowRight size={24} className="animate-pulse" />
                                </button>
                                */}
                            </div>
                        </div>

                        <div className="flex-1 min-h-0 overflow-y-auto pr-1 scrollbar-none">
                            {/* Liste des modules Shopify de l'étape */}
                            <div className="space-y-3">
                                {availableOptions.map((product) => {
                                    const isSelected = selections[currentStepId]?.id === product.id;
                                    const displayPrice = Math.round(parseFloat(product.priceRange?.minVariantPrice?.amount || 0));

                                    return (
                                        <div key={product.id} className="group/item">
                                            <div
                                                onClick={() => handleProductSelect(product)}
                                                className={`p-4 border cursor-pointer transition-all duration-300 flex items-center justify-between ${isSelected
                                                    ? 'bg-white text-black border-white'
                                                    : 'bg-[#111213]/50 border-white/5 text-white hover:border-white/20 hover:bg-[#111213]'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    {currentStepId !== 'groupset' && (
                                                        <div className="w-12 h-12 bg-black/20 p-1 flex items-center justify-center border border-white/5 shrink-0">
                                                            <img
                                                                src={product.images?.edges?.[0]?.node?.url}
                                                                alt={product.title}
                                                                loading="lazy"
                                                                className="max-h-full max-w-full object-contain"
                                                            />
                                                        </div>
                                                    )}
                                                    <div>
                                                        <h3 className="font-heming font-bold text-sm uppercase tracking-wide leading-tight">
                                                            {product.title}
                                                        </h3>
                                                        <p className={`font-azeret text-[10px] mt-0.5 ${isSelected ? 'text-zinc-600' : 'text-zinc-500'}`}>
                                                            {product.tags?.[0] || 'NEC SPEC'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className="font-heming font-bold text-lg shrink-0 ml-2">{displayPrice}€</span>
                                            </div>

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
                                                                    <div className="flex gap-2 flex-wrap">
                                                                        {option.values.map(val => {
                                                                            const chosen = currentOpts[option.name] === val;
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
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

                                {availableOptions.length === 0 && (
                                    <div className="py-12 text-center border border-dashed border-white/5 bg-white/[0.01]">
                                    </div>
                                )}

                                {/* ===== PÉDALIER EMBARQUÉ DANS L'ÉTAPE GROUPE ===== */}
                                {currentStepId === 'groupset' && selections.groupset && (() => {
                                    const cfg = KORE_CFG[selections.groupset.handle];
                                    if (!cfg) return null;
                                    const isKore = crankset.choice === 'kore';
                                    return (
                                        <div className="mt-6 pt-6 border-t border-white/10">
                                            <span className="font-azeret text-[10px] text-zinc-500 uppercase tracking-[0.3em] block mb-3">Pédalier</span>
                                            <div className="space-y-2">
                                                <div onClick={() => setCrankset({ choice: 'stock', chainrings: '', arms: '170mm' })}
                                                    className={`p-4 border cursor-pointer transition-all duration-300 flex items-center justify-between ${!isKore ? 'bg-white text-black border-white' : 'bg-[#111213]/50 border-white/5 text-white hover:border-white/20 hover:bg-[#111213]'}`}>
                                                    <div>
                                                        <h3 className="font-heming font-bold text-sm uppercase tracking-wide">Pédalier standard</h3>
                                                        <p className={`font-azeret text-[10px] mt-0.5 ${!isKore ? 'text-zinc-600' : 'text-zinc-500'}`}>Inclus dans le groupe</p>
                                                    </div>
                                                    <span className="font-heming font-bold text-lg">Inclus</span>
                                                </div>
                                                <div onClick={() => setCrankset(c => ({ ...c, choice: 'kore', chainrings: cfg.chainrings[0], arms: '170mm' }))}
                                                    className={`p-4 border cursor-pointer transition-all duration-300 flex items-center justify-between ${isKore ? 'bg-white text-black border-white' : 'bg-[#111213]/50 border-white/5 text-white hover:border-white/20 hover:bg-[#111213]'}`}>
                                                    <div>
                                                        <h3 className="font-heming font-bold text-sm uppercase tracking-wide">Pédalier Kore Ti Carbone</h3>
                                                        <p className={`font-azeret text-[10px] mt-0.5 ${isKore ? 'text-zinc-600' : 'text-emerald-400'}`}>590g · -{cfg.saving}g vs standard</p>
                                                    </div>
                                                    <span className="font-heming font-bold text-lg">+{cfg.price}€</span>
                                                </div>
                                                {isKore && (
                                                    <div className="border border-white/10 border-t-0 bg-[#0a0b0c]/90 px-5 py-5 space-y-5 animate-fadeIn">
                                                        <div className="space-y-2">
                                                            <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest">Braquet</span>
                                                            <div className="flex gap-2 flex-wrap">
                                                                {cfg.chainrings.map(cr => (
                                                                    <button key={cr} onClick={() => setCrankset(c => ({ ...c, chainrings: cr }))}
                                                                        className={`px-4 py-2 font-azeret text-[10px] font-bold uppercase tracking-widest border transition-all ${crankset.chainrings === cr ? 'bg-emerald-400 text-black border-emerald-400' : 'bg-black/40 text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'}`}>
                                                                        {cr}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest">Manivelle</span>
                                                            <div className="flex gap-2 flex-wrap">
                                                                {KORE_ARMS.map(arm => (
                                                                    <button key={arm} onClick={() => setCrankset(c => ({ ...c, arms: arm }))}
                                                                        className={`px-4 py-2 font-azeret text-[10px] font-bold uppercase tracking-widest border transition-all ${crankset.arms === arm ? 'bg-emerald-400 text-black border-emerald-400' : 'bg-black/40 text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'}`}>
                                                                        {arm}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })()}

                                {/* ===== COCKPIT FUSIONNÉ DANS L'ÉTAPE CADRE ===== */}
                                {currentStepId === 'frame' && !frameHasHandlebars && cockpitProducts.length > 0 && (
                                    <div className="mt-6 pt-6 border-t border-white/10">
                                        <span className="font-azeret text-[10px] text-zinc-500 uppercase tracking-[0.3em] block mb-3">Cockpit</span>
                                        <div className="space-y-3">
                                            {cockpitProducts.map((product) => {
                                                const isSelected = selections.handlebar?.id === product.id;
                                                const displayPrice = Math.round(parseFloat(product.priceRange?.minVariantPrice?.amount || 0));
                                                const hOpts = variantOptions.handlebar || {};
                                                return (
                                                    <div key={product.id} className="group/item">
                                                        <div
                                                            onClick={() => {
                                                                const defaults = {};
                                                                product.options?.forEach(opt => { defaults[opt.name] = opt.values[0]; });
                                                                setSelections(s => ({ ...s, handlebar: product }));
                                                                setVariantOptions(v => ({ ...v, handlebar: defaults }));
                                                            }}
                                                            className={`p-4 border cursor-pointer transition-all duration-300 flex items-center justify-between ${isSelected ? 'bg-white text-black border-white' : 'bg-[#111213]/50 border-white/5 text-white hover:border-white/20 hover:bg-[#111213]'}`}
                                                        >
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-black/20 p-1 flex items-center justify-center border border-white/5 shrink-0">
                                                                    <img src={product.images?.edges?.[0]?.node?.url} alt={product.title} loading="lazy" className="max-h-full max-w-full object-contain" />
                                                                </div>
                                                                <div>
                                                                    <h3 className="font-heming font-bold text-sm uppercase tracking-wide leading-tight">{product.title}</h3>
                                                                    <p className={`font-azeret text-[10px] mt-0.5 ${isSelected ? 'text-zinc-600' : 'text-zinc-500'}`}>{product.tags?.[0] || 'NEC SPEC'}</p>
                                                                </div>
                                                            </div>
                                                            <span className="font-heming font-bold text-lg shrink-0 ml-2">{displayPrice > 0 ? `${displayPrice}€` : 'Inclus'}</span>
                                                        </div>
                                                        {isSelected && product.options?.some(o => o.values.length > 1 && o.name !== 'Title') && (
                                                            <div className="border border-white/10 border-t-0 bg-[#0a0b0c]/90 px-5 py-5 space-y-5 animate-fadeIn rounded-b-lg">
                                                                {product.options.map(option => {
                                                                    if (option.values.length <= 1 || option.name === 'Title') return null;
                                                                    return (
                                                                        <div key={option.name} className="space-y-0">
                                                                            <div className="flex items-center justify-between pb-1.5">
                                                                                <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest font-medium">{option.name}</span>
                                                                                {hOpts[option.name] && <span className="font-azeret text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{hOpts[option.name]}</span>}
                                                                            </div>
                                                                            <div className="flex gap-2 flex-wrap">
                                                                                {option.values.map(val => {
                                                                                    const chosen = hOpts[option.name] === val;
                                                                                    return (
                                                                                        <button
                                                                                            key={val}
                                                                                            onClick={() => setVariantOptions(v => ({ ...v, handlebar: { ...v.handlebar, [option.name]: val } }))}
                                                                                            className={`px-4 py-2 font-azeret text-[10px] font-bold uppercase tracking-widest transition-all duration-200 border ${chosen ? 'bg-emerald-400 text-black border-emerald-400' : 'bg-black/40 text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'}`}
                                                                                        >
                                                                                            {val}
                                                                                        </button>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* =========================================================
            PANNEAU DE FINNALISATION DU PRIX ET COMMANDE
        ========================================================= */}
                    <div className="pt-6 border-t border-white/10 mt-6 space-y-5 shrink-0">
                        <div className="flex justify-between items-end">
                            <span className="font-azeret text-xs text-zinc-500 uppercase tracking-widest pb-2">TOTAL</span>
                            <div className="flex flex-col items-end gap-1">
                                <span className="text-4xl font-heming font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500 leading-none">
                                    {calculateTotalPrice()}€
                                </span>
                                {calculateTotalWeight() && (
                                    <span className="font-azeret text-xs text-zinc-400 font-medium">
                                        Poids : {calculateTotalWeight()} g
                                    </span>
                                )}
                            </div>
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
                                <div className="flex-1 flex flex-col gap-1">
                                    <button
                                        disabled={!canAdvance}
                                        onClick={() => canAdvance && setCurrentStep(currentStep + 1)}
                                        className={`w-full font-heming font-bold uppercase tracking-widest text-xs py-4 active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${canAdvance ? 'bg-white text-black hover:bg-zinc-200 cursor-pointer' : 'bg-white/10 text-zinc-500 cursor-not-allowed'}`}
                                    >
                                        <span>Étape Suivante</span>
                                        <ArrowRight size={16} />
                                    </button>
                                    {!canAdvance && REQUIRED_STEPS.has(currentStepId) && (
                                        <p className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest text-center">
                                            {currentStepId === 'frame' && !selections.frame ? 'Choisissez un cadre pour continuer' :
                                             currentStepId === 'frame' && !frameHasHandlebars && !selections.handlebar ? 'Choisissez un cockpit pour continuer' :
                                             'Faites votre choix pour continuer'}
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <>
                                <button
                                    disabled={adding || !allRequiredComplete}
                                    onClick={async () => {
                                        setAdding(true);
                                        const stepItems = visibleSteps
                                            .map(step => {
                                                const v = getSelectedVariant(step.id);
                                                return v?.id ? { variantId: v.id, quantity: 1 } : null;
                                            })
                                            .filter(Boolean);
                                        // Cockpit fusionné
                                        if (!frameHasHandlebars) {
                                            const hv = getSelectedVariant('handlebar');
                                            if (hv?.id) stepItems.push({ variantId: hv.id, quantity: 1 });
                                        }
                                        // Pédalier Kore si sélectionné
                                        if (crankset.choice === 'kore' && selections.groupset) {
                                            const cfg = KORE_CFG[selections.groupset.handle];
                                            if (cfg?.variantId) stepItems.push({ variantId: cfg.variantId, quantity: 1 });
                                        }
                                        const items = stepItems;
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
                                {!allRequiredComplete && !adding && (
                                    <p className="font-azeret text-[9px] text-zinc-500 uppercase tracking-widest text-center mt-1">
                                        Cadre · roues · groupe · selle requis
                                    </p>
                                )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}