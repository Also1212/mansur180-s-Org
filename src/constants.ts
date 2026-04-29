/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, BlogPost, Testimonial } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Butterfly Bloom Tee",
    description: "Soft watercolor butterfly design on premium cotton. A reminder that you are always blooming. Perfect for spring outings or cozy days at home.",
    price: 28.00,
    rating: 4.9,
    reviews: 234,
    category: "T-Shirts",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Cream", hex: "#FDF8F0" },
      { name: "Lavender", hex: "#E6E6FA" },
      { name: "Sage Green", hex: "#B2AC88" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "BESTSELLER"
  },
  {
    id: "2",
    name: "WingGlow Hoodie",
    description: "Premium heavyweight hoodie with a glowing butterfly embroidery. Designed for comfort and conversation.",
    price: 45.00,
    rating: 4.8,
    reviews: 89,
    category: "Hoodies",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1509948914032-90359b9a98be?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Cream", hex: "#FDF8F0" },
      { name: "Dusty Purple", hex: "#9B84B2" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "NEW"
  },
  {
    id: "3",
    name: "Glow & Flutter Tote Bag",
    description: "Eco-friendly canvas tote with a large artistic butterfly print. Sturdy enough for farmers' markets or beach days.",
    price: 22.00,
    rating: 5.0,
    reviews: 56,
    category: "Tote Bags",
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1591348113529-6af1145ebbb3?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Natural", hex: "#E3D4C4" },
      { name: "Black", hex: "#000000" }
    ],
    sizes: ["ONE SIZE"],
  },
  {
    id: "4",
    name: "Transformation Wall Art Print",
    description: "Fine art giclée print of a butterfly's lifecycle. A beautiful addition to any space that celebrates growth.",
    price: 18.00,
    originalPrice: 24.00,
    rating: 4.9,
    reviews: 112,
    category: "Wall Art",
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Standard", hex: "#FFFFFF" }
    ],
    sizes: ["8x10", "11x14", "16x20"],
    badge: "SALE"
  },
  {
    id: "5",
    name: "Luna Wings Hoodie",
    description: "Celestial meets biological. A detailed moon-butterfly hybrid design that glows in the moonlight.",
    price: 48.00,
    rating: 4.7,
    reviews: 67,
    category: "Hoodies",
    images: [
      "https://images.unsplash.com/photo-1509948914032-90359b9a98be?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Midnight Blue", hex: "#191970" },
      { name: "Cream", hex: "#FDF8F0" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "LIMITED"
  },
  {
    id: "6",
    name: "Still I Rise Butterfly Tee",
    description: "Inspirational text and a rising butterfly. Made from 100% organic cotton for ultimate comfort.",
    price: 26.00,
    rating: 4.9,
    reviews: 189,
    category: "T-Shirts",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Black", hex: "#2D2D2D" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Sage", hex: "#B2AC88" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "7",
    name: "Cocoon to Glow Phone Case",
    description: "Impact-resistant phone case with a high-gloss butterfly finish. Protect your light.",
    price: 19.00,
    rating: 4.8,
    reviews: 45,
    category: "Phone Cases",
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Clear", hex: "#FFFFFF" },
      { name: "Purple Tint", hex: "#C9A9E9" }
    ],
    sizes: ["iPhone 14", "iPhone 15", "iPhone 16"]
  },
  {
    id: "8",
    name: "Butterfly Sticker Pack (5pcs)",
    description: "Waterproof vinyl stickers featuring our signature designs. Perfect for water bottles and laptops.",
    price: 9.00,
    rating: 5.0,
    reviews: 78,
    category: "Stickers",
    images: [
      "https://images.unsplash.com/photo-1598301257982-0cf014dabbcd?auto=format&fit=crop&q=80&w=800"
    ],
    colors: [
      { name: "Multi", hex: "#F4C842" }
    ],
    sizes: ["ONE SIZE"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Embracing Your Inner Cocoon Phase",
    excerpt: "Transformation doesn't happen overnight. Learn why the stillness is the most important part of your journey.",
    category: "Self-Love",
    date: "April 15, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    title: "The Boho Aesthetic: Effortless Style Tips",
    excerpt: "How to pair our butterfly tees with your favorite pieces for a complete celestial look.",
    category: "Style",
    date: "April 10, 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    title: "Behind the Beauty: Our Printing Process",
    excerpt: "A deep dive into our eco-friendly printing methods and why we choose sustainable materials.",
    category: "Behind the Scenes",
    date: "April 5, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah M.",
    location: "Austin, TX",
    rating: 5,
    text: "The quality of the Butterfly Bloom Tee is incredible. Softest cotton I've ever felt, and the design is even more beautiful in person!",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: "2",
    name: "Elena R.",
    location: "Portland, OR",
    rating: 5,
    text: "I love the 'Wear Your Light' mission. Every time I wear my hoodie, I'm reminded to be kind to myself. Truly transformative fashion.",
    avatar: "https://i.pravatar.cc/150?u=elena"
  },
  {
    id: "3",
    name: "Jessica K.",
    location: "San Diego, CA",
    rating: 5,
    text: "Orders arrived quickly and the packaging was so cute! You can tell so much love goes into every WingGlow piece.",
    avatar: "https://i.pravatar.cc/150?u=jessica"
  }
];

export const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua & Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
  "Cambodia", "Cameroon", "Canada", "Cape Verde", "Central African Rep", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Congo {Democratic Rep}", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
  "Denmark", "Djibouti", "Dominica", "Dominican Republic",
  "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia",
  "Fiji", "Finland", "France",
  "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
  "Haiti", "Honduras", "Hungary",
  "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland {Republic}", "Israel", "Italy", "Ivory Coast",
  "Jamaica", "Japan", "Jordan",
  "Kazakhstan", "Kenya", "Kiribati", "Korea North", "Korea South", "Kosovo", "Kuwait", "Kyrgyzstan",
  "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
  "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar, {Burma}",
  "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Norway",
  "Oman",
  "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
  "Qatar",
  "Romania", "Russian Federation", "Rwanda",
  "St Kitts & Nevis", "St Lucia", "Saint Vincent & the Grenadines", "Samoa", "San Marino", "Sao Tome & Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Swaziland", "Sweden", "Switzerland", "Syria",
  "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad & Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
  "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
  "Yemen",
  "Zambia", "Zimbabwe"
];
