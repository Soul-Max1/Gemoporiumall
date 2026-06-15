import React, { createContext, useContext, useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('gemporium_cart');
      if (!saved) return [];
      
      const parsed = JSON.parse(saved);
      // Validate all prices on load
      return parsed.map(item => {
        let price = Number(item.price_inr || item.price || 0);
        if (isNaN(price)) {
          price = 0;
        }
        return { 
          ...item, 
          price_inr: price, // Ensure normalized price field exists
          quantity: Number(item.quantity) || 1 
        };
      });
    } catch (e) {
      console.error('Failed to parse cart from local storage', e);
      return [];
    }
  });

  // Heal missing prices asynchronously if possible
  useEffect(() => {
    const healCartPrices = async () => {
      let needsUpdate = false;
      
      const healedCart = await Promise.all(cart.map(async (item) => {
        const currentPrice = Number(item.price_inr || item.price || 0);
        
        // If price is missing or 0, and we know the collection, try to fetch it
        if (currentPrice === 0 && item.collectionName && item.id) {
          try {
            const productData = await pb.collection(item.collectionName).getOne(item.id, { $autoCancel: false });
            const fetchedPrice = Number(productData.price_inr || productData.price || 0);
            
            if (fetchedPrice > 0 && !isNaN(fetchedPrice)) {
              needsUpdate = true;
              return { ...item, price_inr: fetchedPrice, price: fetchedPrice };
            }
          } catch (error) {
            console.error(`Failed to fetch missing price for item ${item.id}:`, error);
          }
        }
        return item;
      }));

      if (needsUpdate) {
        setCart(healedCart);
      }
    };

    if (cart.length > 0) {
      healCartPrices();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount to validate loaded cart

  useEffect(() => {
    localStorage.setItem('gemporium_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    // Validate price before adding
    let price = Number(product.price_inr || product.price || 0);
    if (isNaN(price)) {
      price = 0;
    }

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: (Number(item.quantity) || 0) + quantity } : item
        );
      }
      return [...prev, { ...product, price_inr: price, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity: Number(quantity) || 1 } : item
    ));
  };

  const clearCart = () => setCart([]);

  // Defensive checks for price calculations
  const subtotal = cart.reduce((sum, item) => {
    let price = Number(item.price_inr || item.price || 0);
    if (isNaN(price)) price = 0;
    
    const qty = Number(item.quantity) || 1;
    return sum + (price * qty);
  }, 0);
  
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, tax, total }}>
      {children}
    </CartContext.Provider>
  );
}