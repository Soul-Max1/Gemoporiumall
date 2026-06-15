import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#D4AF37] mb-4 tracking-tight">
            Terms of Service
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">
            Last updated: May 04, 2026
          </p>
        </div>

        <Card className="border-border/50 shadow-lg rounded-2xl overflow-hidden bg-card">
          <CardContent className="p-8 md:p-12 space-y-10 text-foreground/90 leading-relaxed">
            
            {/* Overview */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                Overview
              </h2>
              <p>
                Welcome to Gemporiumall! The terms "we", "us" and "our" refer to Gemporiumall. Gemporiumall offers this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
              </p>
              <p>
                By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions ("Terms of Service", "Terms"), including those additional terms and conditions and policies referenced herein and/or available by hyperlink.
              </p>
            </section>

            {/* SECTION 1 - ACCESS AND ACCOUNT */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 1 - ACCESS AND ACCOUNT
              </h2>
              <p>
                By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws).
              </p>
              <p>
                You must not transmit any worms or viruses or any code of a destructive nature. A breach or violation of any of the Terms will result in an immediate termination of your Services.
              </p>
            </section>

            {/* SECTION 2 - OUR PRODUCTS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 2 - OUR PRODUCTS
              </h2>
              <p>
                Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.
              </p>
              <p>
                We have made every effort to display as accurately as possible the colors and images of our products that appear at the store. We cannot guarantee that your computer monitor's display of any color will be accurate. All descriptions of products or product pricing are subject to change at anytime without notice, at the sole discretion of us.
              </p>
            </section>

            {/* SECTION 3 - ORDERS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 3 - ORDERS
              </h2>
              <p>
                We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. These restrictions may include orders placed by or under the same customer account, the same credit card, and/or orders that use the same billing and/or shipping address.
              </p>
            </section>

            {/* SECTION 4 - PRICES AND BILLING */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 4 - PRICES AND BILLING
              </h2>
              <p>
                Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time. We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the Service.
              </p>
              <p>
                You agree to provide current, complete and accurate purchase and account information for all purchases made at our store.
              </p>
            </section>

            {/* SECTION 5 - SHIPPING AND DELIVERY */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 5 - SHIPPING AND DELIVERY
              </h2>
              <p>
                Delivery times are estimates and commence from the date of shipping, rather than the date of order. Delivery times are to be used as a guide only and are subject to the acceptance and approval of your order. An estimated delivery time will be provided to you once your order is placed.
              </p>
            </section>

            {/* SECTION 6 - INTELLECTUAL PROPERTY */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 6 - INTELLECTUAL PROPERTY
              </h2>
              <p>
                All content included on this site, such as text, graphics, logos, button icons, images, audio clips, digital downloads, data compilations, and software, is the property of Gemporiumall or its content suppliers and protected by international copyright laws. The compilation of all content on this site is the exclusive property of Gemporiumall.
              </p>
            </section>

            {/* SECTION 7 - OPTIONAL TOOLS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 7 - OPTIONAL TOOLS
              </h2>
              <p>
                We may provide you with access to third-party tools over which we neither monitor nor have any control nor input. You acknowledge and agree that we provide access to such tools "as is" and "as available" without any warranties, representations or conditions of any kind and without any endorsement.
              </p>
            </section>

            {/* SECTION 8 - THIRD-PARTY LINKS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 8 - THIRD-PARTY LINKS
              </h2>
              <p>
                Certain content, products and services available via our Service may include materials from third-parties. Third-party links on this site may direct you to third-party websites that are not affiliated with us. We are not responsible for examining or evaluating the content or accuracy and we do not warrant and will not have any liability or responsibility for any third-party materials or websites.
              </p>
            </section>

            {/* SECTION 9 - RELATIONSHIP WITH PLATFORM */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 9 - RELATIONSHIP WITH PLATFORM
              </h2>
              <p>
                Our store may be hosted on a third-party e-commerce platform that provides us with the online e-commerce platform that allows us to sell our products and services to you. Your data is stored through their data storage, databases and the general platform application behind a secure firewall.
              </p>
            </section>

            {/* SECTION 10 - PRIVACY POLICY */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 10 - PRIVACY POLICY
              </h2>
              <p>
                Your submission of personal information through the store is governed by our Privacy Policy. Please review our Privacy Policy for details on how we collect, use, and protect your personal information.
              </p>
            </section>

            {/* SECTION 11 - FEEDBACK */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 11 - FEEDBACK
              </h2>
              <p>
                If, at our request, you send certain specific submissions (for example contest entries) or without a request from us you send creative ideas, suggestions, proposals, plans, or other materials, whether online, by email, by postal mail, or otherwise (collectively, "comments"), you agree that we may, at any time, without restriction, edit, copy, publish, distribute, translate and otherwise use in any medium any comments that you forward to us.
              </p>
              <p>
                We are and shall be under no obligation (1) to maintain any comments in confidence; (2) to pay compensation for any comments; or (3) to respond to any comments. We may, but have no obligation to, monitor, edit or remove content that we determine in our sole discretion are unlawful, offensive, threatening, libelous, defamatory, pornographic, obscene or otherwise objectionable or violates any party's intellectual property or these Terms of Service.
              </p>
            </section>

            {/* SECTION 12 - ERRORS, INACCURACIES AND OMISSIONS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 12 - ERRORS, INACCURACIES AND OMISSIONS
              </h2>
              <p>
                Occasionally there may be information on our site or in the Service that contains typographical errors, inaccuracies or omissions that may relate to product descriptions, pricing, promotions, offers, product shipping charges, transit times and availability. We reserve the right to correct any errors, inaccuracies or omissions, and to change or update information or cancel orders if any information in the Service or on any related website is inaccurate at any time without prior notice (including after you have submitted your order).
              </p>
              <p>
                We undertake no obligation to update, amend or clarify information in the Service or on any related website, including without limitation, pricing information, except as required by law. No specified update or refresh date applied in the Service or on any related website, should be taken to indicate that all information in the Service or on any related website has been modified or updated.
              </p>
            </section>

            {/* SECTION 13 - PROHIBITED USES */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 13 - PROHIBITED USES
              </h2>
              <p>
                In addition to other prohibitions as set forth in the Terms of Service, you are prohibited from using the site or its content:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><span className="text-foreground">For any unlawful purpose;</span></li>
                <li><span className="text-foreground">To solicit others to perform or participate in any unlawful acts;</span></li>
                <li><span className="text-foreground">To violate any international, federal, provincial or state regulations, rules, laws, or local ordinances;</span></li>
                <li><span className="text-foreground">To infringe upon or violate our intellectual property rights or the intellectual property rights of others;</span></li>
                <li><span className="text-foreground">To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate based on gender, sexual orientation, religion, ethnicity, race, age, national origin, or disability;</span></li>
                <li><span className="text-foreground">To submit false or misleading information;</span></li>
                <li><span className="text-foreground">To upload or transmit viruses or any other type of malicious code that will or may be used in any way that will affect the functionality or operation of the Service or of any related website, other websites, or the Internet;</span></li>
                <li><span className="text-foreground">To collect or track the personal information of others;</span></li>
                <li><span className="text-foreground">To spam, phish, pharm, pretext, spider, crawl, or scrape;</span></li>
                <li><span className="text-foreground">For any obscene or immoral purpose;</span></li>
                <li><span className="text-foreground">To interfere with or circumvent the security features of the Service or any related website, other websites, or the Internet; or</span></li>
                <li><span className="text-foreground">To use AI tools, bots, automated systems, or similar technologies to scrape, copy, extract data, harvest content, or reproduce designs from our platform without our explicit written permission.</span></li>
              </ul>
              <p>
                We reserve the right to terminate your use of the Service or any related website for violating any of the prohibited uses.
              </p>
            </section>

            {/* SECTION 14 - AGENTS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 14 - AGENTS
              </h2>
              <p>
                If you are acting as an agent, representative, or automated system (including AI agents) accessing this site on behalf of a user or principal:
              </p>
              
              <div className="space-y-6 mt-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    14.1 Agent Identification
                  </h3>
                  <p className="text-muted-foreground">
                    You must clearly identify yourself as an agent, bot, crawler, or automated system through standard technical means (such as User-Agent strings) when interacting with our Service.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    14.2 Access Requirements
                  </h3>
                  <p className="text-muted-foreground">
                    You must strictly comply with all access restrictions, including our robots.txt directives, rate limiting, API policies, and any technical measures designed to protect the performance, security, and integrity of our platform.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    14.3 Compliance
                  </h3>
                  <p className="text-muted-foreground">
                    You represent and warrant that you have the legal authority to bind the principal or user you represent to these Terms of Service. Your actions and data collection must fully comply with all applicable data protection laws, intellectual property rights, and these Terms.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    14.4 Responsibility
                  </h3>
                  <p className="text-muted-foreground">
                    The principal user remains fully responsible and legally liable for any actions, omissions, unauthorized data extraction, or breaches of these Terms caused by their designated agents, bots, or automated systems.
                  </p>
                </div>
              </div>
            </section>

            {/* SECTION 15 - TERMINATION */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 15 - TERMINATION
              </h2>
              <p>
                The obligations and liabilities of the parties incurred prior to the termination date shall survive the termination of this agreement for all purposes.
              </p>
              <p>
                These Terms of Service are effective unless and until terminated by either you or us. You may terminate these Terms of Service at any time by notifying us that you no longer wish to use our Services, or when you cease using our site.
              </p>
              <p>
                If in our sole judgment you fail, or we suspect that you have failed, to comply with any term or provision of these Terms of Service, we also may terminate this agreement at any time without notice and you will remain liable for all amounts due up to and including the date of termination; and/or accordingly may deny you access to our Services (or any part thereof).
              </p>
            </section>

            {/* SECTION 16 - DISCLAIMER OF WARRANTIES */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 16 - DISCLAIMER OF WARRANTIES
              </h2>
              <p>
                We do not guarantee, represent or warrant that your use of our service will be uninterrupted, timely, secure or error-free. We do not warrant that the results that may be obtained from the use of the service will be accurate or reliable.
              </p>
              <p>
                You agree that from time to time we may remove the service for indefinite periods of time or cancel the service at any time, without notice to you.
              </p>
              <p>
                You expressly agree that your use of, or inability to use, the service is at your sole risk. THE SERVICE AND ALL PRODUCTS AND SERVICES DELIVERED TO YOU THROUGH THE SERVICE ARE (EXCEPT AS EXPRESSLY STATED BY US) PROVIDED 'AS IS' AND 'AS AVAILABLE' FOR YOUR USE, WITHOUT ANY REPRESENTATION, WARRANTIES OR CONDITIONS OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ALL IMPLIED WARRANTIES OR CONDITIONS OF MERCHANTABILITY, MERCHANTABLE QUALITY, FITNESS FOR A PARTICULAR PURPOSE, DURABILITY, TITLE, AND NON-INFRINGEMENT.
              </p>
            </section>

            {/* SECTION 17 - LIMITATION OF LIABILITY */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 17 - LIMITATION OF LIABILITY
              </h2>
              <p>
                IN NO CASE SHALL GEMPORIUMALL, OUR DIRECTORS, OFFICERS, EMPLOYEES, AFFILIATES, AGENTS, CONTRACTORS, INTERNS, SUPPLIERS, SERVICE PROVIDERS OR LICENSORS BE LIABLE FOR ANY INJURY, LOSS, CLAIM, OR ANY DIRECT, INDIRECT, INCIDENTAL, PUNITIVE, SPECIAL, OR CONSEQUENTIAL DAMAGES OF ANY KIND, INCLUDING, WITHOUT LIMITATION LOST PROFITS, LOST REVENUE, LOST SAVINGS, LOSS OF DATA, REPLACEMENT COSTS, OR ANY SIMILAR DAMAGES, WHETHER BASED IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY OR OTHERWISE, ARISING FROM YOUR USE OF ANY OF THE SERVICE OR ANY PRODUCTS PROCURED USING THE SERVICE, OR FOR ANY OTHER CLAIM RELATED IN ANY WAY TO YOUR USE OF THE SERVICE OR ANY PRODUCT, INCLUDING, BUT NOT LIMITED TO, ANY ERRORS OR OMISSIONS IN ANY CONTENT, OR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SERVICE OR ANY CONTENT (OR PRODUCT) POSTED, TRANSMITTED, OR OTHERWISE MADE AVAILABLE VIA THE SERVICE, EVEN IF ADVISED OF THEIR POSSIBILITY. BECAUSE SOME STATES OR JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR THE LIMITATION OF LIABILITY FOR CONSEQUENTIAL OR INCIDENTAL DAMAGES, IN SUCH STATES OR JURISDICTIONS, OUR LIABILITY SHALL BE LIMITED TO THE MAXIMUM EXTENT PERMITTED BY LAW.
              </p>
            </section>

            {/* SECTION 18 - INDEMNIFICATION */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 18 - INDEMNIFICATION
              </h2>
              <p>
                You agree to indemnify, defend and hold harmless Gemporiumall and our parent, subsidiaries, affiliates, partners, officers, directors, agents, contractors, licensors, service providers, subcontractors, suppliers, interns and employees, harmless from any claim or demand, including reasonable attorneys' fees, made by any third-party due to or arising out of your breach of these Terms of Service or the documents they incorporate by reference, or your violation of any law or the rights of a third-party. You agree to promptly notify us of any such claims and cooperate fully in the defense of such claims. We reserve the right to assume the exclusive defense and control of any matter otherwise subject to indemnification by you.
              </p>
            </section>

            {/* SECTION 19 - SEVERABILITY */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 19 - SEVERABILITY
              </h2>
              <p>
                In the event that any provision of these Terms of Service is determined to be unlawful, void or unenforceable, such provision shall nonetheless be enforceable to the fullest extent permitted by applicable law, and the unenforceable portion shall be deemed to be severed from these Terms of Service, such determination shall not affect the validity and enforceability of any other remaining provisions.
              </p>
            </section>

            {/* SECTION 20 - WAIVER; ENTIRE AGREEMENT */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 20 - WAIVER; ENTIRE AGREEMENT
              </h2>
              <p>
                The failure of us to exercise or enforce any right or provision of these Terms of Service shall not constitute a waiver of such right or provision.
              </p>
              <p>
                These Terms of Service and any policies or operating rules posted by us on this site or in respect to The Service constitutes the entire agreement and understanding between you and us and govern your use of the Service, superseding any prior or contemporaneous agreements, communications and proposals, whether oral or written, between you and us (including, but not limited to, any prior versions of the Terms of Service).
              </p>
              <p>
                Any ambiguities in the interpretation of these Terms of Service shall not be construed against the drafting party.
              </p>
            </section>

            {/* SECTION 21 - ASSIGNMENT */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 21 - ASSIGNMENT
              </h2>
              <p>
                You may not assign, delegate, or transfer these Terms of Service, or any of your rights or obligations hereunder, without our prior written consent. We may assign, delegate, or transfer these Terms of Service, or any of our rights or obligations hereunder, at any time without notice to you or your consent.
              </p>
            </section>

            {/* SECTION 22 - GOVERNING LAW */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 22 - GOVERNING LAW
              </h2>
              <p>
                These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of the jurisdiction in which Gemporiumall operates, without regard to its conflict of law provisions. Any dispute arising from these Terms of Service shall be resolved exclusively in the competent courts of that jurisdiction.
              </p>
            </section>

            {/* SECTION 23 - HEADINGS */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 23 - HEADINGS
              </h2>
              <p>
                The headings used in this agreement are included for convenience only and will not limit or otherwise affect these Terms.
              </p>
            </section>

            {/* SECTION 24 - CHANGES TO TERMS OF SERVICE */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 24 - CHANGES TO TERMS OF SERVICE
              </h2>
              <p>
                You can review the most current version of the Terms of Service at any time at this page.
              </p>
              <p>
                We reserve the right, at our sole discretion, to update, change or replace any part of these Terms of Service by posting updates and changes to our website. It is your responsibility to check our website periodically for changes. Your continued use of or access to our website or the Service following the posting of any changes to these Terms of Service constitutes acceptance of those changes.
              </p>
            </section>

            {/* SECTION 25 - CONTACT INFORMATION */}
            <section className="space-y-4">
              <h2 className="text-2xl font-serif font-semibold text-foreground border-b border-border/50 pb-2">
                SECTION 25 - CONTACT INFORMATION
              </h2>
              <p>
                Questions about the Terms of Service should be sent to us at <a href="mailto:gemporiumall@gmail.com" className="text-primary hover:underline font-medium">gemporiumall@gmail.com</a>.
              </p>
            </section>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}