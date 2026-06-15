import { useState, useEffect, useCallback } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export function useWishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  const fetchWishlist = useCallback(async () => {
    if (!currentUser) {
      setWishlist([]);
      setLoading(false);
      return;
    }
    try {
      const records = await pb.collection('wishlist').getFullList({
        filter: `user_id = "${currentUser.id}"`,
        expand: 'product_id',
        $autoCancel: false
      });
      setWishlist(records);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggleWishlist = async (productId) => {
    if (!currentUser) {
      toast.error("Please login to manage your wishlist");
      return;
    }
    
    const existingItem = wishlist.find(item => item.product_id === productId);
    
    try {
      if (existingItem) {
        await pb.collection('wishlist').delete(existingItem.id, { $autoCancel: false });
        setWishlist(prev => prev.filter(item => item.id !== existingItem.id));
        toast.success("Removed from wishlist");
      } else {
        const record = await pb.collection('wishlist').create({
          user_id: currentUser.id,
          product_id: productId
        }, { $autoCancel: false });
        
        // Fetch the expanded record to get product details
        const expandedRecord = await pb.collection('wishlist').getOne(record.id, {
          expand: 'product_id',
          $autoCancel: false
        });
        
        setWishlist(prev => [...prev, expandedRecord]);
        toast.success("Added to wishlist");
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      toast.error("Failed to update wishlist");
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.product_id === productId);
  };

  return { wishlist, toggleWishlist, isInWishlist, loading, fetchWishlist };
}