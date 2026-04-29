/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Star, Quote, Mail, Instagram, ChevronRight, ChevronLeft, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCTS, BLOG_POSTS, TESTIMONIALS } from "../constants";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const bestsellers = PRODUCTS.filter(p => p.badge === "BESTSELLER" || p.rating >= 4.9).slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-24 pb-20"
    >
      {/* SECTION 2 - HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 px-6 sm:px-16 overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-primary/20 to-secondary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1.5 bg-secondary/10 text-brand-dark rounded-full text-[11px] font-bold tracking-[0.2em] uppercase border border-secondary/20">
              New Collection Out Now
            </div>
            
            <h1 className="font-serif text-[60px] md:text-[88px] leading-[1.1] text-brand-dark">
              Wear Your<br />
              <span className="italic text-primary">Light</span>
            </h1>
            
            <p className="text-lg md:text-xl text-brand-dark/70 max-w-lg leading-relaxed font-light">
              Transform. Shine. Fly Free. Butterfly-inspired apparel designed for women embracing their beautiful journey.
            </p>
            
            <div className="flex flex-wrap gap-5 pt-4">
              <Link to="/shop" className="btn-primary px-10 py-4 text-lg font-bold shadow-lg shadow-primary/20">
                Shop Now <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn-secondary px-10 py-4 text-lg font-bold">
                Our Story
              </Link>
            </div>

            <div className="flex items-center gap-3 text-sm text-brand-dark/50 pt-8">
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <span>4.9/5 from 2,847 happy souls</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div className="relative z-20 w-[500px] h-[500px] border border-white/40 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-sm">
                <svg className="w-full h-full p-16 drop-shadow-[0_0_30px_rgba(244,200,66,0.3)]" viewBox="0 0 200 200" fill="none">
                    <path d="M100 160 C120 160 140 140 160 100 C180 60 180 30 160 30 C140 30 120 60 100 100 C80 60 60 30 40 30 C20 30 20 60 40 100 C60 140 80 160 100 160Z" fill="white" fillOpacity="0.4" stroke="#F4C842" strokeWidth="1"/>
                    <circle cx="100" cy="100" r="6" fill="#2D2D2D"/>
                    <path d="M100 92 L100 120" stroke="#2D2D2D" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M100 100 L140 50 M100 100 L60 50" stroke="#C9A9E9" strokeWidth="1" opacity="0.3"/>
                </svg>
            </div>
            
            {/* Floaties */}
            <motion.div 
               animate={{ y: [0, -20, 0] }} 
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-10 right-20 text-primary opacity-40"
            >
               <Star size={32} fill="currentColor" />
            </motion.div>
            <motion.div 
               animate={{ y: [0, 20, 0] }} 
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-20 left-10 text-secondary opacity-30"
            >
               <Star size={44} fill="currentColor" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - TRUST BADGES */}
      <section className="container mx-auto px-6 py-12 border-y border-brand-dark/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: "🚚", title: "Free US Shipping", sub: "Orders over $50" },
            { icon: "♻️", title: "Eco-Friendly", sub: "Sustainable printing" },
            { icon: "🔒", title: "Secure Checkout", sub: "100% encrypted" },
            { icon: "↩️", title: "Easy Returns", sub: "30-day window" },
          ].map((badge, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-1">
              <span className="text-3xl mb-2">{badge.icon}</span>
              <h4 className="font-bold text-brand-dark text-sm">{badge.title}</h4>
              <p className="text-xs text-brand-dark/50">{badge.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4 - FEATURED CATEGORIES */}
      <section className="container mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">Shop by Collection</h2>
          <p className="text-brand-dark/60 italic font-accent text-2xl">Find what resonates with you</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Butterfly Tees", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800", count: "24 Designs", emoji: "🦋" },
            { name: "Glow Hoodies", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800", count: "12 Designs", emoji: "✨" },
            { name: "Tote Bags", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800", count: "8 Designs", emoji: "👜" },
            { name: "Wall Art", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800", count: "15 Designs", emoji: "🖼️" },
          ].map((cat, i) => (
            <Link 
              key={i} 
              to="/shop" 
              className="glass p-4 rounded-xl card-shadow group hover:bg-white/60 transition-all duration-500"
            >
              <div className="bg-white rounded-lg h-40 mb-4 flex items-center justify-center overflow-hidden relative">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="relative z-10 w-16 h-16 bg-brand-bg rounded-full border border-primary/30 flex items-center justify-center text-3xl shadow-sm">
                  {cat.emoji}
                </div>
              </div>
              <h3 className="font-serif font-bold text-lg tracking-wide text-brand-dark">{cat.name}</h3>
              <p className="text-xs text-brand-dark/50 uppercase tracking-widest font-bold">Starting at $18.00</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5 - BESTSELLERS */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6 space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">✨ Bestsellers</h2>
              <p className="text-brand-dark/60">Our most loved pieces, worn and adored by thousands.</p>
            </div>
            <div className="flex gap-4 border-b border-gray-100 pb-2">
              {["All", "T-Shirts", "Hoodies", "Accessories"].map(tab => (
                <button 
                  key={tab} 
                  className={tab === "All" ? "text-primary font-bold border-b-2 border-primary px-4 pb-2" : "text-brand-dark/50 hover:text-brand-dark px-4 pb-2 transition-colors"}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {bestsellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop" className="btn-secondary inline-flex items-center">
              View All Products <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6 - BRAND STORY */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <img 
              src="https://images.unsplash.com/photo-1549492423-400259a2e574?auto=format&fit=crop&q=80&w=1000" 
              className="rounded-3xl shadow-xl w-full aspect-[4/5] object-cover" 
              alt="Aesthetic Studio" 
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border-4 border-primary rounded-3xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
          </div>
          
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-widest text-sm uppercase">Our Story</span>
              <h2 className="text-4xl md:text-6xl font-serif text-brand-dark leading-tight">Born from Transformation</h2>
              <p className="text-lg text-brand-dark/70 leading-relaxed font-light">
                WingGlow was created for every woman who has ever felt like she was still in her cocoon — waiting to bloom. Our butterfly-inspired designs are more than clothing. They are reminders that your transformation is beautiful.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 py-8 border-y border-brand-dark/5">
              <div className="text-center">
                <p className="text-2xl font-bold text-brand-dark">2.8k+</p>
                <p className="text-[10px] uppercase tracking-wider text-brand-dark/50">Happy Customers</p>
              </div>
              <div className="text-center border-x border-brand-dark/5">
                <p className="text-2xl font-bold text-brand-dark">50+</p>
                <p className="text-[10px] uppercase tracking-wider text-brand-dark/50">Original Designs</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-brand-dark">100%</p>
                <p className="text-[10px] uppercase tracking-wider text-brand-dark/50">Eco-Friendly</p>
              </div>
            </div>

            <Link to="/about" className="btn-primary inline-flex">
              Read Our Full Story <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8 - TESTIMONIALS */}
      <section className="bg-secondary/10 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="container mx-auto px-6 space-y-16 relative z-10">
          <div className="text-center space-y-4">
               <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">What Our Customers Say</h2>
               <div className="flex justify-center text-primary">
                 {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
               </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
              <motion.div 
                key={review.id}
                whileHover={{ y: -10 }}
                className="glass-card p-8 space-y-6"
              >
                <Quote size={40} className="text-secondary/40" />
                <p className="text-lg italic text-brand-dark/80 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} className="w-12 h-12 rounded-full ring-2 ring-primary ring-offset-2" alt={review.name} />
                  <div>
                    <h4 className="font-bold text-brand-dark">{review.name}</h4>
                    <p className="text-xs text-brand-dark/50">{review.location} • <span className="text-success font-medium">Verified Purchase</span></p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 - NEWSLETTER */}
      <section className="container mx-auto px-6 py-20">
        <div className="bg-primary rounded-[40px] p-12 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             {[...Array(12)].map((_, i) => (
               <svg key={i} width="80" height="80" viewBox="0 0 24 24" fill="currentColor" style={{ position: 'absolute', top: `${Math.random()*100}%`, left: `${Math.random()*100}%` }}><path d="M12 19c-1-1-6-1-6-7s4-7 6-7c2 0 6 1 6 7s-5 6-6 7Z" /></svg>
             ))}
          </div>
          
          <div className="max-w-3xl mx-auto text-center space-y-8 relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif text-brand-dark">Join the WingGlow Family 🦋</h2>
            <p className="text-xl text-brand-dark/70 leading-relaxed">
              Get 10% off your first order + exclusive designs, new arrivals & transformation stories delivered to your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-full bg-white border-none focus:ring-2 focus:ring-brand-dark outline-none shadow-inner"
              />
              <button className="bg-brand-dark text-white px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg active:scale-95 whitespace-nowrap">
                Claim My 10% Off
              </button>
            </form>
            
            <div className="flex flex-col items-center gap-2">
               <p className="text-xs text-brand-dark/50 uppercase tracking-widest font-bold">Join 12,000+ subscribers</p>
               <p className="text-[10px] text-brand-dark/40">No spam ever. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 - BLOG PREVIEW */}
      <section className="container mx-auto px-6 space-y-12">
        <div className="flex justify-between items-end">
          <h2 className="text-4xl font-serif text-brand-dark">Stories of Transformation</h2>
          <Link to="/blog" className="text-brand-dark font-bold border-b-2 border-primary pb-1 flex items-center gap-1 group">
             Visit Our Blog <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <motion.div key={post.id} whileHover={{ y: -5 }} className="space-y-4 group">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                <img src={post.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={post.title} />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-brand-dark tracking-widest uppercase">
                  {post.category}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-brand-dark/60 text-sm line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-2">
                   <span className="text-[10px] font-bold text-gray-400 uppercase">{post.date} • {post.readTime}</span>
                   <Link to={`/blog/${post.id}`} className="text-brand-dark font-bold text-sm flex items-center gap-1 group/link">
                     Read More <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                   </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 7 - INSTAGRAM FEED */}
      <section className="container mx-auto px-6 border-t border-brand-dark/5 pt-24 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif text-brand-dark">✨ The WingGlow Community</h2>
          <p className="text-brand-dark/60">Tag us <span className="font-bold text-primary">@WingGlow</span> to be featured</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {[
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1529139513055-07f909ef3d5c?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&q=80&w=400"
          ].map((url, i) => (
            <div key={i} className="relative aspect-square group overflow-hidden border-2 border-primary/20 hover:border-primary transition-colors cursor-pointer">
              <img src={url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Instagram" />
              <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white">
                 <div className="flex items-center gap-1"><Heart size={16} fill="white" /> 1.2k</div>
                 <div className="flex items-center gap-1"><Quote size={16} fill="white" /> 45</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
           <a href="#" className="btn-secondary py-3 px-8 text-sm">
             Follow on Instagram @WingGlow
           </a>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
