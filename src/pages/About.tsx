/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Heart, Sparkles, Sprout, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-12 space-y-32"
    >
      {/* Hero */}
      <section className="container mx-auto px-6">
        <div className="relative h-[60vh] rounded-[3rem] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Nature Glow" 
          />
          <div className="absolute inset-0 bg-brand-dark/40 flex items-center justify-center text-center p-6">
            <div className="max-w-3xl space-y-6">
               <h1 className="text-4xl md:text-7xl font-serif text-white">Our Transformation Journey</h1>
               <p className="text-lg md:text-2xl text-primary font-accent italic">"To create wearable reminders that you are always becoming something beautiful."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative */}
      <section className="container mx-auto px-6 max-w-4xl space-y-12">
        <div className="space-y-6 text-center">
           <span className="text-primary font-bold tracking-widest text-sm uppercase">WingGlow Foundation</span>
           <h2 className="text-4xl md:text-6xl font-serif text-brand-dark">Born from a simple belief</h2>
        </div>
        
        <div className="prose prose-xl prose-lavender mx-auto text-brand-dark/70 space-y-8 text-center leading-relaxed font-light">
           <p>
             WingGlow was born from a simple belief — that every woman is always in the process of becoming. Like a butterfly, your transformation is not a flaw. It is your power.
           </p>
           <p>
             Founded in Austin, Texas, in 2024, our studio began as a passion project focused on capturing the delicate, resilient beauty of butterflies in artistic, watercolor-style prints. We wanted to create more than just fashion; we wanted to create symbols of growth.
           </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-bg py-24">
        <div className="container mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
             <h2 className="text-4xl font-serif text-brand-dark uppercase tracking-tighter">Our Core Values</h2>
             <p className="font-accent text-brand-accent text-2xl">The wings that carry us forward</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { icon: Sparkles, title: "Transformation", desc: "We celebrate every stage of growth, from the cocoon to the first flight. Growth is never linear, but it's always beautiful." },
               { icon: Sprout, title: "Sustainability", desc: "We use print-on-demand technology to eliminate overproduction and minimize our carbon footprint. Fashion should be kind to the Earth." },
               { icon: Heart, title: "Community", desc: "We are more than a shop; we are a family of women supporting women through stories of self-love and resilience." },
             ].map((value, i) => (
               <motion.div 
                 key={value.title}
                 whileHover={{ y: -10 }}
                 className="glass-card p-12 text-center space-y-6 flex flex-col items-center"
               >
                 <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <value.icon size={32} />
                 </div>
                 <h3 className="text-2xl font-serif font-bold text-brand-dark">{value.title}</h3>
                 <p className="text-brand-dark/60 leading-relaxed text-sm">{value.desc}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 pb-24 text-center space-y-12">
         <div className="space-y-6">
            <h2 className="text-5xl font-serif text-brand-dark">Ready to wear your light?</h2>
            <p className="text-xl text-brand-dark/50 italic max-w-2xl mx-auto">Discover the design that resonates with your current chapter of transformation.</p>
         </div>
         <Link to="/shop" className="btn-primary inline-flex py-5 px-16 text-xl">
            Shop All Designs <ArrowRight size={24} />
         </Link>
      </section>
    </motion.div>
  );
};

export default About;
