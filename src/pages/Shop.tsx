/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Filter, Grid2X2, Grid3X3, List, ChevronDown, X, SlidersHorizontal, Search as SearchIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../constants";
import ProductCard from "../components/ProductCard";
import { cn } from "../lib/utils";

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<number[]>([0, 100]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("Featured");
  const [viewType, setViewType] = useState<"grid4" | "grid2" | "list">("grid4");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL", "ONE SIZE"];
  const colors = [
    { name: "Cream", hex: "#FDF8F0" },
    { name: "Lavender", hex: "#E6E6FA" },
    { name: "Sage", hex: "#B2AC88" },
    { name: "Purple", hex: "#9B84B2" },
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#FFFFFF" }
  ];

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
      const sizeMatch = selectedSizes.length === 0 || p.sizes.some(s => selectedSizes.includes(s));
      const colorMatch = selectedColors.length === 0 || p.colors.some(c => selectedColors.includes(c.name));
      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && priceMatch && sizeMatch && colorMatch && searchMatch;
    });

    if (sortBy === "Price Low-High") result.sort((a, b) => a.price - b.price);
    if (sortBy === "Price High-Low") result.sort((a, b) => b.price - a.price);
    if (sortBy === "Best Selling") result.sort((a, b) => b.rating - a.rating);
    if (sortBy === "Newest") result.sort((a, b) => (a.badge === "NEW" ? -1 : 1));

    return result;
  }, [activeCategory, priceRange, selectedSizes, selectedColors, sortBy, searchQuery]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);
  };

  const clearAllFilters = () => {
    setActiveCategory("All");
    setPriceRange([0, 100]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy("Featured");
    setSearchQuery("");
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
        <nav className="flex items-center gap-2 text-xs font-medium text-brand-dark/40 mb-8 uppercase tracking-widest">
           <a href="/" className="hover:text-primary transition-colors">Home</a>
           <span>/</span>
           <span className="text-brand-dark">Shop All</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 space-y-10 shrink-0">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
                <SlidersHorizontal size={20} className="text-primary" /> Filters
              </h2>
              {(activeCategory !== "All" || selectedSizes.length > 0 || selectedColors.length > 0 || searchQuery) && (
                <button 
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-error hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="space-y-8">
              {/* Search */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-dark/60">Search</h3>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Find something..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white px-4 py-2 rounded-lg border border-gray-100 text-sm focus:ring-1 focus:ring-primary outline-none"
                  />
                  <SearchIcon size={16} className="absolute right-3 top-2.5 text-gray-300" />
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-dark/60">Category</h3>
                <div className="flex flex-col gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "text-left text-sm py-1 transition-all hover:translate-x-1",
                        activeCategory === cat ? "text-primary font-bold" : "text-brand-dark/70"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-dark/60">Price Range</h3>
                <div className="space-y-2">
                   <div className="flex justify-between text-xs font-bold text-brand-dark/60">
                      <span>$0</span>
                      <span>${priceRange[1]}</span>
                   </div>
                   <input 
                     type="range" 
                     min="0" 
                     max="100" 
                     value={priceRange[1]}
                     onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                     className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                   />
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-dark/60">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={cn(
                        "text-xs font-bold py-2 rounded border transition-all",
                        selectedSizes.includes(size) ? "bg-brand-dark text-white border-brand-dark" : "bg-white text-brand-dark border-gray-100 hover:border-primary"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-dark/60">Color</h3>
                <div className="flex flex-wrap gap-3">
                  {colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => toggleColor(color.name)}
                      className={cn(
                        "w-7 h-7 rounded-full border-2 transition-all p-0.5",
                        selectedColors.includes(color.name) ? "border-primary scale-110" : "border-transparent"
                      )}
                      title={color.name}
                    >
                      <div className="w-full h-full rounded-full ring-1 ring-black/5" style={{ backgroundColor: color.hex }} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter Side Panel */}
            <div className="bg-secondary/20 p-6 rounded-2xl mt-12 space-y-4">
               <h4 className="font-serif text-lg font-bold">10% Off Glow Up</h4>
               <p className="text-[10px] text-brand-dark/70">Join our newsletter and get a sweet discount on your first order.</p>
               <Link to="/" className="text-xs font-bold text-brand-dark border-b border-brand-dark">Sign Me Up →</Link>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-grow space-y-8">
            {/* Top Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm">
                Showing <span className="font-bold text-brand-dark">{filteredProducts.length}</span> of {PRODUCTS.length} products
              </div>
              
              <div className="flex items-center gap-4">
                {/* View Toggles */}
                <div className="hidden md:flex items-center gap-1 bg-gray-50 p-1 rounded-lg">
                   <button 
                     onClick={() => setViewType("grid4")}
                     className={cn("p-1.5 rounded", viewType === "grid4" ? "bg-white shadow-sm text-primary" : "text-gray-400 hover:text-brand-dark")}
                   >
                     <Grid3X3 size={18} />
                   </button>
                   <button 
                     onClick={() => setViewType("grid2")}
                     className={cn("p-1.5 rounded", viewType === "grid2" ? "bg-white shadow-sm text-primary" : "text-gray-400 hover:text-brand-dark")}
                   >
                     <Grid2X2 size={18} />
                   </button>
                   <button 
                     onClick={() => setViewType("list")}
                     className={cn("p-1.5 rounded", viewType === "list" ? "bg-white shadow-sm text-primary" : "text-gray-400 hover:text-brand-dark")}
                   >
                     <List size={18} />
                   </button>
                </div>

                <div className="relative group">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-gray-50 border-none text-sm font-bold text-brand-dark pr-10 pl-4 py-2 rounded-lg outline-none cursor-pointer appearance-none"
                  >
                    {["Featured", "Price Low-High", "Price High-Low", "Newest", "Best Selling"].map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                </div>

                <button 
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden p-2.5 bg-primary text-brand-dark rounded-lg"
                >
                  <Filter size={20} />
                </button>
              </div>
            </div>

            {/* Active Filters */}
            <div className="flex flex-wrap gap-2">
               {activeCategory !== "All" && (
                 <span className="flex items-center gap-2 bg-brand-bg px-3 py-1.5 rounded-full text-[10px] font-bold text-brand-dark border border-primary/20">
                    Category: {activeCategory} <X size={12} className="cursor-pointer" onClick={() => setActiveCategory("All")} />
                 </span>
               )}
               {selectedSizes.map(s => (
                 <span key={s} className="flex items-center gap-2 bg-brand-bg px-3 py-1.5 rounded-full text-[10px] font-bold text-brand-dark border border-primary/20">
                    Size: {s} <X size={12} className="cursor-pointer" onClick={() => toggleSize(s)} />
                 </span>
               ))}
               {selectedColors.map(c => (
                 <span key={c} className="flex items-center gap-2 bg-brand-bg px-3 py-1.5 rounded-full text-[10px] font-bold text-brand-dark border border-primary/20">
                    Color: {c} <X size={12} className="cursor-pointer" onClick={() => toggleColor(c)} />
                 </span>
               ))}
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className={cn(
                "grid gap-x-8 gap-y-12",
                viewType === "grid4" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : 
                viewType === "grid2" ? "grid-cols-1 sm:grid-cols-2" : 
                "grid-cols-1"
              )}>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white py-20 px-6 rounded-[2rem] border border-dashed border-gray-200 text-center space-y-6">
                 <div className="text-6xl text-gray-200">🦋</div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-serif font-bold text-brand-dark">No pieces found</h3>
                    <p className="text-brand-dark/50 max-w-sm mx-auto">We couldn't find anything matching your exact filters. Try broadening your search or clear all filters.</p>
                 </div>
                 <button onClick={clearAllFilters} className="btn-primary inline-flex">
                   Clear All Filters
                 </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {showMobileFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/50 lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-[85%] bg-brand-bg p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl font-bold">Filters</h2>
                <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-white rounded-full">
                   <X size={20} className="text-brand-dark" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-10 no-scrollbar pb-10">
                 {/* Re-use desktop filter UI logic but simplified for mobile if needed */}
                 {/* Simplified example of one filter set for mobile in the drawer */}
                 <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-dark/60">Category</h3>
                    <div className="grid grid-cols-2 gap-2">
                       {categories.map(cat => (
                         <button 
                           key={cat} 
                           onClick={() => setActiveCategory(cat)}
                           className={cn("text-xs font-bold py-3 px-4 rounded-xl transition-all", activeCategory === cat ? "bg-primary text-brand-dark" : "bg-white text-gray-500")}
                         >
                           {cat}
                         </button>
                       ))}
                    </div>
                 </div>
                 
                 {/* Add more filter sections here ... */}
              </div>

              <button 
                onClick={() => setShowMobileFilters(false)}
                className="btn-primary w-full py-4 mt-4"
              >
                Show Results ({filteredProducts.length})
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Shop;
