import { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext(null);

const STORAGE_KEY = 'noir-wishlist';

function getToken() {
  try {
    const auth = localStorage.getItem('noir-auth');
    return auth ? JSON.parse(auth).token : null;
  } catch {
    return null;
  }
}

export function WishlistProvider({ children }) {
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
      // storage quota exceeded or private mode — fail silently
    }
  }, [items]);

  function addToWishlist(product) {
    setItems(prev => {
      if (prev.some(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
    const token = getToken();
    if (!token) return;
    fetch('/api/wishlist/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ productId: product.id }),
    }).catch(() => {});
  }

  function removeFromWishlist(productId) {
    setItems(prev => prev.filter(item => item.id !== productId));
    const token = getToken();
    if (!token) return;
    fetch(`/api/wishlist/${productId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  }

  function isWishlisted(productId) {
    return items.some(item => item.id === productId);
  }

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be inside WishlistProvider');
  return ctx;
}
