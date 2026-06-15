import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import { convertPrice } from '@/hooks/useExchangeRate.js';
import { formatCurrencyPrice } from '@/lib/utils.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import apiServerClient from '@/lib/apiServerClient';

export default function CheckoutPage() {
  const { cart } = useCart();
  const { currentUser } = useAuth();
  const { selectedCurrency, exchangeRates } = useCurrencyContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  // Calculate base INR totals
  const safeSubtotalINR = cart.reduce((sum, item) => {
    const price = Number(item.price_inr) || Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + (price * qty);
  }, 0);
  
  const safeTaxINR = safeSubtotalINR * 0.18;
  const safeTotalINR = safeSubtotalINR + safeTaxINR;

  // Calculate local currency display totals
  const localSubtotal = convertPrice(safeSubtotalINR, selectedCurrency, exchangeRates);
  const localTax = convertPrice(safeTaxINR, selectedCurrency, exchangeRates);
  const localTotal = convertPrice(safeTotalINR, selectedCurrency, exchangeRates);

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayPalCheckout = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error("Please login to place an order");
      navigate('/login?redirect=/checkout');
      return;
    }
    if (!termsAccepted) {
      toast.error("Please accept the Terms and Conditions to proceed");
      return;
    }

    if (!formData.name || !formData.email || !formData.address || !formData.city || !formData.state || !formData.pincode || !formData.phone) {
      toast.error("Please fill in all required shipping details");
      return;
    }

    if (safeTotalINR <= 0) {
      toast.error("Invalid order total.");
      return;
    }

    setLoading(true);
    try {
      const order_number = 'ORD-' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
      const orderData = {
        user_id: currentUser.id,
        order_number: order_number,
        products: cart,
        total_price: safeTotalINR, // Database stores base currency
        subtotal_inr: safeSubtotalINR,
        tax_inr: safeTaxINR,
        currency: 'INR', // Payment processes in base or convert appropriately in backend
        payment_status: 'pending',
        order_status: 'pending',
        shipping_address: formData,
        payment_method: 'PayPal'
      };

      const orderRecord = await pb.collection('orders').create(orderData, { $autoCancel: false });

      const productNames = cart.map(item => item.name).join(', ');
      
      // Request payment in user's selected currency or base INR depending on backend capability
      // Sending both so backend can decide.
      const response = await apiServerClient.fetch('/paypal/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: localTotal, // Local total sent
          currency: selectedCurrency,
          baseAmount: safeTotalINR,
          productName: `Gemporiumall Order: ${productNames}`.substring(0, 120),
          successUrl: `${window.location.origin}/order-confirmation/${orderRecord.id}`,
          cancelUrl: `${window.location.origin}/checkout`
        })
      });

      const data = await response.json();
      
      if (!data.approvalUrl) {
        throw new Error("Failed to generate PayPal approval URL");
      }

      window.location.href = data.approvalUrl;

    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("Checkout failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Secure Checkout</h1>
        <div className="w-16 h-1 bg-primary mx-auto"></div>
      </div>
      
      <form onSubmit={handlePayPalCheckout} className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-card p-8 border border-border shadow-sm rounded-2xl">
            <h2 className="text-xl font-serif font-semibold mb-6 uppercase tracking-wider border-b pb-4">Shipping Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" name="name" required value={formData.name} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Street Address *</Label>
                <Input id="address" name="address" required value={formData.address} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input id="city" name="city" required value={formData.city} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input id="state" name="state" required value={formData.state} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pincode">PIN Code *</Label>
                <Input id="pincode" name="pincode" required value={formData.pincode} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" name="phone" required value={formData.phone} onChange={handleInputChange} className="rounded-lg bg-background" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-card p-8 border border-border shadow-sm rounded-2xl sticky top-32">
            <h2 className="text-xl font-serif font-semibold mb-6 uppercase tracking-wider border-b border-border pb-4">Order Summary</h2>
            
            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
              {cart.map((item, idx) => {
                const itemBasePrice = Number(item.price_inr) || Number(item.price) || 0;
                const itemQty = Number(item.quantity) || 1;
                
                // Display in local currency
                const itemLocalPrice = convertPrice(itemBasePrice, selectedCurrency, exchangeRates);
                const itemLocalTotal = itemLocalPrice * itemQty;
                
                return (
                  <div key={idx} className="flex gap-4 items-center">
                    <div className="w-20 h-20 bg-muted border border-border rounded-lg shrink-0 overflow-hidden">
                      {item.image && <img src={pb.files.getUrl(item, item.image)} alt={item.name} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-serif font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">Qty: {itemQty}</p>
                    </div>
                    <p className="font-semibold text-sm shrink-0 tabular-nums">
                      {formatCurrencyPrice(itemLocalTotal, selectedCurrency)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-4 text-sm border-t border-border pt-6 mb-8">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium tabular-nums">{formatCurrencyPrice(localSubtotal, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">GST (18%)</span>
                <span className="font-medium tabular-nums">{formatCurrencyPrice(localTax, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-green-600">Complimentary</span>
              </div>
              <div className="border-t border-border pt-4 mt-4 flex justify-between items-center">
                <span className="font-serif font-bold text-xl uppercase tracking-wider">Total</span>
                <span className="font-bold text-2xl text-[#D4AF37] tabular-nums">
                  {formatCurrencyPrice(localTotal, selectedCurrency)}
                </span>
              </div>
            </div>

            <div className="flex items-start space-x-3 mb-8">
              <Checkbox 
                id="terms" 
                checked={termsAccepted}
                onCheckedChange={setTermsAccepted}
                className="mt-1 border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
              />
              <Label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                I agree to the <a href="/terms" className="text-primary hover:underline">Terms of Service</a> and <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
              </Label>
            </div>

            <Button 
              type="submit" 
              disabled={loading || !termsAccepted}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-sm uppercase tracking-widest font-bold rounded-lg transition-all active:scale-[0.98] shadow-md hover:shadow-lg"
            >
              {loading ? "Processing..." : `Pay with PayPal`}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}