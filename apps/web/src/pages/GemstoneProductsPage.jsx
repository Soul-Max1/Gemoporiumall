import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import ProductCard from '@/components/ProductCard.jsx';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function GemstoneProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const records = await pb.collection('gemstones_products').getList(1, 50, { 
          sort: '-created',
          $autoCancel: false 
        });
        setProducts(records.items);
      } catch (err) {
        console.error("Error fetching gemstones:", err);
        setError("Failed to load the gemstones collection. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight text-foreground">Precious Gemstones</h1>
        <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Discover our curated selection of authentic, certified gemstones sourced from the finest mines globally.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-8">
          <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <h3 className="font-serif text-xl font-semibold mb-4 uppercase tracking-wider border-b border-border pb-4 text-foreground">Gemstone Type</h3>
            <ul className="space-y-3 text-muted-foreground mt-4">
              <li><button className="font-medium">All Gemstones</button></li>
              <li><button className="font-medium">Sapphire</button></li>
              <li><button className="font-medium">Ruby</button></li>
              <li><button className="font-medium">Emerald</button></li>
              <li><button className="font-medium">Diamond</button></li>
            </ul>
          </div>
          <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <h3 className="font-serif text-xl font-semibold mb-4 uppercase tracking-wider border-b border-border pb-4 text-foreground">Price Range</h3>
            <ul className="space-y-3 text-muted-foreground mt-4">
              <li><button className="font-medium">Under ₹20,000</button></li>
              <li><button className="font-medium">₹20,000 - ₹1,00,000</button></li>
              <li><button className="font-medium">Over ₹1,00,000</button></li>
            </ul>
          </div>
          <Button className="w-full rounded-xl uppercase tracking-widest bg-[#D4AF37] text-black font-bold shadow-md py-6">
            Apply Filters
          </Button>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="space-y-4 bg-card p-4 rounded-xl border border-border">
                  <Skeleton className="h-[300px] w-full rounded-lg" />
                  <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
                  <Skeleton className="h-4 w-1/2 mx-auto" />
                  <Skeleton className="h-10 w-full mt-4" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-24 bg-card border border-border rounded-xl shadow-sm">
              <p className="text-destructive mb-4 text-lg font-medium">{error}</p>
              <Button onClick={() => window.location.reload()} variant="outline" className="rounded-lg border-[#D4AF37] text-[#D4AF37]">Retry Connection</Button>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24 bg-card border border-border rounded-xl shadow-sm">
              <h3 className="text-2xl font-serif font-bold mb-3 text-foreground">No gemstones found</h3>
              <p className="text-muted-foreground">We couldn't find any gemstones matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}