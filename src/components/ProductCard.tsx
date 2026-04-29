/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { Product } from "../types";
import { useShop } from "../ShopContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-brand-card bg-gray-100 mb-4">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.badge && (
            <span className={cn(
              "px-2 py-1 text-[10px] font-bold rounded-full text-white",
              product.badge === "BESTSELLER" && "bg-primary text-brand-dark",
              product.badge === "NEW" && "bg-secondary",
              product.badge === "SALE" && "bg-error",
              product.badge === "LIMITED" && "bg-brand-dark"
            )}>
              {product.badge}
            </span>
          )}
          {discount && product.badge !== "SALE" && (
            <span className="bg-error text-white px-2 py-1 text-[10px] font-bold rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={cn(
            "absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-300",
            isInWishlist(product.id) ? "bg-error text-white" : "bg-white/70 text-brand-dark hover:bg-white"
          )}
        >
          <Heart size={18} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
        </button>

        {/* Product Image */}
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.images[isHovered && product.images.length > 1 ? 1 : 0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Hover Actions */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-4 left-4 right-4 z-10 flex gap-2"
            >
              <button 
                onClick={() => addToCart(product, product.colors[0].name, product.sizes[0], 1)}
                className="flex-1 bg-brand-dark text-white py-2.5 rounded-brand-button text-xs font-semibold flex items-center justify-center gap-2 hover:bg-brand-dark/90 transition-colors"
              >
                <ShoppingBag size={14} /> Quick Add
              </button>
              <Link
                to={`/product/${product.id}`}
                className="p-2.5 bg-primary text-brand-dark rounded-brand-button hover:bg-primary/90 transition-colors"
              >
                <Eye size={16} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="space-y-1 text-center">
        <p className="text-xs text-brand-dark/50 font-medium tracking-wide uppercase">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-semibold hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        
        <div className="flex items-center justify-center gap-1 text-primary mb-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
              className={i < Math.floor(product.rating) ? "text-primary" : "text-gray-300"}
            />
          ))}
          <span className="text-[10px] text-gray-400 ml-1">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-center gap-2">
          <span className="font-bold text-brand-dark">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        {/* Colors */}
        <div className="flex items-center justify-center gap-1.5 pt-2">
          {product.colors.map((color, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full border border-gray-200"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
