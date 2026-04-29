/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Star, Heart, ShoppingBag, Truck, RotateCcw, ShieldCheck, ChevronRight, Minus, Plus, Share2, Ruler } from "lucide-react";
import { PRODUCTS } from "../constants";
import { useShop } from "../ShopContext";
import ProductCard from "../components/ProductCard";
import { cn } from "../lib/utils";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  
  const product = PRODUCTS.find((p) => p.id === id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0].name || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");

  // In real app, these would come from related products or categories
  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.id !== id && p.category === product?.category).slice(0, 4);
  }, [id, product]);

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-40 text-center space-y-8">
        <h2 className="text-4xl font-serif text-brand-dark">Butterfly Not Found 🦋</h2>
        <p className="text-brand-dark/50">The piece you're looking for might have flown away.</p>
        <Link to="/shop" className="btn-primary inline-flex">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    // Add success toast or animation here
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-8"
    >
      <div className="container mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-brand-dark/40 mb-12 uppercase tracking-widest">
           <Link to="/" className="hover:text-primary transition-colors">Home</Link>
           <span>/</span>
           <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
           <span>/</span>
           <span className="text-brand-dark">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT SIDE - GALLERY */}
          <div className="space-y-4">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-gray-100 relative group">
               <motion.img 
                 key={selectedImage}
                 initial={{ opacity: 0.8, scale: 1.05 }}
                 animate={{ opacity: 1, scale: 1 }}
                 src={product.images[selectedImage]} 
                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 cursor-zoom-in"
                 alt={product.name}
                 referrerPolicy="no-referrer"
               />
               <button 
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  "absolute top-6 right-6 p-4 rounded-full backdrop-blur-md transition-all shadow-lg z-10",
                  isInWishlist(product.id) ? "bg-error text-white" : "bg-white/80 text-brand-dark"
                )}
               >
                 <Heart size={24} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
               </button>
               <div className="absolute bottom-6 left-6 bg-brand-dark/50 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] text-white font-bold tracking-widest">
                  {selectedImage + 1} / {product.images.length}
               </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      "shrink-0 w-24 aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all p-0.5",
                      selectedImage === i ? "border-primary scale-105" : "border-transparent opacity-60"
                    )}
                  >
                    <img src={img} className="w-full h-full object-cover rounded-lg" alt={`${product.name} view ${i+1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE - INFO */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                 <span className="bg-primary/20 text-brand-dark px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Verified Quality</span>
                 {product.badge && (
                   <span className="bg-brand-dark text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">{product.badge}</span>
                 )}
              </div>

              <h1 className="text-4xl md:text-5xl font-serif text-brand-dark leading-tight">{product.name}</h1>
              
              <div className="flex items-center gap-4">
                 <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />)}
                 </div>
                 <span className="text-sm font-medium text-brand-dark/40">{product.reviews} Customer Reviews</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-brand-dark">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                )}
                {product.originalPrice && (
                  <span className="bg-error/10 text-error px-2 py-0.5 rounded-md text-xs font-bold">
                    SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>
              
              <p className="text-brand-dark/70 leading-relaxed max-w-xl">
                 {product.description}
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-brand-dark/5">
              {/* Color Selector */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                   <span className="font-bold text-brand-dark uppercase tracking-widest">Color: <span className="font-medium text-brand-dark/60">{selectedColor}</span></span>
                </div>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        "w-10 h-10 rounded-full p-1 border-2 transition-all",
                        selectedColor === color.name ? "border-primary scale-110" : "border-transparent"
                      )}
                      title={color.name}
                    >
                      <div className="w-full h-full rounded-full border border-black/5 shadow-inner" style={{ backgroundColor: color.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                   <span className="font-bold text-brand-dark uppercase tracking-widest">Size: <span className="font-medium text-brand-dark/60">{selectedSize}</span></span>
                   <button className="text-primary font-bold flex items-center gap-1 text-xs hover:underline">
                      <Ruler size={14} /> Size Guide
                   </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-w-14 px-4 py-3 rounded-lg border-2 text-sm font-bold transition-all",
                        selectedSize === size ? "bg-brand-dark border-brand-dark text-white" : "bg-white border-gray-100 text-brand-dark hover:border-primary"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <span className="font-bold text-brand-dark text-sm uppercase tracking-widest">Quantity</span>
                <div className="flex items-center gap-6">
                  <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="p-2 hover:bg-white rounded-lg transition-colors text-brand-dark"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)}
                      className="p-2 hover:bg-white rounded-lg transition-colors text-brand-dark"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <p className="text-xs text-brand-accent font-bold animate-pulse">✨ Only 3 items left in stock!</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4 pt-6">
                <button 
                  onClick={handleAddToCart}
                  className="btn-primary w-full py-5 text-xl font-bold bg-primary shadow-xl hover:shadow-primary/30"
                >
                  <ShoppingBag className="mr-2" /> Add to Cart
                </button>
                <button className="btn-secondary w-full py-5 text-xl font-bold border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white">
                  Buy It Now ⚡
                </button>
              </div>

              {/* Share */}
              <button className="flex items-center gap-2 text-sm text-brand-dark/40 hover:text-brand-dark transition-colors pt-2">
                 <Share2 size={16} /> Share this design
              </button>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-10 border-t border-brand-dark/5">
                 {[
                   { icon: Truck, label: "Fast US Shipping" },
                   { icon: RotateCcw, label: "30-Day Returns" },
                   { icon: ShieldCheck, label: "Secure Payments" },
                 ].map((badge, i) => (
                   <div key={i} className="flex flex-col items-center text-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                         <badge.icon size={20} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/60 leading-tight">{badge.label}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS ACCORDION */}
        <div className="mt-24 max-w-4xl mx-auto space-y-4">
           {["Description", "Material & Care", "Shipping", "Reviews"].map(tab => (
             <div key={tab} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => setActiveTab(tab)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left group"
                >
                  <span className={cn("font-serif text-xl font-bold", activeTab === tab ? "text-primary" : "text-brand-dark")}>{tab}</span>
                  <ChevronRight size={24} className={cn("transition-transform duration-300", activeTab === tab ? "rotate-90 text-primary" : "text-gray-300")} />
                </button>
                <AnimatePresence>
                  {activeTab === tab && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-8 text-brand-dark/70 leading-relaxed prose prose-lavender"
                    >
                      {tab === "Description" && (
                        <div className="space-y-4">
                           <p>{product.description}</p>
                           <ul className="list-disc pl-5 space-y-2">
                              <li>Premium quality combed and ring-spun cotton</li>
                              <li>Ethically sourced and printed in the USA</li>
                              <li>Aesthetic watercolor designs exclusive to WingGlow</li>
                              <li>Supportive fit for all body types</li>
                           </ul>
                        </div>
                      )}
                      {tab === "Material & Care" && (
                        <div className="space-y-4">
                           <p><strong>Fabric:</strong> 100% Cotton (Heather colors contain polyester)</p>
                           <p><strong>Care:</strong> Machine wash cold, inside-out, gentle cycle with mild detergent and similar colors. Use non-chlorine bleach, only when necessary. No fabric softeners. Tumble dry low, or hang-dry for longest life. Cool iron inside-out if necessary. Do not iron decoration.</p>
                        </div>
                      )}
                      {tab === "Shipping" && (
                        <div className="space-y-4">
                           <p>Standard US shipping: 3-7 business days.</p>
                           <p>Express shipping: 2-3 business days.</p>
                           <p>All items are printed on demand to reduce waste. You'll receive a tracking number as soon as your order flows out of our studio!</p>
                        </div>
                      )}
                      {tab === "Reviews" && (
                        <div className="space-y-8">
                           <div className="flex flex-col items-center p-8 bg-brand-bg rounded-xl space-y-4">
                              <p className="text-4xl font-serif font-bold text-brand-dark">{product.rating}</p>
                              <div className="flex text-primary">
                                 {[...Array(5)].map((_, i) => <Star key={i} size={24} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />)}
                              </div>
                              <p className="text-sm font-medium text-brand-dark/60">Based on {product.reviews} reviews</p>
                              <button className="btn-secondary py-2 px-6 text-sm mt-4">Write a Review</button>
                           </div>
                           {/* Simulated reviews list */}
                           <div className="space-y-6 divide-y divide-gray-100">
                              {[1, 2].map(r => (
                                <div key={r} className="pt-6 space-y-3">
                                   <div className="flex justify-between items-start">
                                      <div className="flex items-center gap-3">
                                         <div className="w-10 h-10 rounded-full bg-secondary/20 border border-secondary/30" />
                                         <div>
                                            <p className="font-bold text-sm">Verified Butterfly</p>
                                            <div className="flex text-primary">
                                               {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                                            </div>
                                         </div>
                                      </div>
                                      <span className="text-[10px] text-gray-400 font-bold uppercase">2 weeks ago</span>
                                   </div>
                                   <h4 className="font-bold text-brand-dark">Absolutely stunning!</h4>
                                   <p className="text-sm text-brand-dark/70">The print is so high quality and the fit is perfect. I feel so much lighter when I wear this. Worth every penny!</p>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
           ))}
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-32 space-y-12">
             <div className="text-center space-y-4">
                <h2 className="text-4xl font-serif text-brand-dark">You May Also Like</h2>
                <p className="text-brand-dark/50 italic font-accent text-2xl">Complete your transformation</p>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {relatedProducts.map(p => (
                 <ProductCard key={p.id} product={p} />
               ))}
             </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductDetails;
