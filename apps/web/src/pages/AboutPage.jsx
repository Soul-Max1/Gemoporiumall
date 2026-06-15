import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';

export default function AboutPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.7, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { staggerChildren: 0.2 }
  };

  const promises = [
    "Uncompromising quality in every piece",
    "Ethically sourced gemstones and metals",
    "Master craftsmanship with attention to detail",
    "Exceptional customer service and care",
    "Timeless designs that transcend trends"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary py-24 md:py-32 overflow-hidden border-b border-[#D4AF37]/20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#D4AF37] tracking-tight mb-6"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto font-medium"
          >
            Discover the legacy of GEMPORIUMALL, where luxury meets craftsmanship. Our story is woven with elegance and timeless beauty.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-24 space-y-24 md:space-y-32 max-w-7xl">
        
        {/* Our Story Section */}
        <motion.section 
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="order-2 lg:order-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#D4AF37]">Our Story</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed text-lg">
              <p>
                Founded with a passion for exquisite artistry, Gemporiumall began as a vision to bring unparalleled luxury to those who appreciate the finer things in life. Our journey started in the heart of Mumbai, where traditional craftsmanship meets modern elegance.
              </p>
              <p>
                Over the years, we have curated collections that celebrate life's most precious moments. From our humble beginnings to becoming a trusted name in fine jewellery, our dedication to excellence has remained unwavering. Every piece we offer is a testament to our heritage and our commitment to creating beauty that lasts generations.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-2xl transform rotate-3 transition-transform duration-500 hover:rotate-0"></div>
            <img 
              src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/dea401368b20b6b1b07fc9730fe5a68c.png" 
              alt="Elegant silver jewellery collection featuring intricate necklaces and earrings" 
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
          </div>
        </motion.section>

        {/* Our Promise Section */}
        <motion.section 
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl transform -rotate-3 transition-transform duration-500 hover:rotate-0"></div>
            <img 
              src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/5c70c232b90a05208cb4dd5d67caae3b.png" 
              alt="Luxurious gold bangles stacked elegantly" 
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#D4AF37]">Our Promise</h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              When you choose Gemporiumall, you are investing in more than just jewellery. You are acquiring a masterpiece crafted with integrity and passion. We stand behind every creation with our unwavering commitment to excellence.
            </p>
            <motion.ul 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              className="space-y-4"
            >
              {promises.map((promise, index) => (
                <motion.li 
                  key={index}
                  variants={fadeInUp}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium text-lg">{promise}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.section>

        {/* Why Choose Gemporiumall Section */}
        <motion.section 
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="order-2 lg:order-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#D4AF37]">Why Choose Gemporiumall?</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed text-lg">
              <p>
                We believe that true luxury lies in the details. Our artisans possess decades of experience, blending time-honored techniques with contemporary innovation. Each gemstone is meticulously selected for its brilliance, clarity, and character.
              </p>
              <p>
                Beyond our exceptional craftsmanship, we offer a personalized experience tailored to your unique desires. Whether you are seeking a statement piece for a grand occasion or a subtle accent for everyday elegance, our collections are designed to elevate your personal style and celebrate your individuality.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-2xl transform rotate-3 transition-transform duration-500 hover:rotate-0"></div>
            <img 
              src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/b673692d28dfa52be3d4a50cdb99284b.png" 
              alt="Master artisan meticulously crafting fine jewellery" 
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
          </div>
        </motion.section>

        {/* Our Vision Section */}
        <motion.section 
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl transform -rotate-3 transition-transform duration-500 hover:rotate-0"></div>
            <img 
              src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/8d09554ad96479f783e3171cbb0d905d.png" 
              alt="Stunning collection of vibrant gemstone rings" 
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#D4AF37]">Our Vision</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed text-lg">
              <p>
                Our vision is to be the premier destination for fine jewellery, recognized globally for our distinctive designs and uncompromising quality. We strive to continuously innovate while honoring the rich traditions of jewellery making.
              </p>
              <p>
                We aim to inspire confidence and joy in every individual who wears our creations, fostering a community that appreciates the profound beauty and emotional resonance of expertly crafted adornments.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Closing Statement */}
        <motion.section 
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          className="py-12 md:py-20 text-center"
        >
          <Card className="bg-primary border-none shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
            <CardContent className="p-12 md:p-20 relative z-10">
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif font-medium text-[#D4AF37] leading-snug max-w-4xl mx-auto text-balance" style={{letterSpacing: '-0.01em'}}>
                "At Gemporiumall, we don't just sell jewellery — we create pieces that become a part of your story."
              </h3>
            </CardContent>
          </Card>
        </motion.section>

      </div>
    </div>
  );
}