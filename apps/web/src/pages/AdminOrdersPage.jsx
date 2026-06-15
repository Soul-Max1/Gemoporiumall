import React, { useEffect, useState, useMemo } from 'react';
import { RefreshCcw, Search, Eye, Trash2, AlertCircle } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout.jsx';
import OrderDetailsModal from '@/components/OrderDetailsModal.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import { formatIndianPrice } from '@/lib/utils.js';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const records = await pb.collection('orders').getFullList({
        sort: '-created',
        expand: 'user_id',
        $autoCancel: false
      });
      setOrders(records || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err.message || 'Failed to load orders.');
      toast.error('Failed to load orders from database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    if (!searchQuery.trim()) return orders;
    const lowerQuery = searchQuery.toLowerCase();
    
    return orders.filter(order => {
      const orderNum = (order.order_number || '').toLowerCase();
      const customerName = (order.expand?.user_id?.name || '').toLowerCase();
      const customerEmail = (order.expand?.user_id?.email || '').toLowerCase();
      
      return orderNum.includes(lowerQuery) || 
             customerName.includes(lowerQuery) || 
             customerEmail.includes(lowerQuery);
    });
  }, [orders, searchQuery]);

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
  };

  const closeViewModal = () => {
    setSelectedOrder(null);
  };

  const confirmDelete = (order) => {
    setOrderToDelete(order);
  };

  const handleDelete = async () => {
    if (!orderToDelete) return;
    
    setIsDeleting(true);
    try {
      await pb.collection('orders').delete(orderToDelete.id, { $autoCancel: false });
      setOrders(prev => prev.filter(o => o.id !== orderToDelete.id));
      toast.success(`Order ${orderToDelete.order_number} successfully deleted`);
      setOrderToDelete(null);
    } catch (err) {
      console.error('Failed to delete order:', err);
      toast.error('Could not delete order. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
      case 'shipped': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'processing': return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-600 border-red-500/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 md:space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-6 rounded-2xl border border-border shadow-sm">
          <div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Order Management</h1>
            <p className="text-muted-foreground mt-1">Review and manage customer orders.</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search orders..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background focus-visible:ring-primary"
              />
            </div>
            <Button 
              onClick={fetchOrders} 
              variant="outline" 
              className="interactive-btn-safe shrink-0"
              title="Refresh Orders"
            >
              <RefreshCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="admin-table-container">
          {error ? (
            <div className="p-12 text-center flex flex-col items-center">
              <AlertCircle className="w-12 h-12 text-destructive mb-4 opacity-80" />
              <p className="text-destructive mb-6">{error}</p>
              <Button onClick={fetchOrders} variant="outline" className="interactive-btn-safe">
                Retry Fetching Orders
              </Button>
            </div>
          ) : (
            <table className="admin-table">
              <thead className="admin-table-head">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="admin-table-row">
                      <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-6 py-4"><Skeleton className="h-4 w-32" /></td>
                      <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                      <td className="px-6 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                      <td className="px-6 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                      <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-28 inline-block" /></td>
                    </tr>
                  ))
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-16 text-center text-muted-foreground">
                      {searchQuery ? 'No orders match your search.' : 'No orders found in the database.'}
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="admin-table-row group">
                      <td className="px-6 py-4 font-mono font-medium text-foreground">
                        {order.order_number || order.id.substring(0,8)}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-foreground">{order.expand?.user_id?.name || 'Guest'}</p>
                        <p className="text-xs text-muted-foreground">{order.expand?.user_id?.email || 'N/A'}</p>
                      </td>
                      <td className="px-6 py-4 font-medium text-foreground">
                        {formatIndianPrice(order.total_price)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="capitalize text-muted-foreground">
                          {order.payment_status || 'pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={`capitalize ${getStatusColor(order.order_status)}`}>
                          {order.order_status || 'pending'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="action-column-safe">
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="interactive-btn-safe font-medium"
                            onClick={() => handleViewDetails(order)}
                          >
                            <Eye className="w-4 h-4 mr-1.5" />
                            View Details
                          </Button>
                          
                          {order.order_status === 'cancelled' && (
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="text-destructive hover:bg-destructive/10 interactive-btn-safe h-8 w-8"
                              onClick={() => confirmDelete(order)}
                            >
                              <Trash2 className="w-4 h-4" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <OrderDetailsModal 
        isOpen={!!selectedOrder} 
        onClose={closeViewModal} 
        order={selectedOrder} 
      />

      <Dialog open={!!orderToDelete} onOpenChange={(open) => !open && setOrderToDelete(null)}>
        <DialogContent className="bg-card border-border sm:max-w-md z-50">
          <DialogHeader>
            <DialogTitle className="text-xl text-destructive flex items-center gap-2">
              <AlertCircle className="w-5 h-5" /> Confirm Deletion
            </DialogTitle>
            <DialogDescription className="pt-2">
              Are you sure you want to permanently delete order <strong className="text-foreground">{orderToDelete?.order_number}</strong>? 
              This action cannot be undone and will remove all record of this transaction.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 gap-3 sm:gap-0">
            <Button 
              variant="outline" 
              onClick={() => setOrderToDelete(null)}
              disabled={isDeleting}
              className="interactive-btn-safe"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete}
              disabled={isDeleting}
              className="interactive-btn-safe"
            >
              {isDeleting ? 'Deleting...' : 'Delete Permanently'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}