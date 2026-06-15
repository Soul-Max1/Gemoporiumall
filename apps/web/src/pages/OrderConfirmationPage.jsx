import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import apiServerClient from '@/lib/apiServerClient';
import { useCart } from '@/hooks/useCart.jsx';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Package, MapPin, CreditCard } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token'); // PayPal transaction token
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { clearCart } = useCart();

  useEffect(() => {
    const verifyAndFetchOrder = async () => {
      try {
        // 1. Verify PayPal transaction if token exists
        if (token) {
          try {
            const verifyRes = await apiServerClient.fetch(`/paypal/verify/${token}`);
            const verifyData = await verifyRes.json();
            
            if (verifyData.state === 'approved' || verifyData.state === 'COMPLETED') {
              // Update order status in PB
              await pb.collection('orders').update(orderId, { 
                payment_status: 'completed',
                paypal_transaction_id: verifyData.id || token
              }, { $autoCancel: false });
              
              // Clear cart on successful payment
              clearCart();
            }
          } catch (verifyErr) {
            console.error("PayPal verification failed:", verifyErr);
            // Continue to fetch order anyway to show current status
          }
        }

        // 2. Fetch Order Details
        const record = await pb.collection('orders').getOne(orderId, { $autoCancel: false });
        setOrder(record);
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("Could not retrieve order details.");
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      verifyAndFetchOrder();
    }
  }, [orderId, token, clearCart]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-3xl text-center">
        <Skeleton className="h-16 w-16 rounded-full mx-auto mb-6" />
        <Skeleton className="h-10 w-3/4 mx-auto mb-4" />
        <Skeleton className="h-6 w-1/2 mx-auto" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4 text-destructive">Order Not Found</h1>
        <p className="text-muted-foreground mb-8">{error || "We couldn't locate your order details."}</p>
        <Link to="/">
          <Button className="rounded-none uppercase tracking-widest">Return Home</Button>
        </Link>
      </div>
    );
  }

  const formatPrice = (val) => Number(val || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const isPaid = order.payment_status === 'completed';

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Thank You For Your Order</h1>
        <p className="text-lg text-muted-foreground">
          Your order <span className="font-semibold text-foreground">#{order.order_number}</span> has been confirmed.
        </p>
      </div>

      <div className="bg-card border border-border/50 shadow-sm mb-8">
        <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/50">
          <div className="p-6 flex flex-col items-center text-center">
            <CreditCard className="w-6 h-6 text-primary mb-3" />
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-1">Payment Status</h3>
            <p className={`text-sm font-medium ${isPaid ? 'text-green-600' : 'text-orange-500'}`}>
              {isPaid ? 'Completed' : 'Pending'}
            </p>
            {order.paypal_transaction_id && (
              <p className="text-xs text-muted-foreground mt-1 break-all">ID: {order.paypal_transaction_id}</p>
            )}
          </div>
          <div className="p-6 flex flex-col items-center text-center">
            <Package className="w-6 h-6 text-primary mb-3" />
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-1">Order Date</h3>
            <p className="text-sm text-muted-foreground">
              {new Date(order.created).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="p-6 flex flex-col items-center text-center">
            <MapPin className="w-6 h-6 text-primary mb-3" />
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-1">Est. Delivery</h3>
            <p className="text-sm text-muted-foreground">
              {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} - {new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-secondary p-8 border border-border/50">
          <h2 className="font-serif text-xl font-semibold mb-6 uppercase tracking-wider border-b border-border pb-4">Order Items</h2>
          <div className="space-y-4">
            {(order.products || []).map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card border border-border/50 shrink-0">
                    {item.image && <img src={pb.files.getUrl(item, item.image)} alt={item.name} className="w-full h-full object-cover" />}
                  </div>
                  <div>
                    <p className="text-sm font-serif font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold">₹{formatPrice((item.price_inr || item.price) * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-6 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{formatPrice(order.subtotal_inr)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>₹{formatPrice(order.tax_inr)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-border">
              <span className="font-serif uppercase tracking-wider">Total</span>
              <span>₹{formatPrice(order.total_price)}</span>
            </div>
          </div>
        </div>

        <div className="bg-secondary p-8 border border-border/50">
          <h2 className="font-serif text-xl font-semibold mb-6 uppercase tracking-wider border-b border-border pb-4">Shipping Details</h2>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground text-base">{order.shipping_address?.name}</p>
            <p>{order.shipping_address?.address}</p>
            <p>{order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.pincode}</p>
            <p className="pt-4">Email: {order.shipping_address?.email}</p>
            <p>Phone: {order.shipping_address?.phone}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link to="/dashboard?tab=orders">
          <Button variant="outline" className="w-full sm:w-auto rounded-none uppercase tracking-widest px-8 h-12">
            View Order History
          </Button>
        </Link>
        <Link to="/">
          <Button className="w-full sm:w-auto rounded-none uppercase tracking-widest px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}