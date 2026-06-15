import React, { useState } from 'react';
import { Phone, Mail, MapPin, Copy, CheckCircle2, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Label } from '@/components/ui/label.jsx';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient.js';

export default function ContactPage() {
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    comment: ''
  });

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success(`${field} copied to clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await pb.collection('contact_forms').create(formData, { $autoCancel: false });
      toast.success('Thank you! We received your message.');
      setFormData({ name: '', email: '', phone: '', comment: '' });
    } catch (error) {
      console.error('Contact form submission error:', error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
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

  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section 1: Contact Header */}
        <div className="bg-primary rounded-2xl md:rounded-3xl overflow-hidden mb-8 shadow-xl border border-primary-foreground/10">
          <div className="text-center py-16 md:py-20 px-6 md:px-10 space-y-4 relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#D4AF37] tracking-tight text-balance mx-auto relative z-10" style={{letterSpacing: '-0.02em'}}>
              Contact Form
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed pt-4 max-w-3xl mx-auto text-balance relative z-10">
              Discover all the ways you can reach the Gemporiumall concierge team. We are dedicated to providing exceptional service and support for all your luxury jewellery needs.
            </p>
          </div>
        </div>

        {/* Section 2: Contact Info & Form Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <Card 
                  key={detail.id} 
                  className="border-border/50 shadow-md hover:shadow-lg transition-all duration-300 bg-card overflow-hidden group"
                >
                  <CardContent className="p-6 relative">
                    <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl group-hover:bg-[#D4AF37]/10 transition-colors duration-500 pointer-events-none"></div>
                    
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-[#D4AF37]/10 p-3 rounded-full shrink-0 group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-6 h-6 text-[#D4AF37]" />
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">
                          {detail.label}
                        </h3>
                        {detail.isLink ? (
                          <a 
                            href={detail.href} 
                            className="text-base md:text-lg font-serif font-medium text-foreground hover:text-[#D4AF37] transition-colors break-all"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <p className="text-base md:text-lg font-serif font-medium text-foreground leading-snug break-words">
                            {detail.value}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-border/30">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleCopy(detail.copyText, detail.id)}
                        className="text-muted-foreground hover:text-foreground hover:bg-[#D4AF37]/10 w-full justify-center"
                      >
                        {copiedField === detail.id ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
                            <span className="text-green-500">Copied</span>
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

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-border/50 shadow-xl rounded-2xl overflow-hidden bg-card h-full">
              <CardContent className="p-6 md:p-10 h-full flex flex-col justify-center">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground font-medium">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        className="bg-background text-foreground h-12 border-border focus-visible:ring-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground font-medium">Email <span className="text-destructive">*</span></Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        className={`bg-background text-foreground h-12 focus-visible:ring-[#D4AF37] ${errors.email ? 'border-destructive focus-visible:ring-destructive' : 'border-border'}`}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-foreground font-medium">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="bg-background text-foreground h-12 border-border focus-visible:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comment" className="text-foreground font-medium">Message</Label>
                    <Textarea
                      id="comment"
                      name="comment"
                      placeholder="How can we assist you?"
                      rows={6}
                      value={formData.comment}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="bg-background text-foreground resize-y min-h-[150px] border-border focus-visible:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button 
                      type="submit" 
                      className="w-full md:w-auto min-w-[200px] h-12 text-base font-medium bg-primary text-[#D4AF37] hover:bg-primary/90 hover:text-white transition-colors"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        'Submit Message'
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}