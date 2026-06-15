import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function SignupPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(formData);
      toast.success("Account created successfully!");
      navigate('/');
    } catch (error) {
      toast.error(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-background">
      <div className="w-full max-w-md bg-card p-8 rounded-2xl border border-border shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Create Account</h1>
          <p className="text-muted-foreground font-medium">Join GEMPORIUMALL today</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground font-semibold">Full Name</Label>
            <Input id="name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="text-foreground bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-semibold">Email Address</Label>
            <Input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="text-foreground bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-foreground font-semibold">Phone Number</Label>
            <Input id="phone" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="text-foreground bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-foreground font-semibold">Password</Label>
            <Input id="password" type="password" required minLength={8} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="text-foreground bg-background" />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground font-bold uppercase tracking-widest hover:bg-primary/90 h-12 mt-4 transition-all">
            {loading ? "Creating..." : "Create Account"}
          </Button>
        </form>
        
        <div className="mt-6 text-center text-sm text-muted-foreground font-medium border-t border-border pt-6">
          Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}