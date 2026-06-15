import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart.jsx';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import { convertPrice } from '@/hooks/useExchangeRate.js';
import { formatCurrencyPrice } from '@/lib/utils.js';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, subtotal, tax, total } = useCart();
  const { selectedCurrency, exchangeRates } = useCurrencyContext();
  const navigate = useNavigate();

  // Convert aggregate totals from base INR cart
  const convertedSubtotal = convertPrice(subtotal, selectedCurrency, exchangeRates);
  const convertedTax = convertPrice(tax, selectedCurrency, exchangeRates);
  const convertedTotal = convertPrice(total, selectedCurrency, exchangeRates);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-serif font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added any items to your cart yet. Discover our collection of fine jewelry and gemstones.</p>
        <Link to="/jewellery" className="w-full">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg rounded-xl transition-all active:scale-[0.98]">
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl min-h-[80vh]">
      <h1 className="text-3xl md:text-4xl font-serif font-bold mb-10">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5">
          {cart.map(item => {
            let basePrice = Number(item.price_inr || item.price || 0);
            if (isNaN(basePrice)) basePrice = 0;
            
            const quantity = Number(item.quantity) || 1;
            
            // Currency conversions for item
            const itemPriceLocal = convertPrice(basePrice, selectedCurrency, exchangeRates);
            const itemTotalLocal = itemPriceLocal * quantity;
            const hasValidPrice = basePrice > 0;

            return (
              <div key={item.id} className="flex flex-col sm:flex-row gap-5 p-5 border border-border rounded-2xl bg-card shadow-sm transition-all hover:shadow-md">
                <div className="w-full sm:w-28 sm:h-28 aspect-square rounded-xl overflow-hidden bg-muted/30 shrink-0 border border-border">
                  {item.image ? (
                    <img 
                      src={pb.files.getUrl(item, item.image)} 
                      alt={item.name || 'Product'} 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <ShoppingBag className="w-8 h-8 opacity-20" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4 sm:mb-0">
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-foreground line-clamp-2">
                        {item.name || 'Unnamed Product'}
                      </h3>
                      {item.category && (
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">
                          {item.category}
                        </p>
                      )}
                    </div>
                    <div className="text-left sm:text-right">
                      {hasValidPrice ? (
                        <p className="font-bold text-lg tabular-nums text-[#D4AF37]">
                          {formatCurrencyPrice(itemTotalLocal, selectedCurrency)}
                        </p>
                      ) : (
                        <p className="text-sm font-medium text-destructive bg-destructive/10 px-2 py-1 rounded-md inline-block">
                          Price not available
                        </p>
                      )}
                      {quantity > 1 && hasValidPrice && (
                        <p className="text-xs text-muted-foreground mt-1 tabular-nums">
                          {formatCurrencyPrice(itemPriceLocal, selectedCurrency)} each
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50 sm:border-none sm:pt-0">
                    <div className="flex items-center border border-border rounded-lg bg-background">
                      <button 
                        onClick={() => updateQuantity(item.id, quantity - 1)} 
                        className="p-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors rounded-l-lg disabled:opacity-50"
                        disabled={quantity <= 1}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium tabular-nums select-none">
                        {quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, quantity + 1)} 
                        className="p-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors rounded-r-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      className="text-destructive hover:text-destructive/80 text-sm font-medium flex items-center gap-1.5 px-3 py-2 rounded-md hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" /> 
                      <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm sticky top-24">
            <h2 className="text-xl font-serif font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Subtotal ({cart.length} items)</span>
                <span className="font-medium tabular-nums">{formatCurrencyPrice(convertedSubtotal, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Estimated Tax (18% GST)</span>
                <span className="font-medium tabular-nums">{formatCurrencyPrice(convertedTax, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              
              <div className="border-t border-border pt-5 mt-5 flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-[#D4AF37] tabular-nums">
                  {formatCurrencyPrice(convertedTotal, selectedCurrency)}
                </span>
              </div>
            </div>
            
            <Button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg font-bold rounded-xl transition-all active:scale-[0.98] shadow-md hover:shadow-lg"
              disabled={total <= 0}
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}