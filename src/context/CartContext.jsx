import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { createCart, addToCart, removeFromCart, updateCartLine, fetchCart } from '../utils/shopify.js';

const CartContext = createContext(null);

const CART_EXPIRY_DAYS = 7;

function saveCart(id) {
  try {
    const payload = { id, expires: Date.now() + CART_EXPIRY_DAYS * 24 * 60 * 60 * 1000 };
    localStorage.setItem('nec_cart', JSON.stringify(payload));
  } catch {}
}

function loadCartId() {
  try {
    const raw = localStorage.getItem('nec_cart');
    if (!raw) return null;
    const { id, expires } = JSON.parse(raw);
    if (Date.now() > expires) { localStorage.removeItem('nec_cart'); return null; }
    return id;
  } catch { return null; }
}

function clearCart() {
  try { localStorage.removeItem('nec_cart'); } catch {}
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedId = loadCartId();
    if (savedId) {
      fetchCart(savedId).then(c => {
        if (c) setCart(c);
        else clearCart();
      });
    }
  }, []);

  const addItem = useCallback(async (variantId, quantity = 1) => {
    setLoading(true);
    setError(null);
    try {
      let updated;
      if (cart) {
        updated = await addToCart(cart.id, variantId, quantity);
        if (!updated) {
          // Panier Shopify expiré — on en crée un nouveau
          updated = await createCart(variantId, quantity);
        }
      } else {
        updated = await createCart(variantId, quantity);
      }
      if (updated) {
        saveCart(updated.id);
        setCart(updated);
        setIsCartOpen(true);
      } else {
        setError("Impossible d'ajouter au panier. Veuillez réessayer.");
      }
    } catch {
      setError("Erreur réseau. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }, [cart]);

  const removeFromCartHandler = useCallback(async (lineId) => {
    if (!cart) return;
    setLoading(true);
    try {
      const updated = await removeFromCart(cart.id, lineId);
      if (updated) {
        saveCart(updated.id);
        setCart(updated);
      }
    } catch {
      setError("Impossible de supprimer l'article.");
    } finally {
      setLoading(false);
    }
  }, [cart]);

  const removeItem = removeFromCartHandler;

  const addMultipleItems = useCallback(async (variantItems) => {
    setLoading(true);
    setError(null);
    try {
      let current = cart;
      for (const { variantId, quantity } of variantItems) {
        if (current) {
          current = await addToCart(current.id, variantId, quantity);
          if (!current) current = await createCart(variantId, quantity);
        } else {
          current = await createCart(variantId, quantity);
        }
        if (!current) { setError("Impossible d'ajouter au panier."); break; }
      }
      if (current) {
        saveCart(current.id);
        setCart(current);
        setIsCartOpen(true);
      }
    } catch {
      setError("Erreur réseau. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }, [cart]);

  const updateQuantity = useCallback(async (lineId, quantity) => {
    if (!cart) return;
    if (quantity <= 0) {
      await removeFromCartHandler(lineId);
      return;
    }
    setLoading(true);
    try {
      const updated = await updateCartLine(cart.id, lineId, quantity);
      if (updated) {
        saveCart(updated.id);
        setCart(updated);
      }
    } catch {
      setError("Impossible de mettre à jour la quantité.");
    } finally {
      setLoading(false);
    }
  }, [cart]);

  const updateItem = updateQuantity;

  // Transform Shopify cart to CartDrawer format WITH SAFETY CHECKS
  const transformedCart = cart?.lines?.edges?.map(({ node }) => ({
    cartItemId: node.id,
    variantId: node?.merchandise?.id,
    title: node?.merchandise?.product?.title || 'Produit inconnu',
    variantTitle: node?.merchandise?.title || '',
    price: node?.merchandise?.price?.amount || '0',
    quantity: node.quantity || 1,
    image: node?.merchandise?.product?.images?.edges?.[0]?.node?.url || ''
  })) ?? [];

  // Safe Total Calculation
  const cartTotal = cart?.cost?.totalAmount?.amount 
    ? parseFloat(cart.cost.totalAmount.amount) 
    : transformedCart.reduce((sum, item) => sum + (parseFloat(item.price || 0) * item.quantity), 0);

  const redirectToCheckout = useCallback(() => {
    if (cart?.checkoutUrl) {
      window.open(cart.checkoutUrl, '_blank');
    }
  }, [cart]);

  // Safe Item Count Calculation
  const itemCount = cart?.lines?.edges?.reduce((acc, { node }) => acc + (node.quantity || 0), 0) ?? 0;

  return (
    <CartContext.Provider value={{ 
      cart: transformedCart, 
      isCartOpen, 
      setIsCartOpen, 
      loading, 
      error, 
      addItem, 
      addMultipleItems, 
      removeItem,
      removeFromCart: removeFromCartHandler,
      updateItem, 
      updateQuantity,
      cartTotal,
      redirectToCheckout,
      itemCount 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}