/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Truck, ShieldCheck, CreditCard, ShoppingCart } from "lucide-react";
import { useShop } from "../ShopContext";
import { PRODUCTS } from "../constants";
import ProductCard from "../components/ProductCard";
import { cn } from "../lib/utils";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useShop();

  const freeShippingThreshold = 50;
  const shippingProgress = Math.min((cartTotal / freeShippingThreshold) * 100, 100);
  const remainingForFreeShipping = Math.max(freeShippingThreshold - cartTotal, 0);

  // Recommendations for upsell
  const recommendations = PRODUCTS.slice(0, 4);

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-6 py-40 text-center space-y-8"
      >
        <div className="flex justify-center">
           <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center text-primary animate-float">
             <ShoppingBag size={40} />
           </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-serif text-brand-dark">Your Cart is Empty 🦋</h2>
          <p className="text-brand-dark/50 max-w-sm mx-auto leading-relaxed">
            Seems like you haven't found your light yet. Explore our collections and find something that speaks to your journey.
          </p>
        </div>
        <Link to="/shop" className="btn-primary inline-flex px-12 py-4">
          Keep Exploring
        </Link>

        <div className="pt-24 space-y-12">
           <h3 className="text-2xl font-serif font-bold text-brand-dark">Featured Designs</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {recommendations.map(p => <ProductCard key={p.id} product={p} />)}
           </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-12"
    >
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-brand-dark mb-12">Your Cart <span className="text-primary italic">({cartCount})</span></h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* CART ITEMS LIST */}
          <div className="lg:col-span-2 space-y-6">
            {/* Free Shipping Progress bar */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4 shadow-sm">
                <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-brand-dark">
                  <span>{remainingForFreeShipping > 0 ? `Add $${remainingForFreeShipping.toFixed(2)} more for FREE shipping!` : "🎉 You've unlocked FREE shipping!"}</span>
                  <span className="text-primary">{Math.round(shippingProgress)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${shippingProgress}%` }}
                     className="h-full bg-primary"
                   />
                </div>
                <p className="text-xs text-brand-dark/40 italic">🦋 Standard US shipping is on us when you spend over $50.</p>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="divide-y divide-gray-100">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="p-6 md:p-8 flex flex-col sm:flex-row gap-6">
                    <div className="w-full sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden shrink-0 border border-gray-50">
                      <img src={item.images[0]} className="w-full h-full object-cover" alt={item.name} />
                    </div>
                    
                    <div className="flex-grow flex flex-col justify-between space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <h3 className="font-serif text-xl font-bold text-brand-dark hover:text-primary transition-colors">
                             <Link to={`/product/${item.id}`}>{item.name}</Link>
                          </h3>
                          <p className="text-sm font-medium text-brand-dark/40 uppercase tracking-widest">
                            Color: {item.selectedColor} • Size: {item.selectedSize}
                          </p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(index)}
                          className="p-2 text-gray-300 hover:text-error transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-1 border border-gray-100 w-fit">
                          <button 
                             onClick={() => updateQuantity(index, item.quantity - 1)}
                             className="p-1.5 hover:bg-white rounded-lg transition-colors text-brand-dark"
                           >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                          <button 
                             onClick={() => updateQuantity(index, item.quantity + 1)}
                             className="p-1.5 hover:bg-white rounded-lg transition-colors text-brand-dark"
                           >
                            <Plus size={16} />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-xs text-brand-dark/40 mb-1">Total</p>
                          <p className="text-xl font-bold text-brand-dark">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>

                      <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline text-left">
                        Save for later
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="space-y-6 lg:sticky lg:top-32">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-8">
              <h2 className="font-serif text-2xl font-bold text-brand-dark border-b border-gray-50 pb-4">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                   <span className="text-brand-dark/60 font-medium">Subtotal</span>
                   <span className="font-bold text-brand-dark">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-brand-dark/60 font-medium">Shipping</span>
                   <span className={cn("font-bold", cartTotal >= freeShippingThreshold ? "text-success" : "text-brand-dark")}>
                      {cartTotal >= freeShippingThreshold ? "FREE" : "$5.99"}
                   </span>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                   <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        placeholder="Discount code" 
                        className="flex-1 bg-gray-50 border-none px-4 py-2 text-sm rounded-lg outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button className="bg-brand-dark text-white px-4 py-2 text-xs font-bold rounded-lg hover:bg-brand-dark/90 transition-all">Apply</button>
                   </div>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-50 flex justify-between items-center">
                   <span className="text-lg font-serif font-bold text-brand-dark">Grand Total</span>
                   <span className="text-2xl font-bold text-brand-dark">
                      ${(cartTotal + (cartTotal >= freeShippingThreshold ? 0 : 5.99)).toFixed(2)}
                   </span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full py-5 text-xl font-bold shadow-primary/20">
                 Proceed to Checkout <ArrowRight className="ml-2" />
              </Link>

              <div className="space-y-4 pt-6">
                 <div className="flex items-center gap-3 text-xs text-brand-dark/40">
                   <ShieldCheck size={16} className="text-success" />
                   <span>Secure & Encrypted Checkout</span>
                 </div>
                 <div className="flex items-center gap-3 text-xs text-brand-dark/40">
                   <Truck size={16} className="text-primary" />
                   <span>Carbon Neutral Delivery</span>
                 </div>
              </div>

              <div className="flex justify-center gap-4 border-t border-gray-50 pt-6 opacity-40">
                 <CreditCard size={24} />
                 <ShoppingCart size={24} />
                 <ShoppingBag size={24} />
              </div>
            </div>

            <Link to="/shop" className="block text-center text-sm font-bold text-brand-dark hover:text-primary transition-colors">
              ← Continue Shopping
            </Link>
          </aside>
        </div>

        {/* UPSELL SECTION */}
        <div className="mt-40 space-y-12">
            <div className="text-center space-y-4">
               <h2 className="text-4xl font-serif text-brand-dark">You Might Also Like</h2>
               <p className="text-brand-dark/50 italic font-accent text-2xl">Complete your vision</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {recommendations.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Cart;
