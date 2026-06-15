import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('customer');
  
  const { login, adminLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';

  useEffect(() => {
    if (location.pathname === '/admin/login') {
      setActiveTab('admin');
    }
  }, [location]);

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate(redirect);
    } catch (error) {
      toast.error(error.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminLogin(email, password);
      toast.success("Admin access granted.");
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error("Invalid admin credentials or unauthorized access.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-background">
      <div className="w-full max-w-md bg-card p-8 sm:p-10 rounded-2xl border border-border shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground mb-2">Welcome Back</h1>
          <p className="text-muted-foreground font-medium">Sign in to access your account</p>
        </div>
        
        <Tabs 
          value={activeTab} 
          onValueChange={(val) => {
            setActiveTab(val);
            resetForm();
          }} 
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 mb-8 h-12 bg-secondary p-1 border border-border">
            <TabsTrigger value="customer" className="rounded-md text-sm font-medium transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Customer
            </TabsTrigger>
            <TabsTrigger value="admin" className="rounded-md text-sm font-medium transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Administrator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="customer" className="mt-0">
            <form onSubmit={handleCustomerSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="customer-email" className="text-foreground font-semibold">Email Address</Label>
                <Input 
                  id="customer-email" 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="you@example.com"
                  className="bg-background text-foreground h-12"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="customer-password" className="text-foreground font-semibold">Password</Label>
                  <Link to="#" className="text-xs text-primary font-semibold hover:underline" onClick={(e) => { e.preventDefault(); toast.info("Password reset coming soon"); }}>
                    Forgot password?
                  </Link>
                </div>
                <Input 
                  id="customer-password" 
                  type="password" 
                  required 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-background text-foreground h-12"
                />
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base font-bold uppercase tracking-widest transition-all active:scale-[0.98]"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
            
            <div className="mt-8 text-center text-sm text-muted-foreground border-t border-border pt-6 font-medium">
              Don't have an account? <Link to="/signup" className="text-primary font-bold hover:underline">Create one</Link>
            </div>
          </TabsContent>

          <TabsContent value="admin" className="mt-0">
            <form onSubmit={handleAdminSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="admin-email" className="text-foreground font-semibold">Admin Email</Label>
                <Input 
                  id="admin-email" 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="admin@gemporiumall.com"
                  className="bg-background text-foreground h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password" className="text-foreground font-semibold">Admin Password</Label>
                <Input 
                  id="admin-password" 
                  type="password" 
                  required 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-background text-foreground h-12"
                />
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base font-bold uppercase tracking-widest transition-all active:scale-[0.98]"
              >
                {loading ? "Authenticating..." : "Secure Sign In"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}