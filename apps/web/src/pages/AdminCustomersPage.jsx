import React, { useEffect, useState, useMemo } from 'react';
import { 
  Search, RefreshCcw, Eye, AlertCircle, MapPin, 
  Calendar, Mail, Phone, User, Globe, 
  Settings, Database, ArrowUpDown, ArrowUp, ArrowDown
} from 'lucide-react';
import AdminLayout from '@/components/AdminLayout.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const JsonDisplay = ({ data, title }) => (
  <div className="space-y-2 mt-4">
    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{title}</h4>
    <div className="bg-muted/50 rounded-md p-3 border border-border overflow-x-auto max-h-48">
      {data && Object.keys(data).length > 0 ? (
        <pre className="text-[10px] text-foreground font-mono leading-relaxed">{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <span className="text-xs text-muted-foreground italic">No data available</span>
      )}
    </div>
  </div>
);

const ProfileImage = ({ record, filename, label }) => {
  if (!filename) return null;
  const url = pb.files.getUrl(record, filename);
  return (
    <div className="mt-4">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{label}</h4>
      <img src={url} alt={label} className="w-24 h-24 object-cover rounded-xl border shadow-sm" />
    </div>
  );
};

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'created', direction: 'desc' });
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const usersRes = await pb.collection('users').getFullList({ $autoCancel: false });
      setCustomers(usersRes || []);
    } catch (err) {
      console.error('Error fetching customers data:', err);
      setError(err.message || 'Failed to load customers.');
      toast.error('Failed to load customers from database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredAndSortedCustomers = useMemo(() => {
    let result = [...customers];
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(c => 
        (c.name || '').toLowerCase().includes(query) ||
        (c.email || '').toLowerCase().includes(query) ||
        (c.phone || '').toLowerCase().includes(query)
      );
    }
    if (roleFilter !== 'all') {
      result = result.filter(c => c.role === roleFilter);
    }
    result.sort((a, b) => {
      let valA = a[sortConfig.key] || '';
      let valB = b[sortConfig.key] || '';

      if (sortConfig.key === 'created') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      } else if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [customers, searchQuery, roleFilter, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  const SortableHeader = ({ label, sortKey }) => {
    const isActive = sortConfig.key === sortKey;
    return (
      <th 
        className="px-6 py-4 font-semibold tracking-wider cursor-pointer hover:bg-muted/50 transition-colors whitespace-nowrap"
        onClick={() => handleSort(sortKey)}
      >
        <div className="flex items-center gap-2">
          {label}
          <span className="text-muted-foreground flex-shrink-0">
            {!isActive ? <ArrowUpDown className="w-3 h-3" /> : 
             sortConfig.direction === 'asc' ? <ArrowUp className="w-3 h-3 text-primary" /> : 
             <ArrowDown className="w-3 h-3 text-primary" />}
          </span>
        </div>
      </th>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6 md:space-y-8">
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-card p-6 rounded-2xl border shadow-sm">
          <div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Customers Directory</h1>
            <p className="text-muted-foreground mt-1">Comprehensive view of all customer profiles and profiles.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search name, email..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background focus-visible:ring-primary"
              />
            </div>
            
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[140px] bg-background">
                <SelectValue placeholder="Filter Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="customer">Customer</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              onClick={fetchData} 
              variant="outline" 
              className="shrink-0"
              title="Refresh Customers"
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
              <Button onClick={fetchData} variant="outline">
                Retry Fetching Customers
              </Button>
            </div>
          ) : (
            <table className="admin-table">
              <thead className="admin-table-head">
                <tr>
                  <SortableHeader label="Name" sortKey="name" />
                  <SortableHeader label="Email" sortKey="email" />
                  <SortableHeader label="Phone" sortKey="phone" />
                  <SortableHeader label="City" sortKey="city" />
                  <SortableHeader label="Country" sortKey="country" />
                  <SortableHeader label="Joined Date" sortKey="created" />
                  <SortableHeader label="Role" sortKey="role" />
                  <th className="px-6 py-4 font-semibold tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="admin-table-row">
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="px-6 py-4"><Skeleton className="h-8 w-full max-w-[120px]" /></td>
                      ))}
                      <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-24 inline-block" /></td>
                    </tr>
                  ))
                ) : filteredAndSortedCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-16 text-center text-muted-foreground">
                      {searchQuery ? 'No customers match your search.' : 'No customers found in the database.'}
                    </td>
                  </tr>
                ) : (
                  filteredAndSortedCustomers.map((customer) => (
                    <tr key={customer.id} className="admin-table-row group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {customer.profile_picture ? (
                            <img 
                              src={pb.files.getUrl(customer, customer.profile_picture, { thumb: '100x100' })} 
                              alt={customer.name}
                              className="w-8 h-8 rounded-full object-cover border shadow-sm"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold uppercase shrink-0 border border-primary/20 text-xs">
                              {(customer.name || customer.email || '?')[0]}
                            </div>
                          )}
                          <span className="font-medium text-foreground">{customer.name || 'N/A'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{customer.email}</td>
                      <td className="px-6 py-4 text-muted-foreground">{customer.phone || 'N/A'}</td>
                      <td className="px-6 py-4 text-muted-foreground">{customer.city || 'N/A'}</td>
                      <td className="px-6 py-4 text-muted-foreground">{customer.country || 'N/A'}</td>
                      <td className="px-6 py-4 text-muted-foreground">{formatDate(customer.created)}</td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={`capitalize text-[10px] px-2 py-0.5 ${
                          customer.role === 'admin' 
                            ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' 
                            : 'bg-muted text-muted-foreground border-border'
                        }`}>
                          {customer.role || 'customer'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="font-medium h-8"
                          onClick={() => setSelectedCustomer(customer)}
                        >
                          <Eye className="w-3.5 h-3.5 mr-1.5" />
                          Details
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Customer Details Modal */}
      <Dialog open={!!selectedCustomer} onOpenChange={(open) => !open && setSelectedCustomer(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border sm:rounded-xl p-0">
          <div className="sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-border p-6 sm:px-8">
            <DialogHeader>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {selectedCustomer?.profile_picture ? (
                  <img 
                    src={pb.files.getUrl(selectedCustomer, selectedCustomer.profile_picture)} 
                    alt={selectedCustomer.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 shadow-sm"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif text-3xl font-bold uppercase shrink-0 border-2 shadow-sm">
                    {(selectedCustomer?.name || selectedCustomer?.email || '?')[0]}
                  </div>
                )}
                <div className="flex-1">
                  <DialogTitle className="text-2xl sm:text-3xl font-serif text-foreground flex items-center gap-3">
                    {selectedCustomer?.name || 'Unnamed User'}
                    {selectedCustomer?.verified && (
                      <Badge className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-normal text-xs px-2 py-0">Verified</Badge>
                    )}
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground mt-2 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-5 text-sm">
                    <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-muted-foreground" /> {selectedCustomer?.email}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-muted-foreground" /> Joined {formatDate(selectedCustomer?.created)}</span>
                    <span className="flex items-center gap-1.5 bg-muted px-2.5 py-1 rounded-md text-muted-foreground font-mono text-xs">
                      ID: {selectedCustomer?.id}
                    </span>
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section>
                <h3 className="text-sm font-semibold text-primary uppercase tracking-widest flex items-center gap-2 mb-4 border-b pb-2">
                  <User className="w-4 h-4" /> Basic Info
                </h3>
                <div className="bg-muted/30 rounded-xl p-5 border grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Full Name</p>
                    <p className="text-foreground font-medium">{selectedCustomer?.name || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Email Address</p>
                    <p className="text-foreground break-all">{selectedCustomer?.email || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Phone Number</p>
                    <p className="text-foreground">{selectedCustomer?.phone || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Role</p>
                    <Badge variant="outline" className="capitalize">{selectedCustomer?.role || 'customer'}</Badge>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-primary uppercase tracking-widest flex items-center gap-2 mb-4 border-b pb-2">
                  <MapPin className="w-4 h-4" /> Address Information
                </h3>
                <div className="bg-muted/30 rounded-xl p-5 border grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                  <div className="sm:col-span-2">
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Street Address</p>
                    <p className="text-foreground leading-relaxed">{selectedCustomer?.address || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">City</p>
                    <p className="text-foreground">{selectedCustomer?.city || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Postal/Zip Code</p>
                    <p className="text-foreground">{selectedCustomer?.postal_code || 'N/A'}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-semibold mb-1.5">Country</p>
                    <p className="text-foreground">{selectedCustomer?.country || 'N/A'}</p>
                  </div>
                </div>
              </section>
            </div>

            <section>
              <h3 className="text-sm font-semibold text-primary uppercase tracking-widest flex items-center gap-2 mb-4 border-b pb-2 mt-8">
                <Database className="w-4 h-4" /> Additional Details
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-muted/30 rounded-xl p-5 border">
                  <h4 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-muted-foreground"/> Preferences</h4>
                  <JsonDisplay data={selectedCustomer?.email_preferences} title="Email Preferences" />
                  <JsonDisplay data={selectedCustomer?.notification_settings} title="Notification Settings" />
                </div>
                
                <div className="bg-muted/30 rounded-xl p-5 border">
                  <h4 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2"><Globe className="w-4 h-4 text-muted-foreground"/> Activity</h4>
                  <JsonDisplay data={selectedCustomer?.wishlist} title="Wishlist Data" />
                  <JsonDisplay data={selectedCustomer?.browsing_history} title="Browsing History" />
                </div>
              </div>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}