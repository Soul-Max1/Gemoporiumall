import { useState, useEffect, createContext, useContext } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (currentUser && !currentUser.collectionName?.includes('admin')) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [currentUser]);

  const fetchWishlist = async () => {
    try {
      const records = await pb.collection('wishlist').getFullList({
        expand: 'product_id',
        $autoCancel: false
      });
      setWishlist(records);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    }
  };

  const toggleWishlist = async (productId) => {
    if (!currentUser) return alert('Please login to use wishlist');
    try {
      const existing = wishlist.find(item => item.product_id === productId);
      if (existing) {
        await pb.collection('wishlist').delete(existing.id, { $autoCancel: false });
      } else {
        await pb.collection('wishlist').create({
          user_id: currentUser.id,
          product_id: productId
        }, { $autoCancel: false });
      }
      fetchWishlist();
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);