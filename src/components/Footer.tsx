/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, Github as Pinterest } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white/50 pt-20 pb-8 px-6 sm:px-16 space-y-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm relative z-10">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
              <path d="M12 21C12 21 7 18 4 14C1 10 3 6 7 6C9 6 11 8 12 10C13 8 15 6 17 6C21 6 23 10 20 14C17 18 12 21 12 21Z" fill="#F4C842" opacity="0.8"/>
              <path d="M12 10C12 10 9 7 6 7C3 7 1 10 3 13C5 16 12 21 12 21M12 10C12 10 15 7 18 7C21 7 23 10 21 13C19 16 12 21 12 21" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.4"/>
            </svg>
            <h1 className="font-logo text-2xl font-bold tracking-tight text-white">WingGlow</h1>
          </Link>
          <p className="leading-relaxed italic font-accent text-lg text-white/40">Wear Your Light — Apparel for the transformation journey.</p>
          <div className="flex gap-4">
            {["Instagram", "Facebook", "Pinterest", "TikTok"].map((social) => (
              <a key={social} href="#" className="hover:text-primary transition-colors uppercase tracking-widest text-[10px] font-bold">{social}</a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">Our Wings</h4>
          <ul className="space-y-4">
            {["Butterfly Tees", "Glow Hoodies", "Tote Bags", "Celestial Art", "Gift Cards"].map((link) => (
              <li key={link}><Link to="/shop" className="hover:text-primary transition-colors">{link}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">The Journey</h4>
          <ul className="space-y-4">
            {["Our Story", "The Blog", "Artist Spotlight", "Sustainability", "Community"].map((link) => (
              <li key={link}><Link to="/about" className="hover:text-primary transition-colors">{link}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">Caring</h4>
          <ul className="space-y-4">
            {["Help Center", "Order Tracking", "Refund Policy", "Terms of Service", "Privacy Policy"].map((link) => (
              <li key={link}><Link to="/contact" className="hover:text-primary transition-colors">{link}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container mx-auto pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest">
        <div className="flex flex-wrap justify-center gap-8 text-white/40">
          <span>🚚 Free Shipping</span>
          <span>♻️ Eco-Friendly</span>
          <span>🔒 Secure Payment</span>
          <span>↩️ 30-Day Returns</span>
        </div>
        <p className="text-center">© 2026 WingGlow Collective. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
