import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout.jsx';
import { Button } from '@/components/ui/button';
import ProductForm from '@/components/ProductForm.jsx';

export default function AddProductPage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/admin/products');
  };

  const handleCancel = () => {
    navigate('/admin/products');
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        <div className="flex items-center gap-4">
          <Link to="/admin/products">
            <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Add New Product</h1>
            <p className="text-muted-foreground mt-1">Create a new jewellery piece for your catalog.</p>
          </div>
        </div>

        <ProductForm 
          onSuccess={handleSuccess} 
          onCancel={handleCancel} 
        />
      </div>
    </AdminLayout>
  );
}