import React, { useState } from 'react';
import { Phone, Mail, MapPin, Copy, CheckCircle2, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

export default function ContactInformationPage() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success(`${field} copied to clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactDetails = [
    {
      id: 'Phone',
      icon: Phone,
      label: 'Call Us',
      value: '+91 91376 89964',
      copyText: '+919137689964',
      isLink: true,
      href: 'tel:+919137689964',
    },
    {
      id: 'Email',
      icon: Mail,
      label: 'Email Us',
      value: 'gemporiumall@gmail.com',
      copyText: 'gemporiumall@gmail.com',
      isLink: true,
      href: 'mailto:gemporiumall@gmail.com',
    },
    {
      id: 'Address',
      icon: MapPin,
      label: 'Visit Us',
      value: 'D-3, Plot No.13, Gorai sector1, Borivali west, 400091 Mumbai MH, India',
      copyText: 'D-3, Plot No.13, Gorai sector1, Borivali west, 400091 Mumbai MH, India',
      isLink: false,
    }
  ];

  const companyLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Products', path: '/products' },
    { name: 'Categories', path: '/categories' },
    { name: 'About Us', path: '/about' }
  ];

  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section 1: Our Company */}
        <section className="mb-20 md:mb-28 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#D4AF37] tracking-widest mb-10 uppercase">
            Our Company
          </h2>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-12">
            {companyLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="flex items-center group text-lg md:text-xl font-medium text-foreground hover:text-[#D4AF37] transition-colors py-2 px-4 rounded-lg hover:bg-[#D4AF37]/5"
              >
                {link.name}
                <ChevronRight className="w-5 h-5 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#D4AF37]" />
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Contact Form & Info */}
        <section>
          {/* Professional Header Section */}
          <div className="bg-slate-900 rounded-t-2xl md:rounded-2xl overflow-hidden mb-8 shadow-xl">
            <div className="text-center py-16 md:py-20 lg:py-24 px-6 md:px-10 space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#D4AF37] tracking-tight text-balance mx-auto" style={{letterSpacing: '-0.02em'}}>
                Contact Form
              </h2>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed pt-4 max-w-3xl mx-auto text-balance">
                Discover all the ways you can reach the Gemporiumall concierge team. We are dedicated to providing exceptional service and support for all your luxury jewellery needs.
              </p>
            </div>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <Card 
                  key={detail.id} 
                  className="border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-card overflow-hidden group flex flex-col h-full"
                >
                  <CardContent className="p-8 flex flex-col h-full relative flex-grow">
                    {/* Decorative background glow */}
                    <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl group-hover:bg-[#D4AF37]/10 transition-colors duration-500 pointer-events-none"></div>
                    
                    <div className="flex flex-col items-center text-center gap-4 mb-8 flex-grow">
                      <div className="bg-[#D4AF37]/10 p-5 rounded-full mb-2 group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-8 h-8 text-[#D4AF37]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                          {detail.label}
                        </h3>
                        {detail.isLink ? (
                          <a 
                            href={detail.href} 
                            className="text-lg md:text-xl font-serif font-medium text-foreground hover:text-[#D4AF37] transition-colors break-all"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <p className="text-lg md:text-xl font-serif font-medium text-foreground leading-snug break-words">
                            {detail.value}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-auto pt-6 border-t border-border/30 w-full">
                      <Button 
                        variant="ghost" 
                        onClick={() => handleCopy(detail.copyText, detail.id)}
                        className="text-muted-foreground hover:text-foreground hover:bg-[#D4AF37]/10 w-full justify-center h-12"
                      >
                        {copiedField === detail.id ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
                            <span className="text-green-500">Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Details
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}