import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, ExternalLink, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatIndianPrice } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';

export default function ProductHoverModal({ isOpen, onClose, product, onAddToCart }) {
  const navigate = useNavigate();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!product) return null;

  const price = product.price_inr ?? product.price;
  const originalPrice = product.originalPrice ?? (price ? price * 1.2 : null);
  const imageUrl = product.image 
    ? (product.image.startsWith('http') ? product.image : pb.files.getUrl(product, product.image)) 
    : 'https://images.unsplash.com/photo-1692188668706-492e080bd71c';
  const name = product.name ?? 'Exclusive Jewelry';
  const description = product.description ?? 'Experience timeless elegance with this handcrafted piece, designed to elevate your sophisticated style.';

  const handleNavigate = () => {
    onClose();
    navigate(`/product/${product.id}`);
  };

  const handleBackdropClick = (e) => {
    // Only close if the user clicked the backdrop, not the modal content itself
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm pointer-events-auto p-4 sm:p-6"
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[hsl(var(--modal-background))] border border-[hsl(var(--modal-border))/0.3] rounded-xl shadow-[var(--modal-shadow)] flex flex-col md:flex-row overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/10 hover:bg-[#D4AF37] hover:text-black text-foreground transition-colors duration-300"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Left: Product Image */}
            <div className="w-full md:w-1/2 h-[40vh] md:h-auto relative bg-secondary/50 overflow-hidden group">
              <img
                src={imageUrl}
                alt={name}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-primary text-[#D4AF37] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md border border-[#D4AF37]/30">
                Premium
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col overflow-y-auto">
              <div className="text-xs text-[#D4AF37] font-semibold uppercase tracking-widest mb-2">
                {product.category || 'Luxury Collection'}
              </div>
              
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4 leading-tight">
                {name}
              </h2>

              <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-border/50">
                <span className="text-3xl md:text-4xl font-bold text-[#D4AF37] tracking-tight">
                  {price !== null ? formatIndianPrice(price) : 'Price unavailable'}
                </span>
                {originalPrice && (
                  <span className="text-lg text-muted-foreground line-through decoration-destructive/60">
                    {formatIndianPrice(originalPrice)}
                  </span>
                )}
              </div>

              <div className="prose prose-sm text-muted-foreground mb-8">
                <p className="line-clamp-4 leading-relaxed">{description}</p>
              </div>

              <div className="flex flex-col gap-3 mb-8">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span>Certified Authenticity Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Truck className="w-4 h-4 text-[#D4AF37]" />
                  <span>Secure & Insured Shipping</span>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3">
                <Button
                  className="w-full h-12 text-sm uppercase tracking-widest font-bold bg-[#D4AF37] text-black hover:bg-[#FAD973] hover:shadow-lg transition-all duration-300"
                  onClick={onAddToCart}
                  disabled={!price}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full h-12 text-sm uppercase tracking-widest font-bold border-[#D4AF37]/50 text-foreground hover:bg-[#D4AF37]/10 transition-all duration-300"
                  onClick={handleNavigate}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Full Details
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}