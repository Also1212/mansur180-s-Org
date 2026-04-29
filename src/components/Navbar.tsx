/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Heart, Search, User, Menu, X } from "lucide-react";
import { useShop } from "../ShopContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount, wishlist } = useShop();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Collections", path: "/collections" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#1A1A2E] text-white text-[10px] sm:text-[11px] py-1.5 text-center tracking-widest uppercase relative z-50">
        🦋 FREE SHIPPING on orders over $50 | Use code <span className="text-primary font-bold">WINGGLOW10</span> for 10% off
      </div>

      <nav
        className={cn(
          "sticky top-0 z-40 transition-all duration-300 px-6 sm:px-10 py-5 flex items-center justify-between border-b border-white/20",
          isScrolled ? "bg-white/40 backdrop-blur-md shadow-sm py-3" : "bg-white/20 backdrop-blur-sm"
        )}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
              <path d="M12 21C12 21 7 18 4 14C1 10 3 6 7 6C9 6 11 8 12 10C13 8 15 6 17 6C21 6 23 10 20 14C17 18 12 21 12 21Z" fill="#F4C842" opacity="0.8"/>
              <path d="M12 10C12 10 9 7 6 7C3 7 1 10 3 13C5 16 12 21 12 21M12 10C12 10 15 7 18 7C21 7 23 10 21 13C19 16 12 21 12 21" stroke="#2D2D2D" strokeWidth="1.5"/>
            </svg>
          </div>
          <div className="flex flex-col -gap-1">
            <h1 className="font-logo text-2xl font-bold leading-none tracking-tight text-brand-dark">WingGlow</h1>
            <p className="font-accent text-[11px] text-primary leading-none italic -mt-0.5">Wear Your Light</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-all relative group",
                location.pathname === link.path ? "text-primary" : "text-brand-dark/70 hover:text-brand-dark"
              )}
            >
              {link.name}
              <span 
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300",
                  location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button className="text-brand-dark/80 hover:text-primary transition-colors">
            <Search size={20} />
          </button>
          <Link to="/account" className="text-brand-dark/80 hover:text-primary transition-colors hidden sm:block">
            <User size={20} />
          </Link>
          <Link to="/wishlist" className="relative text-brand-dark/80 hover:text-primary transition-colors">
            <Heart size={20} fill={wishlist.length > 0 ? "#E53E3E" : "none"} stroke={wishlist.length > 0 ? "#E53E3E" : "currentColor"} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-error text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative text-brand-dark/80 hover:text-primary transition-colors">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-brand-dark text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          <button 
            className="md:hidden text-brand-dark/80"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-bg flex flex-col p-8"
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-white rounded-full shadow-sm">
                <X size={24} className="text-brand-dark" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 items-center flex-1 justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif font-medium text-brand-dark hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="pt-8 border-t border-brand-dark/10 flex flex-col items-center gap-4">
              <Link to="/account" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 text-brand-dark">
                <User size={20} /> Account
              </Link>
              <p className="text-xs text-brand-dark/50 italic font-accent text-lg">Wear Your Light</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
