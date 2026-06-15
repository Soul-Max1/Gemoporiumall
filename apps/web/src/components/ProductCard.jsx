import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart.jsx';
import { useWishlist } from '@/hooks/useWishlist.jsx';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import { convertPrice } from '@/hooks/useExchangeRate.js';
import pb from '@/lib/pocketbaseClient';
import { toast } from 'sonner';
import { formatCurrencyPrice } from '@/lib/utils';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { selectedCurrency, exchangeRates } = useCurrencyContext();
  const [ratingData, setRatingData] = useState({ avg: product?.rating || 0, count: product?.reviews_count || 0 });

  useEffect(() => {
    if (!product?.id || product?.rating !== undefined) return;
    
    const fetchRating = async () => {
      try {
        const res = await pb.collection('reviews').getList(1, 50, { 
          filter: `product_id="${product.id}"`, 
          $autoCancel: false 
        });
        if(res.items && res.items.length > 0) {
          const avg = res.items.reduce((a, b) => a + (b.rating || 0), 0) / res.items.length;
          setRatingData({ avg: parseFloat(avg.toFixed(1)), count: res.totalItems });
        }
      } catch(e) {
        console.error("Error fetching reviews:", e);
      }
    };
    fetchRating();
  }, [product?.id, product?.rating]);

  if (!product || !product.id) {
    return null;
  }

  const isWishlisted = isInWishlist(product.id);
  const imageUrl = product.image ? (product.image.startsWith('http') ? product.image : pb.files.getUrl(product, product.image)) : 'https://images.unsplash.com/photo-1692188668706-492e080bd71c';
  
  const basePrice = product.price_inr ?? product.price ?? null;
  const originalBasePrice = product.originalPrice ?? (basePrice ? basePrice * 1.2 : null);
  
  const currentPrice = basePrice !== null ? convertPrice(basePrice, selectedCurrency, exchangeRates) : null;
  const currentOriginalPrice = originalBasePrice !== null ? convertPrice(originalBasePrice, selectedCurrency, exchangeRates) : null;
  
  const stock = product.stock ?? product.stock_quantity ?? 0;
  const name = product.name ?? 'Unnamed Product';

  const handleAddToCart = (e) => {
    if (e) e.preventDefault();
    if (stock === 0) return;
    
    if (!name || basePrice === null) {
      toast.error("Product information incomplete");
      return;
    }
    
    addToCart(product, 1);
    toast.success("Added to cart");
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div className="flex flex-col bg-card rounded-xl overflow-hidden border border-border h-full shadow-sm hover:shadow-md transition-shadow group">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Link to={`/product/${product.id}`} className="w-full h-full block">
          <img 
            src={imageUrl} 
            alt={name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        
        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur-sm z-10 shadow-sm transition-transform hover:scale-110 h-8 w-8"
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`h-4 w-4 transition-colors ${isWishlisted ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
        </Button>
      </div>
      
      <div className="p-5 flex flex-col flex-grow text-center">
        <Link to={`/product/${product.id}`} className="block mb-2">
          <h3 className="font-serif text-base font-semibold text-foreground line-clamp-2 transition-colors hover:text-primary">
            {name}
          </h3>
        </Link>

        {ratingData.count > 0 && (
          <div className="flex items-center justify-center gap-1.5 mb-3">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span className="text-sm font-medium text-foreground">{ratingData.avg}</span>
            <span className="text-xs text-muted-foreground">({ratingData.count})</span>
          </div>
        )}

        <div className="mt-auto pt-3 flex flex-col gap-4 items-center">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold tracking-wide text-foreground">
              {currentPrice !== null ? formatCurrencyPrice(currentPrice, selectedCurrency) : 'Price not available'}
            </span>
            {currentOriginalPrice && (
              <span className="text-xs text-muted-foreground line-through font-medium">
                {formatCurrencyPrice(currentOriginalPrice, selectedCurrency)}
              </span>
            )}
          </div>
          
          <Button 
            className="w-full rounded-md uppercase tracking-widest text-xs font-bold bg-primary text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] shadow-sm"
            onClick={handleAddToCart}
            disabled={stock === 0 || basePrice === null}
          >
            {stock === 0 ? 'Out of Stock' : basePrice === null ? 'Unavailable' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  );
}