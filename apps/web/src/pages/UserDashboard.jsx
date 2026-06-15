import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Package, User, Heart, Settings, Trash2, Loader2, Diamond } from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function UserDashboard() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const tabParam = searchParams.get('tab') || 'profile';

  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [profileData, setProfileData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || ''
  });

  const fetchData = async () => {
    if (!currentUser) return;
    setIsLoading(true);
    try {
      const [orderRes, wishRes] = await Promise.all([
        pb.collection('orders').getList(1, 50, { filter: `user_id = "${currentUser.id}"`, sort: '-created', $autoCancel: false }),
        pb.collection('wishlist').getFullList({ filter: `user_id = "${currentUser.id}"`, $autoCancel: false })
      ]);
      
      setOrders(orderRes?.items || []);
      
      // Fetch actual product details for wishlist items
      const wishlistItems = wishRes || [];
      const populatedWishlist = await Promise.all(wishlistItems.map(async (item) => {
        try {
          // Try jewellery first
          const product = await pb.collection('jewellery_products').getOne(item.product_id, { $autoCancel: false });
          return { ...item, product, type: 'jewellery' };
        } catch (e) {
          try {
            // Try gemstones
            const product = await pb.collection('gemstones_products').getOne(item.product_id, { $autoCancel: false });
            return { ...item, product, type: 'gemstones' };
          } catch (err) {
            return null;
          }
        }
      }));
      
      setWishlist(populatedWishlist.filter(Boolean));
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      toast.error("Failed to load dashboard data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentUser]);

  const handleTabChange = (val) => {
    navigate(`/dashboard?tab=${val}`, { replace: true });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await pb.collection('users').update(currentUser.id, profileData, { $autoCancel: false });
      toast.success("Profile updated successfully");
    } catch (e) {
      toast.error("Failed to update profile");
    }
  };

  if (!currentUser) return <div className="container py-32 text-center font-serif text-2xl">Loading Account...</div>;

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <div className="mb-12 text-center md:text-left border-b border-border pb-8">
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight uppercase">My Account</h1>
        <p className="text-muted-foreground mt-3 text-lg">Manage your luxury collection, orders, and preferences.</p>
      </div>

      <Tabs value={tabParam} onValueChange={handleTabChange} className="flex flex-col md:flex-row gap-12">
        <TabsList className="flex flex-row md:flex-col justify-start h-auto bg-transparent p-0 gap-2 overflow-x-auto overflow-y-hidden md:w-64 shrink-0">
          <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground justify-start px-6 py-4 rounded-none w-full uppercase tracking-widest text-xs font-semibold transition-all">
            <User className="w-4 h-4 mr-3 shrink-0" /> Profile
          </TabsTrigger>
          <TabsTrigger value="orders" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground justify-start px-6 py-4 rounded-none w-full uppercase tracking-widest text-xs font-semibold transition-all">
            <Package className="w-4 h-4 mr-3 shrink-0" /> Order History
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground justify-start px-6 py-4 rounded-none w-full uppercase tracking-widest text-xs font-semibold transition-all">
            <Heart className="w-4 h-4 mr-3 shrink-0" /> Wishlist
          </TabsTrigger>
          <TabsTrigger value="settings" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground justify-start px-6 py-4 rounded-none w-full uppercase tracking-widest text-xs font-semibold transition-all">
            <Settings className="w-4 h-4 mr-3 shrink-0" /> Settings
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 min-w-0">
          <TabsContent value="profile" className="mt-0">
            <div className="bg-secondary border border-border/50 p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold mb-8 uppercase tracking-wider">Profile Details</h2>
              <form onSubmit={handleProfileUpdate} className="space-y-6 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" value={currentUser?.email || ''} disabled className="bg-muted rounded-none border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} required className="rounded-none border-border bg-card" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} className="rounded-none border-border bg-card" />
                </div>
                <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest px-8 mt-4">Save Changes</Button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="mt-0">
            <div className="bg-secondary border border-border/50 p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold mb-8 uppercase tracking-wider">Order History</h2>
              {isLoading ? (
                <div className="text-center py-16 text-muted-foreground flex flex-col items-center justify-center gap-4">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  <p className="font-serif">Retrieving your orders...</p>
                </div>
              ) : (!orders || orders.length === 0) ? (
                <div className="text-center py-16 text-muted-foreground border border-dashed border-border">
                  <p className="font-serif text-lg mb-4">You haven't placed any orders yet.</p>
                  <Link to="/jewellery">
                    <Button variant="outline" className="rounded-none uppercase tracking-widest">Explore Collections</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {(orders || []).map(order => {
                    const orderId = order?.id || 'unknown';
                    const orderNumber = order?.order_number || orderId;
                    const status = order?.order_status || 'pending';
                    const total = order?.total_price || 0;
                    const date = order?.created ? new Date(order.created).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown date';
                    
                    return (
                      <div key={orderId} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-card border border-border/50 gap-6 hover:border-primary/50 transition-colors">
                        <div>
                          <div className="flex items-center gap-4 mb-2">
                            <p className="font-bold font-serif text-lg">#{orderNumber}</p>
                            <span className={`text-xs px-3 py-1 uppercase tracking-widest font-bold ${status === 'delivered' ? 'bg-green-100 text-green-700' : status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                              {status}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{date}</p>
                          {order.paypal_transaction_id && (
                            <p className="text-xs text-muted-foreground">PayPal ID: {order.paypal_transaction_id}</p>
                          )}
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">
                          <p className="font-bold text-xl text-foreground">₹{Number(total).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                          <Button variant="outline" size="sm" className="rounded-none uppercase tracking-widest text-xs" onClick={() => navigate(`/order-confirmation/${orderId}`)}>
                            View Details
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="wishlist" className="mt-0">
            <div className="bg-secondary border border-border/50 p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold mb-8 uppercase tracking-wider">My Wishlist</h2>
              {isLoading ? (
                 <div className="text-center py-16 text-muted-foreground flex flex-col items-center justify-center gap-4">
                   <Loader2 className="w-8 h-8 animate-spin text-primary" />
                   <p className="font-serif">Loading wishlist...</p>
                 </div>
              ) : (!wishlist || wishlist.length === 0) ? (
                <div className="text-center py-16 text-muted-foreground border border-dashed border-border">
                  <p className="font-serif text-lg mb-4">Your wishlist is empty.</p>
                  <Link to="/gemstones">
                    <Button variant="outline" className="rounded-none uppercase tracking-widest">Discover Pieces</Button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {(wishlist || []).map(item => {
                    const product = item?.product;
                    if(!product) return null;
                    return (
                      <div key={item?.id} className="flex items-center gap-6 p-4 bg-card border border-border/50">
                        <div className="w-24 h-24 bg-secondary shrink-0">
                          {product?.image && <img src={pb.files.getUrl(product, product.image)} alt={product?.name} className="w-full h-full object-cover" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
                            <p className="font-serif font-medium truncate text-lg">{product?.name}</p>
                          </Link>
                          <p className="font-bold text-sm mt-1 text-muted-foreground">₹{Number(product?.price_inr || product?.price || 0).toLocaleString('en-IN')}</p>
                          <button 
                            onClick={async () => {
                              try {
                                await pb.collection('wishlist').delete(item.id, { $autoCancel: false });
                                fetchData();
                                toast.success("Removed from wishlist");
                              } catch (e) {
                                toast.error("Failed to remove item");
                              }
                            }}
                            className="text-xs text-destructive hover:text-destructive/80 uppercase tracking-widest font-semibold mt-3 flex items-center gap-1 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" /> Remove
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <div className="bg-secondary border border-border/50 p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold mb-8 uppercase tracking-wider">Security Settings</h2>
              <form className="space-y-6 max-w-md" onSubmit={(e) => { e.preventDefault(); toast.info("Password update feature coming soon"); }}>
                <div className="space-y-2">
                  <Label htmlFor="current_pwd">Current Password</Label>
                  <Input id="current_pwd" type="password" className="rounded-none border-border bg-card" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new_pwd">New Password</Label>
                  <Input id="new_pwd" type="password" className="rounded-none border-border bg-card" />
                </div>
                <Button type="submit" className="rounded-none uppercase tracking-widest px-8 mt-4">Update Password</Button>
              </form>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}