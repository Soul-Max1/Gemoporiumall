import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard.jsx';
import BrandName from '@/components/BrandName.jsx';
import { useExchangeRate } from '@/hooks/useExchangeRate.js';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const HERO_IMAGES = [
  { 
    src: "https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/2ce097d36d245eb01dfaab6342e78379.jpg", 
    alt: "Red and gold butterfly earrings",
    title: "Artisan Craftsmanship",
    subtitle: "Discover earrings designed with precision."
  },
  { 
    src: "https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/95906abd7c7b1abe70e877c8044d6407.png", 
    alt: "Rose gold filigree earrings",
    title: "Timeless Filigree",
    subtitle: "Classic rose gold jewelry for every occasion."
  },
  { 
    src: "https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/dcb7cc027e557f72423e05565cfdbee3.jpg", 
    alt: "GEMPORIUMALL logo",
    title: "The Mark of Luxury",
    subtitle: "Authentic fine jewelry and gemstones."
  }
];

export default function HomePage() {
  const [featuredJewellery, setFeaturedJewellery] = useState([]);
  const [featuredGemstones, setFeaturedGemstones] = useState([]);
  const { formatPrice } = useExchangeRate();
  const [api, setApi] = useState();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const [jewels, gems] = await Promise.all([
          pb.collection('jewellery_products').getList(1, 4, { sort: '-created', $autoCancel: false }),
          pb.collection('gemstones_products').getList(1, 4, { sort: '-created', $autoCancel: false })
        ]);
        setFeaturedJewellery(jewels.items);
        setFeaturedGemstones(gems.items);
      } catch (error) {
        console.error("Error fetching featured:", error);
      }
    };
    fetchFeatured();
  }, []);

  // Sync state with shadcn carousel API
  useEffect(() => {
    if (!api) return;
    setCurrentSlide(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrentSlide(api.selectedScrollSnap());
    });
  }, [api]);

  // Autoplay functionality
  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [api]);

  const scrollTo = useCallback((index) => {
    api?.scrollTo(index);
  }, [api]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Premium Hero Section */}
      <section className="relative w-full overflow-hidden bg-background pt-12 pb-16 lg:pt-16 lg:pb-24">
        
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl flex flex-col items-center">
          
          {/* Hero Header */}
          <div className="text-center mb-10">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <BrandName className="text-3xl md:text-5xl lg:text-6xl text-primary" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-serif font-bold mt-4 tracking-wide text-foreground"
            >
              Elegance <span className="text-primary">Redefined</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-3 text-muted-foreground text-sm md:text-base uppercase tracking-widest font-medium"
            >
              Discover Fine Jewellery & Authentic Gemstones
            </motion.p>
          </div>

          {/* Shadcn Carousel Wrapper */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full relative shadow-lg rounded-2xl md:rounded-[2rem] overflow-hidden border border-border"
          >
            <Carousel setApi={setApi} opts={{ loop: true, align: "center" }} className="w-full">
              <CarouselContent>
                {HERO_IMAGES.map((image, index) => (
                  <CarouselItem key={index} className="relative w-full h-[50vh] md:h-[65vh] lg:h-[75vh] flex-none">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="absolute inset-0 w-full h-full object-cover object-center bg-secondary"
                    />
                    {/* Gradient Overlay to ensure text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                    
                    {/* Slide Text Content */}
                    <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col justify-end">
                      <h3 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-md mb-2">
                        {image.title}
                      </h3>
                      <p className="text-white/90 text-sm md:text-lg max-w-xl font-medium tracking-wide drop-shadow-sm">
                        {image.subtitle}
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* Navigation Controls over Image */}
              <div className="hidden sm:block">
                <CarouselPrevious className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary hover:text-primary border-none shadow-md h-12 w-12" />
                <CarouselNext className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary hover:text-primary border-none shadow-md h-12 w-12" />
              </div>
            </Carousel>
            
            {/* Custom Pagination Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center gap-3 z-20">
              {HERO_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${
                    idx === currentSlide ? 'w-8 bg-primary' : 'w-2.5 bg-white/60 hover:bg-white'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-10 md:mt-14 w-full"
          >
            <Link to="/jewellery" className="w-full sm:w-auto">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg transition-all duration-300 text-sm uppercase tracking-widest px-10 py-7 rounded-md font-bold w-full sm:w-auto">
                Explore Collection
              </Button>
            </Link>
            <Link to="/gemstones" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="bg-transparent border-border hover:border-primary text-foreground hover:bg-primary/5 transition-all duration-300 text-sm uppercase tracking-widest px-10 py-7 rounded-md font-bold w-full sm:w-auto shadow-sm">
                View Gemstones
              </Button>
            </Link>
          </motion.div>

        </div>
      </section>

      {/* Featured Jewellery */}
      <section className="py-20 bg-secondary/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground tracking-tight">Featured Jewellery</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground font-medium max-w-2xl mx-auto uppercase tracking-wider text-sm">Exquisite pieces crafted with precision</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredJewellery.map(product => (
              <ProductCard key={product.id} product={product} formatPrice={formatPrice} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/jewellery">
              <Button variant="outline" className="rounded-md uppercase tracking-widest px-8 py-6 border-border hover:border-primary text-foreground hover:bg-primary/5 font-bold transition-all duration-300 shadow-sm">
                View All Jewellery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Gemstones */}
      <section className="py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground tracking-tight">Precious Gemstones</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground font-medium max-w-2xl mx-auto uppercase tracking-wider text-sm">Authentic, certified gemstones globally sourced</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredGemstones.map(product => (
              <ProductCard key={product.id} product={product} formatPrice={formatPrice} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/gemstones">
              <Button variant="outline" className="rounded-md uppercase tracking-widest px-8 py-6 border-border hover:border-primary text-foreground hover:bg-primary/5 font-bold transition-all duration-300 shadow-sm">
                View All Gemstones
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}