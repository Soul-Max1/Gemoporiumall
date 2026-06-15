import React, { useEffect, useState } from 'react';
import pb from '@/lib/pocketbaseClient';
import AdminLayout from '@/components/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ShoppingBag, Users, DollarSign, Clock, ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatIndianPrice } from '@/lib/utils.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, customers: 0, pending: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [ordersRes, usersRes] = await Promise.all([
          pb.collection('orders').getFullList({ sort: '-created', expand: 'user_id', $autoCancel: false }),
          pb.collection('users').getFullList({ sort: '-created', $autoCancel: false })
        ]);

        const safeOrders = ordersRes || [];
        const safeUsers = usersRes || [];

        const completed = safeOrders.filter(o => o?.order_status === 'delivered' || o?.payment_status === 'completed');
        const pending = safeOrders.filter(o => o?.order_status === 'pending' || o?.order_status === 'processing');
        const rev = completed.reduce((sum, o) => sum + (Number(o?.total_price) || 0), 0);
        
        setStats({
          revenue: rev,
          orders: safeOrders.length,
          customers: safeUsers.length,
          pending: pending.length
        });

        setRecentOrders(safeOrders.slice(0, 5));

      } catch (error) {
        console.error('Error fetching admin data:', error);
        toast.error("Failed to load dashboard statistics");
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const mockChartData = [
    { name: 'Mon', total: 40000 },
    { name: 'Tue', total: 30000 },
    { name: 'Wed', total: 20000 },
    { name: 'Thu', total: 27800 },
    { name: 'Fri', total: 18900 },
    { name: 'Sat', total: 23900 },
    { name: 'Sun', total: 34900 },
  ];

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-full min-h-[50vh]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mb-4"></div>
          <p className="text-muted-foreground font-medium">Loading Overview...</p>
        </div>
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1 text-base">Here's what's happening with your store today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border shadow-sm hover:shadow-md transition-shadow bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              <div className="p-2 bg-primary/10 rounded-lg"><DollarSign className="w-4 h-4 text-primary" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{formatIndianPrice(stats.revenue)}</div>
              <p className="text-xs text-muted-foreground mt-1">From completed orders</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-sm hover:shadow-md transition-shadow bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
              <div className="p-2 bg-blue-500/10 rounded-lg"><ShoppingBag className="w-4 h-4 text-blue-500" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.orders}</div>
              <p className="text-xs text-muted-foreground mt-1">All-time orders</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-sm hover:shadow-md transition-shadow bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
              <div className="p-2 bg-emerald-500/10 rounded-lg"><Users className="w-4 h-4 text-emerald-500" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.customers}</div>
              <p className="text-xs text-muted-foreground mt-1">Registered users</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-sm hover:shadow-md transition-shadow bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Orders</CardTitle>
              <div className="p-2 bg-amber-500/10 rounded-lg"><Clock className="w-4 h-4 text-amber-500" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.pending}</div>
              <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Main Content Area */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-border shadow-sm bg-card">
            <CardHeader>
              <CardTitle className="font-serif">Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
                  <Tooltip 
                    cursor={{fill: 'var(--muted)', opacity: 0.4}} 
                    contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--card)', color: 'var(--foreground)' }} 
                    formatter={(value) => [formatIndianPrice(value), 'Revenue']}
                  />
                  <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm bg-card flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif">Recent Orders</CardTitle>
              <Link to="/admin/orders" className="text-sm text-primary hover:underline flex items-center">
                View All <ArrowRight className="w-3 h-3 ml-1" />
              </Link>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                {recentOrders.map(order => (
                  <div key={order?.id} className="flex justify-between items-center border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center shrink-0 text-muted-foreground">
                        <Package className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground truncate max-w-[120px]">
                          {order?.expand?.user_id?.name || 'Guest'}
                        </p>
                        <p className="text-xs text-muted-foreground">#{order?.id?.slice(0,8)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{formatIndianPrice(order?.total_price)}</p>
                      <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-4 ${
                        order?.order_status === 'delivered' ? 'text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-500/10' : 
                        order?.order_status === 'cancelled' ? 'text-red-600 border-red-200 bg-red-50 dark:bg-red-500/10' :
                        'text-amber-600 border-amber-200 bg-amber-50 dark:bg-amber-500/10'
                      }`}>
                        {order?.order_status || 'pending'}
                      </Badge>
                    </div>
                  </div>
                ))}
                {recentOrders.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full py-8 text-center text-muted-foreground">
                    <ShoppingBag className="w-8 h-8 mb-2 opacity-20" />
                    <p className="text-sm">No recent orders.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}