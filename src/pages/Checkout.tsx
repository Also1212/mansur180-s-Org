/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useShop } from "../ShopContext";
import { ChevronRight, ArrowLeft, ShieldCheck, Mail, MapPin, Truck, CreditCard, CheckCircle2, RotateCcw } from "lucide-react";
import { cn } from "../lib/utils";
import { COUNTRIES } from "../constants";

const steps = ["Information", "Shipping", "Payment"];

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const navigate = useNavigate();

  const shippingCost = cartTotal >= 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const grandTotal = cartTotal + shippingCost + tax;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < steps.length - 1) {
      setCurrentStep(s => s + 1);
      window.scrollTo(0, 0);
    } else {
      processOrder();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1);
    } else {
      navigate("/cart");
    }
  };

  const processOrder = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      clearCart();
    }, 2500);
  };

  if (isCompleted) {
    return (
      <div className="container mx-auto px-6 py-40 flex flex-col items-center text-center space-y-8">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: "spring", damping: 10 }}
           className="w-24 h-24 bg-success/10 text-success rounded-full flex items-center justify-center"
        >
          <CheckCircle2 size={60} />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-serif text-brand-dark">Order Confirmed!</h1>
          <p className="text-xl text-brand-dark/60 font-accent">Thank you for letting us be part of your transformation.</p>
          <p className="text-sm text-brand-dark/40">You'll receive a confirmation email shortly with your order details and tracking link.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl max-w-sm w-full space-y-4">
           <div className="flex justify-between items-center text-sm">
             <span className="font-medium text-brand-dark/60">Order Number</span>
             <span className="font-bold text-brand-dark font-mono">#WG-98421</span>
           </div>
           <div className="flex justify-between items-center text-sm">
             <span className="font-medium text-brand-dark/60">Shipping Status</span>
             <span className="px-3 py-1 bg-primary/20 text-brand-dark rounded-full text-[10px] font-bold uppercase">Processing</span>
           </div>
        </div>
        <Link to="/shop" className="btn-primary inline-flex px-12">
           Keep Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-12 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* LEFT COLUMN - FORMS */}
          <div className="space-y-12">
            {/* Minimal Logo */}
            <Link to="/" className="inline-flex items-center gap-2 mb-8">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary"><path d="M12 19c-1-1-6-1-6-7s4-7 6-7c2 0 6 1 6 7s-5 6-6 7Z" /></svg>
              <span className="font-logo text-2xl font-bold tracking-tight text-brand-dark">WingGlow</span>
            </Link>

            {/* Stepper */}
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-brand-dark/30">
               {steps.map((step, i) => (
                 <React.Fragment key={step}>
                   <span className={cn(
                     "transition-colors",
                     currentStep === i ? "text-primary" : 
                     currentStep > i ? "text-brand-dark" : ""
                   )}>
                     {step}
                   </span>
                   {i < steps.length - 1 && <ChevronRight size={14} />}
                 </React.Fragment>
               ))}
            </div>

            <form onSubmit={handleNext} className="space-y-12">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="step0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-serif font-bold text-brand-dark">Contact Information</h2>
                        <span className="text-xs text-brand-dark/40">Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link></span>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Email Address</label>
                         <input type="email" required placeholder="name@email.com" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                         <div className="flex items-center gap-2 mt-2 ml-1">
                            <input type="checkbox" id="newsletter" className="accent-primary" />
                            <label htmlFor="newsletter" className="text-xs text-brand-dark/60 font-medium">Keep me updated with stories & offers</label>
                         </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h2 className="text-2xl font-serif font-bold text-brand-dark">Shipping Address</h2>
                      <div className="grid grid-cols-2 gap-4">
                         <input type="text" required placeholder="First Name" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                         <input type="text" required placeholder="Last Name" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                      </div>
                      <input type="text" required placeholder="Address" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                      <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                      <div className="grid grid-cols-3 gap-4">
                         <input type="text" required placeholder="City" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                         <input type="text" required placeholder="State" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                         <input type="text" required placeholder="ZIP Code" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                      </div>
                      <select required defaultValue="United States" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary appearance-none">
                         {COUNTRIES.map(country => (
                           <option key={country} value={country}>{country}</option>
                         ))}
                      </select>
                      <input type="tel" required placeholder="Phone" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-10"
                  >
                    <div className="bg-gray-50 rounded-2xl p-6 space-y-4 border border-gray-100">
                       <div className="flex justify-between items-center text-sm">
                          <span className="text-brand-dark/40 font-medium whitespace-nowrap">Contact:</span>
                          <span className="text-brand-dark truncate ml-4 font-bold">user@example.com</span>
                          <button onClick={() => setCurrentStep(0)} className="text-primary text-xs font-bold hover:underline ml-4">Change</button>
                       </div>
                       <div className="h-px bg-gray-200" />
                       <div className="flex justify-between items-center text-sm">
                          <span className="text-brand-dark/40 font-medium whitespace-nowrap">Ship to:</span>
                          <span className="text-brand-dark truncate ml-4 font-bold">123 Flow St, Austin TX 78701</span>
                          <button onClick={() => setCurrentStep(0)} className="text-primary text-xs font-bold hover:underline ml-4">Change</button>
                       </div>
                    </div>

                    <div className="space-y-6">
                      <h2 className="text-2xl font-serif font-bold text-brand-dark">Shipping Method</h2>
                      <div className="space-y-3">
                         {[
                           { name: "Standard", time: "5-7 business days", price: shippingCost === 0 ? "FREE" : "$5.99" },
                           { name: "Express", time: "2-3 business days", price: "$12.99" },
                           { name: "Overnight", time: "Next business day", price: "$24.99" }
                         ].map((m, i) => (
                           <label key={m.name} className="flex items-center justify-between p-6 bg-white border-2 border-gray-100 rounded-2xl cursor-pointer hover:border-primary transition-all group has-[:checked]:border-brand-dark animate-reveal" style={{ animationDelay: `${i*100}ms` }}>
                              <div className="flex items-center gap-4">
                                 <input type="radio" name="shipping" defaultChecked={i===0} className="w-5 h-5 accent-brand-dark" />
                                 <div className="space-y-1">
                                    <p className="font-bold text-brand-dark">{m.name}</p>
                                    <p className="text-[10px] text-brand-dark/40 font-bold uppercase tracking-widest">{m.time}</p>
                                 </div>
                              </div>
                              <span className="font-bold text-brand-dark">{m.price}</span>
                           </label>
                         ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-10"
                  >
                    <div className="bg-gray-50 rounded-2xl p-6 space-y-4 border border-gray-100 text-sm">
                       <div className="flex justify-between items-center overflow-hidden">
                          <span className="text-brand-dark/40 font-medium whitespace-nowrap">Shipping:</span>
                          <span className="text-brand-dark truncate ml-4 font-bold">Standard Delivery (5-7 days)</span>
                          <button onClick={() => setCurrentStep(1)} className="text-primary text-xs font-bold hover:underline ml-4">Change</button>
                       </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                         <h2 className="text-2xl font-serif font-bold text-brand-dark">Payment Method</h2>
                         <ShieldCheck className="text-success" />
                      </div>
                      <div className="bg-brand-dark text-white p-8 rounded-[2rem] space-y-8 shadow-2xl relative overflow-hidden">
                         {/* Card Design */}
                         <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20" />
                         <div className="flex justify-between items-start">
                            <div className="space-y-1">
                               <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Card Holder</p>
                               <p className="text-sm font-medium tracking-wide">ELARA WINGFLOW</p>
                            </div>
                            <CreditCard size={32} className="opacity-40" />
                         </div>
                         <div className="space-y-1 text-center py-4">
                            <p className="text-lg font-mono tracking-[0.25em]">••••  ••••  ••••  4242</p>
                         </div>
                         <div className="flex justify-between text-[10px] font-bold opacity-40 tracking-widest uppercase">
                            <span>Expires: 12/28</span>
                            <span>CVV: •••</span>
                         </div>
                      </div>

                      <div className="space-y-4">
                         <div className="space-y-2">
                           <input type="text" required placeholder="Card number" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                            <input type="text" required placeholder="MM / YY" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                            <input type="text" required placeholder="CVC" className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
                         </div>
                         <div className="flex items-center gap-2 pt-2 text-xs text-brand-dark/40">
                            <ShieldCheck size={14} className="text-success" /> 
                            <span>Transactions are encrypted with 256-bit SSL technology</span>
                         </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between pt-12 border-t border-gray-50">
                 <button 
                   type="button"
                   onClick={handleBack}
                   className="flex items-center text-sm font-bold text-brand-dark hover:text-primary transition-colors gap-2"
                 >
                   <ArrowLeft size={16} /> {currentStep === 0 ? "Return to cart" : "Back"}
                 </button>
                 <button 
                  type={currentStep === steps.length - 1 ? "button" : "submit"}
                  onClick={currentStep === steps.length - 1 ? processOrder : undefined}
                  disabled={isProcessing}
                  className="btn-primary px-12 py-4 relative"
                 >
                   {isProcessing ? (
                     <div className="flex items-center gap-2">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: "linear" }}><RotateCcw size={18} /></motion.div>
                        Processing...
                     </div>
                   ) : (
                     currentStep === steps.length - 1 ? `Pay $${grandTotal.toFixed(2)}` : "Continue"
                   )}
                 </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN - SUMMARY */}
          <aside className="bg-gray-50/50 lg:p-12 p-6 rounded-[3rem] space-y-10 lg:sticky lg:top-12 border border-gray-100">
             <h2 className="font-serif text-2xl font-bold text-brand-dark">In Your Cocoon <span className="text-primary italic">({cart.length})</span></h2>
             
             <div className="space-y-6 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
                {cart.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center animate-reveal" style={{ animationDelay: `${i*50}ms` }}>
                     <div className="relative">
                        <div className="w-16 h-20 bg-white rounded-xl overflow-hidden border border-gray-200">
                           <img src={item.images[0]} className="w-full h-full object-cover" alt={item.name} />
                        </div>
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-brand-dark text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-gray-50">
                           {item.quantity}
                        </span>
                     </div>
                     <div className="flex-1 min-w-0">
                        <p className="font-bold text-brand-dark text-sm truncate">{item.name}</p>
                        <p className="text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest">{item.selectedColor} • {item.selectedSize}</p>
                     </div>
                     <p className="font-bold text-brand-dark text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
             </div>

             <div className="space-y-4 pt-6 mt-6 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm">
                   <span className="font-medium text-brand-dark/50">Subtotal</span>
                   <span className="font-bold text-brand-dark">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                   <span className="font-medium text-brand-dark/50">Shipping</span>
                   <span className={cn("font-bold", shippingCost === 0 ? "text-success" : "text-brand-dark")}>
                      {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
                   </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                   <span className="font-medium text-brand-dark/50">Estimated Tax</span>
                   <span className="font-bold text-brand-dark">${tax.toFixed(2)}</span>
                </div>
                
                <div className="pt-6 mt-6 border-t border-brand-dark/10 flex justify-between items-center">
                   <span className="text-xl font-serif font-bold text-brand-dark">Grand Total</span>
                   <span className="text-3xl font-bold text-brand-dark">
                      ${grandTotal.toFixed(2)}
                   </span>
                </div>
             </div>

             <div className="p-6 bg-primary/10 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <Truck size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Sustainability Note</span>
                </div>
                <p className="text-[10px] text-brand-dark/70 font-medium leading-relaxed">
                  Every WingGlow piece is printed to order to prevent fashion waste. This means your transformation journey is eco-conscious from studio to doorstep.
                </p>
             </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
