import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import BrandName from '@/components/BrandName.jsx';
import pb from '@/lib/pocketbaseClient';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter an email address');
      return;
    }

    setIsSubscribing(true);
    try {
      await pb.collection('newsletter_signups').create({ email }, { $autoCancel: false });
      toast.success('Successfully subscribed to the newsletter!');
      setEmail('');
    } catch (error) {
      console.error('Subscription error:', error);
      toast.error('Failed to subscribe. You might already be subscribed.');
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="bg-background text-foreground border-t border-border pt-20 pb-10 mt-auto transition-colors duration-300">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          
          {/* Left Section: Company Info */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8 mt-2 inline-flex group">
              <img 
                src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/da040fba92d09fc008ac61a0f4aeb41f.jpg" 
                alt="GEMPORIUMALL Logo" 
                className="h-10 w-10 object-cover rounded-full border border-border transition-transform duration-300 group-hover:scale-105"
              />
              <BrandName className="text-2xl transition-transform duration-300 group-hover:scale-105 text-primary" />
            </Link>
            
            <p className="leading-relaxed font-medium mb-6 text-sm md:text-base max-w-md text-muted-foreground">
              At Gemporiumall, we redefine elegance with jewellery that blends timeless design and modern sophistication. Our collections feature beautifully crafted Rings, Earrings, Necklaces, and Bracelets in both Gold and Silver Jewellery, designed to complement every style and occasion.
            </p>
            
            <p className="text-lg font-serif font-semibold mb-6 tracking-wide text-foreground">
              ✨ Timeless Beauty. Crafted for You.
            </p>
            
            <div className="space-y-2 text-sm md:text-base font-medium">
              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">Phone:</span>
                <a href="tel:+919137689964" className="text-foreground hover:text-primary transition-colors duration-200 inline-block">
                  +91 91376 89964
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">Email:</span>
                <a href="mailto:gemporiumall@gmail.com" className="text-foreground hover:text-primary transition-colors duration-200 inline-block break-all">
                  gemporiumall@gmail.com
                </a>
              </p>
            </div>
          </div>
          
          {/* Column 1: Our Company */}
          <div className="col-span-1">
            <p className="font-serif text-lg font-semibold mb-6 uppercase tracking-wider text-foreground">Our Company</p>
            <ul className="space-y-3">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Home</Link></li>
              <li><Link to="/jewellery" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">All Products</Link></li>
              <li><Link to="/categories" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Categories</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">About Us</Link></li>
            </ul>
          </div>
          
          {/* Column 2: Customer Service */}
          <div className="col-span-1">
            <p className="font-serif text-lg font-semibold mb-6 uppercase tracking-wider text-foreground">Customer Service</p>
            <ul className="space-y-3">
              <li><Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Privacy Policy</Link></li>
              <li><Link to="/refund-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Refund Policy</Link></li>
              <li><Link to="/shipping-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Shipping Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Terms of Service</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium inline-block">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Subscribe */}
          <div className="col-span-1">
            <p className="font-serif text-lg font-semibold mb-6 uppercase tracking-wider text-foreground">Subscribe</p>
            <p className="text-sm font-medium mb-4 text-muted-foreground leading-relaxed">
              Get updates on new launches, exclusive deals, and styling tips delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address" 
                required
                className="w-full bg-background border border-border text-foreground placeholder:text-muted-foreground rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              <button 
                type="submit" 
                disabled={isSubscribing}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-2.5 px-4 rounded-md transition-colors duration-200 text-sm uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <p className="text-sm font-medium text-muted-foreground text-center sm:text-left order-2 sm:order-1">
              © 2026 Gemporiumall. All Rights Reserved. Design by Let's Advertise
            </p>
            
            <div className="flex gap-6 text-sm font-medium order-1 sm:order-2 flex-wrap justify-center">
              <Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200 inline-block">Privacy Policy</Link>
              <Link to="/refund-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200 inline-block">Refund Policy</Link>
              <Link to="/shipping-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200 inline-block">Shipping Policy</Link>
              <Link to="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors duration-200 inline-block">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}