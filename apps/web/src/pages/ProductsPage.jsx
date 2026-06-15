import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import ProductCard from '@/components/ProductCard.jsx';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

const STATIC_CATEGORIES = [
  'Bangles',
  'Bracelets',
  'Diamond',
  'Earrings',
  'Gem Stones',
  'Gifts',
  'Gold Jewelry',
  'Lab Grown Diamond',
  'Necklaces',
  'Pendants',
  'Rings',
  'Silver Jewelry',
  'Souvenirs'
];

const SAMPLE_PRODUCTS = [
  {
    id: 'sample_1',
    name: 'Teardrop Rhodium Plated 925 Sterling Silver Earrings',
    image: 'https://images.unsplash.com/photo-1671513580759-4f5b78e522b6',
    originalPrice: 6499.00,
    price: 2899.00,
    category: 'Earrings',
    stock_quantity: 15
  },
  {
    id: 'sample_2',
    name: 'The Dancing Ocean Heart Rhodium Plated Necklace',
    image: 'https://images.unsplash.com/photo-1673622193885-821601d1a25d',
    originalPrice: 7499.00,
    price: 3599.00,
    category: 'Necklaces',
    stock_quantity: 8
  },
  {
    id: 'sample_3',
    name: 'The Sea Flower Silver Rose Gold Plated Necklace',
    image: 'https://images.unsplash.com/photo-1697955254761-ae92a2056ee0',
    originalPrice: 7499.00,
    price: 1999.00,
    category: 'Necklaces',
    stock_quantity: 12
  }
];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        let fetchedCategories = [];
        try {
          const catRes = await pb.collection('categories').getList(1, 50, { 
            sort: 'name',
            $autoCancel: false 
          });
          fetchedCategories = catRes.items.map(c => c.name);
        } catch (e) {
          console.warn("Could not fetch categories, using defaults:", e);
        }
        
        const mergedCategories = Array.from(new Set([...STATIC_CATEGORIES, ...fetchedCategories])).sort();
        setCategories(mergedCategories);

        let fetchedProducts = [];
        try {
          const prodRes = await pb.collection('products').getList(1, 100, {
            sort: '-created',
            $autoCancel: false
          });
          fetchedProducts = prodRes.items;
        } catch (e) {
          console.warn("Could not fetch products, using defaults:", e);
        }

        const mergedProducts = [...fetchedProducts];
        SAMPLE_PRODUCTS.forEach(sample => {
          if (!mergedProducts.some(p => p.name === sample.name)) {
            mergedProducts.push(sample);
          }
        });

        setProducts(mergedProducts);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load the collection. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary/30 py-16 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-primary tracking-tight">
            Our Collections
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our exquisite range of fine jewelry, crafted with precision and elegance for every occasion.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          <aside className="w-full lg:w-64 shrink-0">
            <div className="sticky top-28 z-10 bg-card border border-border rounded-2xl p-4 lg:p-6 shadow-sm">
              <h3 className="hidden lg:block font-serif text-xl font-bold mb-6 uppercase tracking-widest text-foreground border-b border-border pb-4">
                Categories
              </h3>
              <ul className="flex flex-row lg:flex-col gap-2 lg:gap-2 overflow-x-auto pb-2 lg:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mx-2 px-2 lg:mx-0 lg:px-0">
                <li className="shrink-0 lg:w-full">
                  <button
                    onClick={() => setActiveCategory('All')}
                    className={`w-full text-left px-4 py-2.5 lg:py-3 rounded-lg font-medium text-sm uppercase tracking-wider whitespace-nowrap lg:whitespace-normal
                      ${activeCategory === 'All' 
                        ? 'bg-primary text-primary-foreground shadow-md' 
                        : 'text-muted-foreground hover:bg-secondary'
                      }
                    `}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category} className="shrink-0 lg:w-full">
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-4 py-2.5 lg:py-3 rounded-lg font-medium text-sm uppercase tracking-wider whitespace-nowrap lg:whitespace-normal
                        ${activeCategory === category 
                          ? 'bg-primary text-primary-foreground shadow-md' 
                          : 'text-muted-foreground hover:bg-secondary'
                        }
                      `}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground">
                {activeCategory === 'All' ? 'All Masterpieces' : activeCategory}
              </h2>
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                {filteredProducts.length} Item{filteredProducts.length !== 1 ? 's' : ''}
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="space-y-4 bg-card rounded-2xl overflow-hidden border border-border p-4">
                    <Skeleton className="h-[320px] w-full rounded-xl" />
                    <div className="space-y-3 pt-2">
                      <Skeleton className="h-6 w-3/4 mx-auto" />
                      <Skeleton className="h-4 w-1/2 mx-auto" />
                      <Skeleton className="h-12 w-full mt-4 rounded-lg" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-24 bg-card border border-border rounded-2xl shadow-sm flex flex-col items-center justify-center">
                <RefreshCw className="w-12 h-12 text-destructive mb-4 opacity-50" />
                <p className="text-destructive mb-6 text-lg font-medium">{error}</p>
                <Button 
                  onClick={() => window.location.reload()} 
                  variant="outline" 
                  className="border-primary text-primary uppercase tracking-widest font-semibold px-8"
                >
                  Try Again
                </Button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-card border border-border rounded-2xl shadow-sm flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl text-muted-foreground">💎</span>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-foreground">No selections found</h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  We couldn't find any masterpieces in the "{activeCategory}" category matching your current filters.
                </p>
                <Button 
                  onClick={() => setActiveCategory('All')} 
                  className="bg-primary text-primary-foreground uppercase tracking-widest font-bold px-8"
                >
                  View All Collections
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                {filteredProducts.map(product => (
                  <div key={product.id} className="h-full">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}