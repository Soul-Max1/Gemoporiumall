import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#D4AF37] mb-4 tracking-tight">
            Shipping Policy
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">
            Last updated: May 04, 2026
          </p>
        </div>

        <Card className="border-border/50 shadow-lg rounded-2xl overflow-hidden bg-card">
          <CardContent className="p-8 md:p-12 space-y-10 text-foreground/90 leading-relaxed">
            
            {/* Introduction */}
            <section>
              <p className="text-lg">
                At Gemporiumall, we are committed to delivering your beautiful jewellery safely and on time. Please read our shipping policy carefully to understand our delivery process.
              </p>
            </section>

            {/* Order Processing */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2 flex items-center gap-2">
                <span>📦</span> Order Processing
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>All orders are processed within <strong className="text-foreground font-medium">1 to 3 business days</strong> (excluding weekends and holidays) after receiving your order confirmation email.</li>
                <li>You will receive another notification when your order has shipped.</li>
                <li>Custom or personalized jewellery may require additional processing time, which will be communicated at the time of purchase.</li>
              </ul>
            </section>

            {/* Shipping Time */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2 flex items-center gap-2">
                <span>🚚</span> Shipping Time
              </h2>
              <p className="text-muted-foreground">Once dispatched, the estimated delivery time is:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground font-medium">Standard Shipping:</strong> 5 to 7 business days.</li>
                <li><strong className="text-foreground font-medium">Express Shipping (if applicable):</strong> 2 to 4 business days.</li>
              </ul>
              <p className="text-sm italic text-muted-foreground mt-2">
                *Delivery times may vary depending on your location and unforeseen courier delays.
              </p>
            </section>

            {/* Shipping Charges */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2 flex items-center gap-2">
                <span>💰</span> Shipping Charges
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>We offer <strong className="text-foreground font-medium">Free Standard Shipping</strong> on all orders above a certain value (as mentioned on the website).</li>
                <li>For orders below the free shipping threshold, a flat shipping rate will be calculated and displayed at checkout.</li>
              </ul>
            </section>

            {/* Order Tracking */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2 flex items-center gap-2">
                <span>📍</span> Order Tracking
              </h2>
              <p className="text-muted-foreground">
                Once your order is shipped, you will receive a tracking number via email/SMS. You can use this number to track your package on our courier partner's website.
              </p>
            </section>

            {/* Delays & Exceptions */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2 flex items-center gap-2">
                <span>⚠️</span> Delays & Exceptions
              </h2>
              <p className="text-muted-foreground">
                While we strive to meet all delivery deadlines, Gemporiumall is not responsible for delays caused by natural disasters, bad weather, public holidays, or courier issues.
              </p>
            </section>

            {/* Incorrect Address */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2 flex items-center gap-2">
                <span>❗</span> Incorrect Address
              </h2>
              <p className="text-muted-foreground">
                Please ensure your shipping address is correct at checkout. We are not responsible for orders delivered to an incorrect address provided by the customer. If a package is returned to us due to an incorrect address, the customer will bear the reshipping cost.
              </p>
            </section>

            {/* Need Help? */}
            <section className="space-y-4 bg-secondary/30 p-6 rounded-xl border border-border/50 mt-8">
              <h2 className="text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                <span>📩</span> Need Help?
              </h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about your order's shipping status, feel free to reach out to us:
              </p>
              <div className="space-y-3">
                <p className="flex items-center gap-3">
                  <strong className="text-foreground font-medium min-w-[80px]">Email:</strong>
                  <a href="mailto:gemporiumall@gmail.com" className="text-[#D4AF37] hover:underline">gemporiumall@gmail.com</a>
                </p>
                <p className="flex items-center gap-3">
                  <strong className="text-foreground font-medium min-w-[80px]">Phone/WA:</strong>
                  <a href="tel:+919137689964" className="text-[#D4AF37] hover:underline">+91 91376 89964</a>
                </p>
              </div>
              <p className="text-lg font-serif font-medium text-foreground mt-6 text-center">
                ✨ Thank you for shopping with Gemporiumall! ✨
              </p>
            </section>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}