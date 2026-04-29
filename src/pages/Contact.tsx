/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, MessageCircle, Phone, MapPin, Send, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

const Contact = () => {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    setTimeout(() => setFormState("sent"), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-12"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center space-y-4">
             <h1 className="text-5xl md:text-6xl font-serif text-brand-dark">Reach Out to <span className="text-primary italic">WingGlow</span></h1>
             <p className="text-xl text-brand-dark/50 italic font-accent max-w-xl mx-auto text-2xl">We love hearing your stories of transformation. How can we help?</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-xl border border-gray-50 space-y-10">
               {formState === "sent" ? (
                 <motion.div 
                   initial={{ scale: 0.8, opacity: 0 }} 
                   animate={{ scale: 1, opacity: 1 }} 
                   className="text-center space-y-6 pt-10 pb-10"
                 >
                    <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto">
                       <CheckCircle2 size={48} />
                    </div>
                    <div className="space-y-4">
                       <h3 className="text-3xl font-serif font-bold text-brand-dark">Message Sent!</h3>
                       <p className="text-brand-dark/60">Thank you for flying with us. Our team will get back to you within 24 hours.</p>
                       <button onClick={() => setFormState("idle")} className="text-primary font-bold hover:underline">Send another message</button>
                    </div>
                 </motion.div>
               ) : (
                 <>
                   <div className="space-y-2">
                      <h2 className="text-2xl font-serif font-bold text-brand-dark">Send a Message</h2>
                      <p className="text-sm text-brand-dark/40 font-medium">Fields marked with * are required.</p>
                   </div>
                   <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Full Name *</label>
                           <input type="text" required placeholder="Elara Wingflow" className="w-full bg-gray-50 border-none p-4 rounded-2xl outline-none focus:ring-1 focus:ring-primary" />
                         </div>
                         <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Email Address *</label>
                           <input type="email" required placeholder="name@email.com" className="w-full bg-gray-50 border-none p-4 rounded-2xl outline-none focus:ring-1 focus:ring-primary" />
                         </div>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Order Number (Optional)</label>
                         <input type="text" placeholder="#WG-00000" className="w-full bg-gray-50 border-none p-4 rounded-2xl outline-none focus:ring-1 focus:ring-primary" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Your Message *</label>
                         <textarea required rows={5} placeholder="How can we help you fly?" className="w-full bg-gray-50 border-none p-4 rounded-2xl outline-none focus:ring-1 focus:ring-primary resize-none"></textarea>
                      </div>
                      <button 
                        type="submit" 
                        disabled={formState === "sending"}
                        className="btn-primary w-full py-5 text-xl font-bold shadow-primary/20"
                      >
                         {formState === "sending" ? "Sending..." : "Send Message"} <Send size={20} className="ml-2" />
                      </button>
                   </form>
                 </>
               )}
            </div>

            {/* Contact Info */}
            <div className="space-y-12">
               <div className="space-y-8">
                  <h2 className="text-3xl font-serif font-bold text-brand-dark">Get in Touch</h2>
                  <div className="space-y-6">
                    {[
                      { icon: Mail, label: "Customer Support", value: "hello@wingglow.store", color: "text-primary" },
                      { icon: Phone, label: "Business Phone", value: "(512) 555-0199", color: "text-brand-accent" },
                      { icon: MapPin, label: "Studio Address", value: "123 Transformation Way, Austin, TX 78701", color: "text-secondary" },
                      { icon: MessageCircle, label: "Live Chat", value: "Available Mon-Fri, 9am - 5pm CST", color: "text-success" },
                    ].map((item, i) => (
                      <motion.div 
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-6 group"
                      >
                         <div className={cn("w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center transition-transform group-hover:scale-110", item.color)}>
                            <item.icon size={24} />
                         </div>
                         <div className="space-y-1 pt-1">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 leading-none">{item.label}</p>
                            <p className="font-bold text-brand-dark">{item.value}</p>
                         </div>
                      </motion.div>
                    ))}
                  </div>
               </div>

               <div className="bg-brand-dark text-white p-10 rounded-[3rem] space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-16 -mt-16" />
                  <h3 className="text-2xl font-serif font-bold">Frequently Asked</h3>
                  <div className="space-y-4">
                     {[
                       "How long does shipping take?",
                       "Can I return my order if it doesn't fit?",
                       "How do I track my butterfly wings?"
                     ].map((q, i) => (
                       <a key={i} href="#" className="flex justify-between items-center text-sm font-medium hover:text-primary transition-colors py-2 border-b border-white/10 last:border-0 group">
                          {q} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                       </a>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
