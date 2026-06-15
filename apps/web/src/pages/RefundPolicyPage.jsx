import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#D4AF37] mb-4 tracking-tight">
            Refund Policy
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">
            Last updated: May 04, 2026
          </p>
        </div>

        <Card className="border-border/50 shadow-lg rounded-2xl overflow-hidden bg-card">
          <CardContent className="p-8 md:p-12 space-y-10 text-foreground/90 leading-relaxed">
            
            {/* Return Policy */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Return Policy
              </h2>
              <p>
                We have a 30-day return policy, which means you have 30 days after receiving your item to request a return.
              </p>
              <p>
                To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.
              </p>
              <p>
                To start a return, you can contact us at <a href="mailto:gemporiumall@gmail.com" className="text-[#D4AF37] hover:underline font-medium">gemporiumall@gmail.com</a>. If your return is accepted, we'll send you a return shipping label, as well as instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted.
              </p>
            </section>

            {/* Damages and Issues */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Damages and Issues
              </h2>
              <p>
                Please inspect your order upon reception and contact us immediately if the item is defective, damaged or if you receive the wrong item, so that we can evaluate the issue and make it right.
              </p>
            </section>

            {/* Exceptions / Non-returnable Items */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Exceptions / Non-returnable Items
              </h2>
              <p>
                Certain types of items cannot be returned, like perishable goods (such as food, flowers, or plants), custom products (such as special orders or personalized items), and personal care goods (such as beauty products). We also do not accept returns for hazardous materials, flammable liquids, or gases. Please get in touch if you have questions or concerns about your specific item.
              </p>
              <p>
                Unfortunately, we cannot accept returns on sale items or gift cards.
              </p>
            </section>

            {/* Exchanges */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Exchanges
              </h2>
              <p>
                The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.
              </p>
            </section>

            {/* European Union 14 Day Cooling Off Period */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                European Union 14 Day Cooling Off Period
              </h2>
              <p>
                Notwithstanding the above, if the merchandise is being shipped into the European Union, you have the right to cancel or return your order within 14 days, for any reason and without a justification. As above, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.
              </p>
            </section>

            {/* Refunds */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Refunds
              </h2>
              <p>
                We will notify you once we've received and inspected your return, and let you know if the refund was approved or not. If approved, you'll be automatically refunded on your original payment method within 10 business days. Please remember it can take some time for your bank or credit card company to process and post the refund too.
              </p>
              <p>
                If more than 15 business days have passed since we've approved your return, please contact us at <a href="mailto:gemporiumall@gmail.com" className="text-[#D4AF37] hover:underline font-medium">gemporiumall@gmail.com</a>.
              </p>
            </section>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}