/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  badge?: "BESTSELLER" | "NEW" | "SALE" | "LIMITED";
  isNew?: boolean;
}

export interface CartItem extends Product {
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Self-Love" | "Style" | "Behind the Scenes";
  date: string;
  readTime: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
}
