import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'noir-cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable — silently continue
    }
  }, [items]);

  function addToCart(product, variant) {
    setItems(prev => {
      const existing = prev.findIndex(
        item => item.product.id === product.id && item.variant === variant
      );
      if (existing !== -1) {
        const updated = [...prev];
        updated[existing] = { ...updated[existing], qty: updated[existing].qty + 1 };
        return updated;
      }
      return [...prev, { product, variant, qty: 1 }];
    });
  }

  function removeFromCart(index) {
    setItems(prev => prev.filter((_, i) => i !== index));
  }

  function updateQty(index, delta) {
    setItems(prev => {
      const updated = [...prev];
      const next = updated[index].qty + delta;
      if (next <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index] = { ...updated[index], qty: next };
      return updated;
    });
  }

  function clearCart() {
    setItems([]);
  }

  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

  const cartTotal = items.reduce((sum, item) => {
    const price = parseFloat(item.product.price.replace(/[$,]/g, ''));
    return sum + (isNaN(price) ? 0 : price * item.qty);
  }, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
