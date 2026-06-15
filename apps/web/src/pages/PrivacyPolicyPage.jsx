import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#D4AF37] mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">
            Last updated: April 23, 2026
          </p>
        </div>

        <Card className="border-border/50 shadow-lg rounded-2xl overflow-hidden bg-card">
          <CardContent className="p-8 md:p-12 space-y-10 text-foreground/90 leading-relaxed">
            
            {/* 1. Introduction */}
            <section>
              <p className="text-lg">
                Gemporiumall operates this store and website. This Privacy Policy describes how we collect, use, and disclose your Personal Information when you visit or make a purchase from the Site.
              </p>
            </section>

            {/* 2. Personal Information We Collect or Process */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Personal Information We Collect or Process
              </h2>
              <p>We collect various types of personal information depending on how you interact with our Services:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground font-medium">Contact details:</strong> Name, email address, phone number, and shipping/billing addresses.</li>
                <li><strong className="text-foreground font-medium">Financial information:</strong> Payment card details, billing address, and transaction history.</li>
                <li><strong className="text-foreground font-medium">Account information:</strong> Username, password, and profile preferences.</li>
                <li><strong className="text-foreground font-medium">Transaction information:</strong> Details about products purchased, returns, and exchanges.</li>
                <li><strong className="text-foreground font-medium">Communications with us:</strong> Records of your interactions with our customer support team.</li>
                <li><strong className="text-foreground font-medium">Device information:</strong> IP address, browser type, operating system, and device identifiers.</li>
                <li><strong className="text-foreground font-medium">Usage information:</strong> Pages visited, time spent on the site, and browsing patterns.</li>
              </ul>
            </section>

            {/* 3. Personal Information Sources */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Personal Information Sources
              </h2>
              <p>We obtain your personal information from the following sources:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground font-medium">Directly from you:</strong> When you create an account, make a purchase, or contact us.</li>
                <li><strong className="text-foreground font-medium">Automatically through the Services:</strong> Via cookies, pixels, and similar tracking technologies.</li>
                <li><strong className="text-foreground font-medium">From our service providers:</strong> Such as payment processors and shipping partners.</li>
                <li><strong className="text-foreground font-medium">From our partners or other third parties:</strong> Including marketing and advertising partners.</li>
              </ul>
            </section>

            {/* 4. How We Use Your Personal Information */}
            <section className="space-y-6">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                How We Use Your Personal Information
              </h2>
              
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-medium text-foreground">Provide, Tailor, and Improve Services</h3>
                <p className="text-muted-foreground">To process your orders, manage your account, personalize your shopping experience, and optimize our website functionality.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-serif font-medium text-foreground">Marketing and Advertising</h3>
                <p className="text-muted-foreground">To send you promotional offers, newsletters, and targeted advertisements based on your preferences and purchase history.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-serif font-medium text-foreground">Security and Fraud Prevention</h3>
                <p className="text-muted-foreground">To protect our website, verify transactions, and prevent fraudulent activities or unauthorized access.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-serif font-medium text-foreground">Communicating with You</h3>
                <p className="text-muted-foreground">To respond to your inquiries, provide customer support, and send important updates about your orders or our policies.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-serif font-medium text-foreground">Legal Reasons</h3>
                <p className="text-muted-foreground">To comply with applicable laws, regulations, and legal processes, or to defend our legal rights.</p>
              </div>
            </section>

            {/* 5. How We Disclose Personal Information */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                How We Disclose Personal Information
              </h2>
              <p>We may share your information in the following scenarios:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>With service providers who perform functions on our behalf (e.g., payment processing, shipping).</li>
                <li>With marketing partners to deliver relevant advertisements.</li>
                <li>In connection with a business transfer, merger, or acquisition.</li>
                <li>When required by law or to protect the rights and safety of Gemporiumall, our customers, or others.</li>
              </ul>
            </section>

            {/* 6. Relationship with Shopify */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Relationship with E-commerce Platforms
              </h2>
              <p className="text-muted-foreground">
                Our store is hosted on a secure e-commerce platform that provides us with the online e-commerce functionality to sell our products and services to you. Your data is stored through their data storage, databases, and the general application behind a secure firewall.
              </p>
            </section>

            {/* 7. Third Party Websites and Links */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Third Party Websites and Links
              </h2>
              <p className="text-muted-foreground">
                Our Site may contain links to third-party websites. We are not responsible for the privacy practices or the content of those third-party websites. We encourage you to read the privacy policies of any website you visit.
              </p>
            </section>

            {/* 8. Children's Data */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Children's Data
              </h2>
              <p className="text-muted-foreground">
                Our Services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us to request deletion.
              </p>
            </section>

            {/* 9. Security and Retention of Your Information */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Security and Retention of Your Information
              </h2>
              <p className="text-muted-foreground">
                We implement reasonable security measures to protect your personal information from unauthorized access, alteration, or destruction. We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
              </p>
            </section>

            {/* 10. Your Rights and Choices */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Your Rights and Choices
              </h2>
              <p>Depending on your location, you may have the following rights regarding your personal information:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground font-medium">Right to Access/Know:</strong> Request a copy of the personal information we hold about you.</li>
                <li><strong className="text-foreground font-medium">Right to Delete:</strong> Request the deletion of your personal information.</li>
                <li><strong className="text-foreground font-medium">Right to Correct:</strong> Request corrections to inaccurate or incomplete information.</li>
                <li><strong className="text-foreground font-medium">Right of Portability:</strong> Request the transfer of your data to another service provider.</li>
                <li><strong className="text-foreground font-medium">Managing Communication Preferences:</strong> Opt-out of marketing communications at any time.</li>
              </ul>
            </section>

            {/* 11. Complaints */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Complaints
              </h2>
              <p className="text-muted-foreground">
                If you have concerns about how we handle your personal information, please contact us using the details below. If you are not satisfied with our response, you may have the right to lodge a complaint with your local data protection authority.
              </p>
            </section>

            {/* 12. International Transfers */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                International Transfers
              </h2>
              <p className="text-muted-foreground">
                Your personal information may be transferred to, stored, and processed in countries other than your own. We ensure that appropriate safeguards are in place to protect your information during such transfers in accordance with applicable laws.
              </p>
            </section>

            {/* 13. Changes to This Privacy Policy */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Changes to This Privacy Policy
              </h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will post the updated policy on this page and indicate the "Last updated" date.
              </p>
            </section>

            {/* 14. Contact */}
            <section className="space-y-4 bg-secondary/30 p-6 rounded-xl border border-border/50 mt-8">
              <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">
                Contact Us
              </h2>
              <p className="text-muted-foreground mb-4">
                For any questions or concerns regarding this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="space-y-2">
                <p className="flex items-start gap-2">
                  <strong className="text-foreground font-medium min-w-[80px]">Email:</strong>
                  <a href="mailto:gemporiumall@gmail.com" className="text-[#D4AF37] hover:underline">gemporiumall@gmail.com</a>
                </p>
                <p className="flex items-start gap-2">
                  <strong className="text-foreground font-medium min-w-[80px]">Address:</strong>
                  <span className="text-muted-foreground">
                    D-3, Plot No.13, Gorai sector1,<br />
                    Borivali west, Mumbai,<br />
                    MH, 400091, IN
                  </span>
                </p>
              </div>
            </section>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}