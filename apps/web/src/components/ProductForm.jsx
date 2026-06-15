import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import { Loader2, Video, X, Image as ImageIcon } from 'lucide-react';

export default function ProductForm({ product, onSuccess, onCancel }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    category: product?.category || 'rings',
    stock_quantity: product?.stock_quantity || '',
    rating: product?.rating || 5,
  });
  const [file, setFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleVideoChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setVideoFile(e.target.files[0]);
    }
  };

  const clearVideo = () => {
    setVideoFile(null);
    const videoInput = document.getElementById('video');
    if (videoInput) videoInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('price', formData.price);
      data.append('category', formData.category);
      data.append('stock_quantity', formData.stock_quantity);
      data.append('rating', formData.rating);

      if (file) {
        data.append('image', file);
      }
      
      if (videoFile) {
        data.append('video', videoFile);
      }

      if (product?.id) {
        await pb.collection('products').update(product.id, data, { $autoCancel: false });
        toast.success('Product updated successfully');
      } else {
        await pb.collection('products').create(data, { $autoCancel: false });
        toast.success('Product created successfully');
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error(error.message || 'Failed to save product. Please check the inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-card p-6 md:p-8 rounded-2xl border shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-foreground font-medium">Product Name <span className="text-destructive">*</span></Label>
          <Input 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
            placeholder="e.g. Diamond Solitaire Ring"
            className="bg-background" 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category" className="text-foreground font-medium">Category <span className="text-destructive">*</span></Label>
          <Select value={formData.category} onValueChange={(val) => setFormData(prev => ({ ...prev, category: val }))}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rings">Rings</SelectItem>
              <SelectItem value="necklaces">Necklaces</SelectItem>
              <SelectItem value="bracelets">Bracelets</SelectItem>
              <SelectItem value="earrings">Earrings</SelectItem>
              <SelectItem value="gemstones">Gemstones</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="price" className="text-foreground font-medium">Price (₹) <span className="text-destructive">*</span></Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
            <Input 
              id="price" 
              name="price" 
              type="number" 
              step="0.01" 
              min="0" 
              value={formData.price} 
              onChange={handleChange} 
              required 
              className="pl-8 bg-background" 
              placeholder="0.00"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="stock_quantity" className="text-foreground font-medium">Stock Quantity <span className="text-destructive">*</span></Label>
          <Input 
            id="stock_quantity" 
            name="stock_quantity" 
            type="number" 
            min="0" 
            value={formData.stock_quantity} 
            onChange={handleChange} 
            required 
            className="bg-background" 
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-foreground font-medium">Description</Label>
        <Textarea 
          id="description" 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          rows={5} 
          className="bg-background resize-y" 
          placeholder="Detailed description of the product..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="image" className="text-foreground font-medium">Product Image</Label>
          <div className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-6 text-center hover:bg-muted/10 transition-colors relative bg-background h-32 flex flex-col items-center justify-center">
            <Input 
              id="image" 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
            />
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ImageIcon className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-foreground">Click or drag image</p>
              <p className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 5MB</p>
            </div>
          </div>
          {file && (
            <p className="text-sm text-primary font-medium mt-3 flex items-center gap-2 bg-primary/5 p-2 rounded-md border border-primary/20">
              <ImageIcon className="h-4 w-4" />
              <span className="truncate">{file.name}</span>
            </p>
          )}
          {product?.image && !file && (
            <div className="flex items-center gap-3 mt-3 p-2 bg-muted/30 rounded-md border">
              <img 
                src={pb.files.getUrl(product, product.image, { thumb: '100x100' })} 
                alt="Current preview" 
                className="w-10 h-10 object-cover rounded shadow-sm border border-border"
              />
              <span className="text-sm text-muted-foreground">Current image kept.</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="video" className="text-foreground font-medium">Product Video (Optional)</Label>
          <div className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-6 text-center hover:bg-muted/10 transition-colors relative bg-background h-32 flex flex-col items-center justify-center">
            <Input 
              id="video" 
              type="file" 
              accept="video/mp4,video/webm,video/quicktime,video/x-msvideo" 
              onChange={handleVideoChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
            />
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Video className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-foreground">Click or drag video</p>
              <p className="text-xs text-muted-foreground">MP4, WEBM, MOV up to 20MB</p>
            </div>
          </div>
          {videoFile && (
            <div className="flex items-center justify-between mt-3 bg-primary/5 p-2 rounded-md border border-primary/20">
              <p className="text-sm text-primary font-medium flex items-center gap-2 truncate">
                <Video className="h-4 w-4 shrink-0" />
                <span className="truncate">{videoFile.name}</span>
              </p>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6 text-muted-foreground hover:text-destructive shrink-0" 
                onClick={clearVideo}
                title="Remove video"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
          {product?.video && !videoFile && (
            <div className="flex items-center gap-3 mt-3 p-2 bg-muted/30 rounded-md border">
              <div className="w-10 h-10 rounded flex items-center justify-center bg-background border shadow-sm">
                <Video className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">Current video kept.</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading} className="w-full sm:w-auto">
          Cancel
        </Button>
        <Button type="submit" disabled={loading} className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {loading ? 'Saving...' : (product ? 'Update Product' : 'Create Product')}
        </Button>
      </div>
    </form>
  );
}