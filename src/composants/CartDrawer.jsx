// src/composants/CartDrawer.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShieldCheck } from 'lucide-react';

export default function CartDrawer() {
    const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal, redirectToCheckout } = useCart();

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[10000] overflow-hidden font-sans">
            {/* Overlay semi-transparent - clickable to close */}
            <div
                className="absolute inset-0 bg-black/20 transition-opacity pointer-events-auto"
                onClick={() => setIsCartOpen(false)}
            />

            {/* ===== MOBILE VERSION: Bottom Sheet Drawer ===== */}
            <div className="md:hidden absolute inset-x-0 bottom-0 pointer-events-none">
                <div className="bg-[#111213]/95 backdrop-blur-md border-t border-white/10 text-white flex flex-col max-h-[90vh] pointer-events-auto shadow-[0_-10px_40px_rgba(0,0,0,0.6)]">
                    
                    {/* Header with close button */}
                    <div className="flex items-center justify-between px-5 py-4 shrink-0 border-b border-white/5">
                        <span className="font-azeret text-xs uppercase tracking-wider text-zinc-400">Panier</span>
                        <button
                            onClick={() => setIsCartOpen(false)}
                            className="p-1.5 text-zinc-500 hover:text-white hover:bg-white/5 rounded-md transition-all"
                            aria-label="Fermer le panier"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Scrollable items */}
                    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                        {cart.length === 0 ? (
                            <div className="text-center py-12 font-azeret text-[10px] text-zinc-600 uppercase tracking-widest">
                                Panier vide
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div
                                    key={item.cartItemId}
                                    className="flex gap-3 bg-black/40 p-3 border border-white/5 rounded-lg transition-all hover:border-white/10"
                                >
                                    <div className="w-12 h-12 bg-zinc-950 border border-white/5 rounded flex items-center justify-center p-1 shrink-0">
                                        {item.image && (
                                            <img src={item.image} alt={item.title} className="object-contain max-h-full max-w-full" />
                                        )}
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between min-w-0">
                                        <div className="pr-2">
                                            <h4 className="font-heming font-bold text-[10px] uppercase tracking-wide truncate">{item.title}</h4>
                                            {item.variantTitle && (
                                                <p className="font-azeret text-[8px] text-zinc-500 truncate mt-0.5">{item.variantTitle}</p>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <div className="flex items-center border border-white/10 rounded bg-black/20 px-1 py-0.5 font-azeret text-[9px]">
                                                <button
                                                    onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                                    className="text-zinc-500 hover:text-white transition-colors"
                                                >
                                                    <Minus size={7} />
                                                </button>
                                                <span className="px-2 font-bold text-zinc-300">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                                    className="text-zinc-500 hover:text-white transition-colors"
                                                >
                                                    <Plus size={7} />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-azeret text-[10px] font-bold text-emerald-400">
                                                    {Math.round(parseFloat(item.price)) * item.quantity}€
                                                </span>
                                                <button
                                                    onClick={() => removeFromCart(item.cartItemId)}
                                                    className="text-zinc-600 hover:text-red-400 p-0.5 transition-colors"
                                                >
                                                    <Trash2 size={11} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {cart.length > 0 && (
                        <div className="p-4 border-t border-white/5 bg-black/50 space-y-3 shrink-0">
                            <div className="flex justify-between items-baseline px-1">
                                <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-wider">TOTAL:</span>
                                <span className="text-lg font-heming font-black text-white">{Math.round(cartTotal)}€</span>
                            </div>
                            <button
                                onClick={redirectToCheckout}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-heming font-black uppercase text-[10px] tracking-wider py-2 rounded transition-all"
                            >
                                CHECKOUT ➔
                            </button>
                            <div className="flex items-center justify-center gap-1.5 text-zinc-600">
                                <ShieldCheck size={10} className="text-emerald-600/60" />
                                <span className="font-azeret text-[7px] uppercase tracking-widest">SECURE SHOPIFY</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ===== DESKTOP VERSION: Right-side Card Drawer ===== */}
            <div className="hidden md:block absolute top-[130px] right-0 bottom-0 pointer-events-none w-full md:w-[420px] rounded-l-xl">
                <div className="bg-[#111213]/95 backdrop-blur-md border-l border-t rounded-l-md border-white/10 text-white flex flex-col h-full pointer-events-auto shadow-[-10px_0_40px_rgba(0,0,0,0.6)]">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 shrink-0 border-b border-white/5">
                        <span className="font-azeret text-xs uppercase tracking-wider text-zinc-400">Panier</span>
                        <button
                            onClick={() => setIsCartOpen(false)}
                            className="p-1.5 text-zinc-500 hover:text-white hover:bg-white/5 rounded-md transition-all"
                            aria-label="Fermer le panier"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Scrollable items */}
                    <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                        {cart.length === 0 ? (
                            <div className="text-center py-16 font-azeret text-[10px] text-zinc-600 uppercase tracking-widest">
                                Panier vide
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div
                                    key={item.cartItemId}
                                    className="flex gap-3 bg-black/40 p-4 border border-white/5 rounded-lg transition-all hover:border-white/10"
                                >
                                    <div className="w-16 h-16 bg-zinc-950 border border-white/5 rounded flex items-center justify-center p-1 shrink-0">
                                        {item.image && (
                                            <img src={item.image} alt={item.title} className="object-contain max-h-full max-w-full" />
                                        )}
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between min-w-0">
                                        <div className="pr-2">
                                            <h4 className="font-heming font-bold text-[11px] uppercase tracking-wide truncate">{item.title}</h4>
                                            {item.variantTitle && (
                                                <p className="font-azeret text-[8px] text-zinc-500 truncate mt-0.5">{item.variantTitle}</p>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <div className="flex items-center border border-white/10 rounded bg-black/20 px-1.5 py-0.5 font-azeret text-[10px]">
                                                <button
                                                    onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                                    className="text-zinc-500 hover:text-white transition-colors"
                                                >
                                                    <Minus size={8} />
                                                </button>
                                                <span className="px-2.5 font-bold text-zinc-300">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                                    className="text-zinc-500 hover:text-white transition-colors"
                                                >
                                                    <Plus size={8} />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-azeret text-[11px] font-bold text-emerald-400">
                                                    {Math.round(parseFloat(item.price)) * item.quantity}€
                                                </span>
                                                <button
                                                    onClick={() => removeFromCart(item.cartItemId)}
                                                    className="text-zinc-600 hover:text-red-400 p-1 transition-colors"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {cart.length > 0 && (
                        <div className="p-5 border-t border-white/5 bg-black/50 space-y-4 shrink-0">
                            <div className="flex justify-between items-baseline px-1">
                                <span className="font-azeret text-[9px] text-zinc-500 uppercase tracking-wider">TOTAL NET:</span>
                                <span className="text-xl font-heming font-black text-white">{Math.round(cartTotal)}€</span>
                            </div>
                            <button
                                onClick={redirectToCheckout}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-heming font-black uppercase text-[11px] tracking-wider py-3 rounded-md transition-all shadow-[0_4px_15px_rgba(16,185,129,0.2)]"
                            >
                                CHECKOUT DIRECT ➔
                            </button>
                            <div className="flex items-center justify-center gap-1.5 text-zinc-600">
                                <ShieldCheck size={11} className="text-emerald-600/60" />
                                <span className="font-azeret text-[7px] uppercase tracking-widest">SECURE SHOPIFY GATEWAY</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}