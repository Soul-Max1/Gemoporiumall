import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Package, MapPin, CreditCard, Calendar, User, Hash } from 'lucide-react';

export default function OrderDetailsModal({ isOpen, onClose, order }) {
  if (!order) return null;

  const customer = order.expand?.user_id;
  const products = order.products || [];
  const shipping = order.shipping_address || {};
  const billing = order.billing_address || {};

  const formatCurrency = (amount, currency = 'USD') => {
    const num = Number(amount) || 0;
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: currency || 'USD' 
    }).format(num);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'shipped': return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
      case 'processing': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'cancelled': return 'bg-red-500/15 text-red-400 border-red-500/30';
      default: return 'bg-slate-500/15 text-slate-300 border-slate-500/30';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-[#0a0a0a] text-slate-200 border-amber-900/30 shadow-2xl shadow-black/50 sm:rounded-2xl z-50">
        <DialogHeader className="space-y-4 pb-4 border-b border-white/10">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-serif text-amber-500 flex items-center gap-2">
                <Hash className="w-5 h-5" /> 
                Order {order.order_number}
              </DialogTitle>
              <DialogDescription className="text-slate-400 mt-1 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Placed on {formatDate(order.order_date || order.created)}
              </DialogDescription>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge variant="outline" className={`capitalize px-3 py-1 ${getStatusColor(order.order_status)}`}>
                Status: {order.order_status || 'Pending'}
              </Badge>
              <Badge variant="outline" className="capitalize bg-black/40 border-white/10 text-slate-300">
                Payment: {order.payment_status || 'Pending'}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
          {/* Left Column: Customer & Addresses */}
          <div className="space-y-6">
            {/* Customer Info */}
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4" /> Customer Details
              </h3>
              <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5 space-y-1">
                <p className="font-medium text-slate-200">{customer?.name || 'Guest Checkout'}</p>
                <p className="text-sm text-slate-400">{customer?.email || 'No email provided'}</p>
                {customer?.phone && <p className="text-sm text-slate-400">{customer.phone}</p>}
              </div>
            </section>

            {/* Addresses */}
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Addresses
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
                  <p className="text-xs text-slate-500 mb-1 uppercase tracking-wide">Shipping Address</p>
                  {shipping.street ? (
                    <div className="text-sm text-slate-300 space-y-0.5">
                      <p className="text-slate-200">{shipping.name}</p>
                      <p>{shipping.street}</p>
                      <p>{shipping.city}, {shipping.state} {shipping.postal_code}</p>
                      <p>{shipping.country}</p>
                      <p className="text-slate-400 pt-1">{shipping.phone}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic">No shipping details</p>
                  )}
                </div>

                <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
                  <p className="text-xs text-slate-500 mb-1 uppercase tracking-wide">Billing Address</p>
                  {billing.street ? (
                    <div className="text-sm text-slate-300 space-y-0.5">
                      <p>{billing.street}</p>
                      <p>{billing.city}, {billing.state} {billing.postal_code}</p>
                      <p>{billing.country}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic">Same as shipping</p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Products & Totals */}
          <div className="space-y-6">
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                <Package className="w-4 h-4" /> Order Items
              </h3>
              <div className="bg-white/[0.02] rounded-xl border border-white/5 overflow-hidden">
                <div className="max-h-[240px] overflow-y-auto p-2 space-y-2">
                  {products.length > 0 ? (
                    products.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-md bg-black/50 border border-white/10" />
                        ) : (
                          <div className="w-12 h-12 rounded-md bg-black/50 border border-white/10 flex items-center justify-center">
                            <Package className="w-5 h-5 text-slate-600" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-200 truncate">{item.name}</p>
                          <p className="text-xs text-slate-400">Qty: {item.quantity || 1}</p>
                        </div>
                        <div className="text-sm font-medium text-amber-500 shrink-0">
                          {formatCurrency((item.price || 0) * (item.quantity || 1), order.currency)}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500 p-4 text-center">No items found.</p>
                  )}
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Payment Summary
              </h3>
              <div className="bg-black/40 rounded-xl p-4 border border-white/10 space-y-3">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal_inr || order.total_price, order.currency)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Tax</span>
                  <span>{formatCurrency(order.tax_inr || 0, order.currency)}</span>
                </div>
                {order.discount_inr > 0 && (
                  <div className="flex justify-between text-sm text-emerald-400">
                    <span>Discount</span>
                    <span>-{formatCurrency(order.discount_inr, order.currency)}</span>
                  </div>
                )}
                <Separator className="bg-white/10" />
                <div className="flex justify-between items-center">
                  <span className="font-medium text-slate-200">Total</span>
                  <span className="text-lg font-bold text-amber-500">
                    {formatCurrency(order.total_price, order.currency)}
                  </span>
                </div>
                <div className="pt-2 text-xs text-slate-500">
                  <p>Method: <span className="uppercase text-slate-300">{order.payment_method || 'N/A'}</span></p>
                  {order.payment_id && <p className="truncate">Transaction: {order.payment_id}</p>}
                </div>
              </div>
            </section>
          </div>
        </div>

        <DialogFooter className="border-t border-white/10 pt-4 mt-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="border-white/20 text-slate-200 hover:bg-white/10 interactive-btn-safe"
          >
            Close Details
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}