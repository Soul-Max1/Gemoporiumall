import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card.jsx";
import { toast } from 'sonner';
import { Save, Store, Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [settingsId, setSettingsId] = useState(null);
  const [formData, setFormData] = useState({
    storeName: 'GEMPORIUMALL',
    supportEmail: '',
    supportPhone: '',
    storeAddress: '',
    currency: 'INR',
    taxRate: '18'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const records = await pb.collection('admin_settings').getFullList({ $autoCancel: false });
        if (records.length > 0) {
          const record = records[0];
          setSettingsId(record.id);
          setFormData(prev => ({
            ...prev,
            supportEmail: record.support_email || '',
            supportPhone: record.support_phone || '',
            storeAddress: record.support_address || ''
          }));
        }
      } catch (error) {
        console.error("Failed to fetch settings:", error);
        toast.error("Failed to load current settings.");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const dataToSave = {
        support_email: formData.supportEmail,
        support_phone: formData.supportPhone,
        support_address: formData.storeAddress
      };

      if (settingsId) {
        await pb.collection('admin_settings').update(settingsId, dataToSave, { $autoCancel: false });
      } else {
        const newRecord = await pb.collection('admin_settings').create(dataToSave, { $autoCancel: false });
        setSettingsId(newRecord.id);
      }
      
      toast.success("Settings updated successfully");
    } catch (error) {
      console.error("Failed to save settings:", error);
      toast.error("Failed to save settings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">Store Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your global store preferences and contact information.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <Card className="border-border shadow-sm">
            <CardHeader className="border-b bg-muted/10 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Store className="w-5 h-5 text-primary" /> General Information
              </CardTitle>
              <CardDescription>Primary details displayed to customers.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="storeName" className="font-medium text-foreground">Store Name</Label>
                <Input 
                  id="storeName" 
                  name="storeName" 
                  value={formData.storeName} 
                  onChange={handleChange} 
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency" className="font-medium text-foreground">Default Currency</Label>
                <Input 
                  id="currency" 
                  name="currency" 
                  value={formData.currency} 
                  onChange={handleChange}
                  disabled
                  className="bg-muted cursor-not-allowed"
                />
                <p className="text-xs text-muted-foreground">Currency is fixed globally.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm">
            <CardHeader className="border-b bg-muted/10 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Mail className="w-5 h-5 text-primary" /> Support Contact Information
              </CardTitle>
              <CardDescription>How customers can reach your support team.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="supportEmail" className="font-medium text-foreground">Support Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      id="supportEmail" 
                      name="supportEmail" 
                      type="email"
                      required
                      value={formData.supportEmail} 
                      onChange={handleChange} 
                      className="pl-9 bg-background"
                      placeholder="gemporiumall@gmail.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supportPhone" className="font-medium text-foreground">Support Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      id="supportPhone" 
                      name="supportPhone" 
                      required
                      value={formData.supportPhone} 
                      onChange={handleChange} 
                      className="pl-9 bg-background"
                      placeholder="+919137689964"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeAddress" className="font-medium text-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Physical Address
                </Label>
                <Textarea 
                  id="storeAddress" 
                  name="storeAddress" 
                  required
                  rows={4}
                  value={formData.storeAddress} 
                  onChange={handleChange} 
                  className="bg-background resize-none"
                  placeholder="D-3, Plot No.13, Gorai sector1, Borivali west, 400091 Mumbai MH, India"
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" className="border-border text-foreground hover:bg-muted" onClick={() => window.history.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-primary text-primary-foreground hover:bg-primary/90 w-32">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}