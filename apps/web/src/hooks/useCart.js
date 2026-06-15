import { useState, useEffect, createContext, useContext } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (currentUser && !currentUser.collectionName?.includes('admin')) {
      fetchCart();
    } else {
      setCartItems([]);
    }
  }, [currentUser]);

  const fetchCart = async () => {
    try {
      const records = await pb.collection('cart_items').getFullList({
        expand: 'product_id',
        $autoCancel: false
      });
      setCartItems(records);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!currentUser) return alert('Please login to add to cart');
    try {
      const existing = cartItems.find(item => item.product_id === productId);
      if (existing) {
        await pb.collection('cart_items').update(existing.id, {
          quantity: existing.quantity + quantity
        }, { $autoCancel: false });
      } else {
        await pb.collection('cart_items').create({
          user_id: currentUser.id,
          product_id: productId,
          quantity
        }, { $autoCancel: false });
      }
      fetchCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await pb.collection('cart_items').delete(id, { $autoCancel: false });
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const cartTotal = cartItems.reduce((total, item) => {
    return total + (item.expand?.product_id?.price || 0) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);