import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist.jsx';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import { convertPrice } from '@/hooks/useExchangeRate.js';
import { formatCurrencyPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Minus, Plus, Heart, ChevronLeft, ShieldCheck } from 'lucide-react';
import ReviewsSection from '@/components/ReviewsSection.jsx';
import ProductCard from '@/components/ProductCard.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [collectionName, setCollectionName] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { selectedCurrency, exchangeRates } = useCurrencyContext();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        let record;
        let colName = 'jewellery_products';
        
        try {
          record = await pb.collection('jewellery_products').getOne(id, { $autoCancel: false });
        } catch (e) {
          record = await pb.collection('gemstones_products').getOne(id, { $autoCancel: false });
          colName = 'gemstones_products';
        }
        
        setProduct(record);
        setCollectionName(colName);
        
        const related = await pb.collection(colName).getList(1, 4, {
          filter: `id!="${record.id}"`,
          $autoCancel: false
        });
        setRelatedProducts(related.items);
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error("Product not found");
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id, navigate]);

  if (loading) return <div className="container mx-auto px-4 py-32 text-center font-serif text-2xl">Loading exquisite details...</div>;
  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);
  const stock = product.stock ?? product.stock_quantity ?? 0;
  const basePrice = product.price_inr || product.price || 0;
  
  // Calculate localized price
  const displayPrice = convertPrice(basePrice, selectedCurrency, exchangeRates);

  const handleAdd = () => {
    addToCart(product, quantity);
    toast.success(`Added ${quantity} to cart`);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Link to={collectionName === 'jewellery_products' ? '/jewellery' : '/gemstones'} className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-10 transition-colors uppercase tracking-widest">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Collection
      </Link>

      <div className="grid md:grid-cols-2 gap-16 mb-24">
        <div className="relative aspect-[4/5] bg-muted border border-border/50 rounded-2xl overflow-hidden shadow-sm">
          {product.image ? (
            <img 
              src={pb.files.getUrl(product, product.image)} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground font-serif">Image Unavailable</div>
          )}
        </div>

        <div className="flex flex-col justify-center py-8">
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold border border-[#D4AF37] px-4 py-1.5 rounded-full">
              {collectionName === 'jewellery_products' ? 'Fine Jewellery' : 'Precious Gemstone'}
            </span>
            <span className={`text-xs uppercase tracking-widest font-semibold ${stock > 0 ? 'text-green-600' : 'text-destructive'}`}>
              {stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-6">{product.name}</h1>
          
          <div className="mb-8">
            <p className="text-4xl font-semibold text-[#D4AF37] tracking-wide">
              {formatCurrencyPrice(displayPrice, selectedCurrency)}
            </p>
          </div>
          
          <div className="prose prose-lg text-muted-foreground mb-10 leading-relaxed font-light">
            <p>{product.description || "Experience the epitome of luxury with this exquisite piece, crafted to perfection for those who appreciate fine details and timeless elegance."}</p>
          </div>

          <div className="flex items-center gap-3 mb-10 text-sm text-muted-foreground bg-muted/50 p-4 border border-border rounded-lg">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            <span>100% Authentic & Certified. Secure shipping included.</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto">
            <div className="flex items-center border border-border h-14 px-2 w-full sm:w-32 shrink-0 bg-background rounded-lg shadow-sm">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:text-primary transition-colors disabled:opacity-50"
                disabled={stock === 0}
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="flex-1 text-center font-medium text-foreground">{quantity}</span>
              <button 
                onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                className="p-3 hover:text-primary transition-colors disabled:opacity-50"
                disabled={stock === 0}
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <Button 
              onClick={handleAdd}
              disabled={stock === 0}
              className="flex-1 w-full h-14 rounded-lg bg-primary text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-primary/90 text-sm uppercase tracking-widest font-bold transition-all active:scale-[0.98] shadow-md"
            >
              {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className={`h-14 w-14 rounded-lg shrink-0 border-border hover:bg-muted transition-colors ${isWishlisted ? 'border-[#D4AF37] bg-[#D4AF37]/10' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Add to Wishlist"
            >
              <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-16">
        <ReviewsSection productId={product.id} productCategory={collectionName} />
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-24 pt-16 border-t border-border">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Similar Pieces</h2>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}