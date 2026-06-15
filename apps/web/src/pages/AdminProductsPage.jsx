import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import { Package, Edit2, Trash2, Plus, Search, AlertCircle, Loader2, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import { formatIndianPrice } from '@/lib/utils.js';
import ProductForm from '@/components/ProductForm.jsx';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 15;
  
  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const filterQuery = searchTerm 
        ? `name ~ "${searchTerm.replace(/"/g, '')}" || category ~ "${searchTerm.replace(/"/g, '')}"` 
        : '';
        
      const result = await pb.collection('products').getList(page, pageSize, {
        sort: '-created',
        filter: filterQuery,
        fields: 'id,name,price,category,stock_quantity,rating,reviews_count,created,image',
        $autoCancel: false
      });
      
      setProducts(result.items);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 400);
    return () => clearTimeout(timer);
  }, [page, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); // Reset to first page on new search
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsFormModalOpen(true);
  };

  const handleEditProduct = async (product) => {
    try {
      setLoading(true);
      // Fetch the full record only when editing to save bandwidth on the list view
      const fullRecord = await pb.collection('products').getOne(product.id, { $autoCancel: false });
      setSelectedProduct(fullRecord);
      setIsFormModalOpen(true);
    } catch (error) {
      console.error('Error fetching full product details:', error);
      toast.error('Failed to load full product details');
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await pb.collection('products').delete(deleteId, { $autoCancel: false });
      toast.success('Product deleted successfully');
      setIsDeleteDialogOpen(false);
      setDeleteId(null);
      // Refresh current page
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 md:space-y-8">
        
        {/* Header Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-6 rounded-2xl border border-border shadow-sm">
          <div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Products Directory</h1>
            <p className="text-muted-foreground mt-1">Manage your jewellery inventory and catalog.</p>
          </div>
          <Button 
            onClick={handleAddProduct}
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md interactive-btn-safe"
          >
            <Plus className="h-4 w-4" /> Add New Product
          </Button>
        </div>

        {/* List Section */}
        <div className="admin-table-container flex flex-col">
          <div className="p-4 border-b border-border bg-muted/10 flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or category..." 
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-9 bg-background border-border focus-visible:ring-primary"
              />
            </div>
            <Button 
              variant="outline" 
              size="icon"
              onClick={fetchProducts}
              disabled={loading}
              className="shrink-0 text-muted-foreground hover:text-foreground"
              title="Refresh Products"
            >
              <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
          </div>

          <div className="flex-1 overflow-x-auto">
            {loading && products.length === 0 ? (
              <div className="p-12 space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex items-center gap-4 animate-pulse">
                    <div className="w-12 h-12 bg-muted rounded-lg shrink-0"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-1/4"></div>
                      <div className="h-3 bg-muted rounded w-1/6"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="p-16 text-center">
                <Package className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
                <h3 className="text-xl font-serif font-medium text-foreground">No products found</h3>
                <p className="text-muted-foreground mt-2">
                  {searchTerm ? 'Try adjusting your search criteria.' : 'Get started by adding your first product to the catalog.'}
                </p>
                {!searchTerm && (
                  <Button 
                    onClick={handleAddProduct}
                    variant="outline" 
                    className="mt-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground interactive-btn-safe"
                  >
                    Add Product
                  </Button>
                )}
              </div>
            ) : (
              <table className="admin-table w-full">
                <thead className="admin-table-head">
                  <tr>
                    <th className="px-6 py-4">Product Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((product) => (
                    <tr key={product.id} className="admin-table-row group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden border border-border shrink-0">
                            {product.image ? (
                              <img 
                                src={pb.files.getUrl(product, product.image, { thumb: '100x100' })} 
                                alt={product.name} 
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                <Package className="h-5 w-5" />
                              </div>
                            )}
                          </div>
                          <span className="font-medium text-foreground line-clamp-2 max-w-[200px]">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 capitalize text-muted-foreground">
                        {product.category || 'Uncategorized'}
                      </td>
                      <td className="px-6 py-4 font-medium text-foreground">
                        {formatIndianPrice(product.price)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                          product.stock_quantity > 10 
                            ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-900' 
                            : product.stock_quantity > 0
                            ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900'
                            : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-900'
                        }`}>
                          {product.stock_quantity} in stock
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="action-column-safe">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => handleEditProduct(product)}
                            disabled={loading}
                            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 interactive-btn-safe"
                            title="Edit Product"
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 interactive-btn-safe" 
                            onClick={() => confirmDelete(product.id)}
                            disabled={loading}
                            title="Delete Product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          {/* Pagination Controls */}
          {products.length > 0 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/5">
              <div className="text-sm text-muted-foreground font-medium">
                Page {page} of {totalPages || 1}
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1 || loading}
                  className="interactive-btn-safe"
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages || totalPages === 0 || loading}
                  className="interactive-btn-safe"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Form Modal (Add/Edit) */}
      <Dialog open={isFormModalOpen} onOpenChange={(open) => {
        if(!open) setIsFormModalOpen(false);
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0 bg-card border-border sm:rounded-xl">
          <div className="sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-border p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif text-foreground">
                {selectedProduct ? 'Edit Product' : 'Add New Product'}
              </DialogTitle>
              <DialogDescription>
                {selectedProduct ? `Updating details for ${selectedProduct.name}` : 'Fill in the details to create a new catalog item.'}
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-6">
            <ProductForm 
              product={selectedProduct} 
              onSuccess={() => {
                setIsFormModalOpen(false);
                fetchProducts();
              }} 
              onCancel={() => setIsFormModalOpen(false)} 
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription className="pt-2">
              Are you sure you want to delete this product? This action cannot be undone and will permanently remove it from the catalog.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0 mt-4">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} disabled={isDeleting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete Permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}