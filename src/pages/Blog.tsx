/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { BLOG_POSTS } from "../constants";
import { Link } from "react-router-dom";
import { ArrowRight, Search, ChevronRight } from "lucide-react";

const Blog = () => {
  const featuredPost = BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-12 space-y-24"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
             <h1 className="text-5xl md:text-6xl font-serif text-brand-dark italic">WingStories</h1>
             <p className="text-xl text-brand-dark/50 font-accent text-2xl">Sharing the art of becoming</p>
          </div>
          <div className="relative w-full md:w-80">
            <input type="text" placeholder="Search stories..." className="w-full bg-white px-6 p-4 rounded-full border border-gray-100 shadow-sm outline-none focus:ring-2 focus:ring-primary" />
            <Search size={20} className="absolute right-6 top-4 text-gray-300" />
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar border-b border-gray-100 mb-16">
           {["All Stories", "Self-Love", "Style", "Behind the Scenes", "Community"].map((cat, i) => (
             <button key={i} className={cat === "All Stories" ? "pb-4 border-b-2 border-primary text-brand-dark font-bold whitespace-nowrap" : "pb-4 text-brand-dark/40 hover:text-brand-dark whitespace-nowrap transition-colors"}>
                {cat}
             </button>
           ))}
        </div>

        {/* Featured Post */}
        <section className="relative h-[60vh] rounded-[3rem] overflow-hidden group mb-24 shadow-2xl">
           <img src={featuredPost.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Featured" />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent p-12 flex flex-col justify-end">
              <div className="max-w-2xl space-y-6">
                 <span className="bg-primary text-brand-dark px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">{featuredPost.category}</span>
                 <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">{featuredPost.title}</h2>
                 <p className="text-white/80 text-lg leading-relaxed">{featuredPost.excerpt}</p>
                 <Link to={`/blog/${featuredPost.id}`} className="btn-primary inline-flex py-4 px-10">
                    Read Story <ArrowRight className="ml-2" />
                 </Link>
              </div>
           </div>
        </section>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
           {BLOG_POSTS.map((post) => (
             <motion.div key={post.id} whileHover={{ y: -10 }} className="space-y-6 group">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl shadow-xl">
                   <img src={post.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={post.title} />
                </div>
                <div className="space-y-4">
                   <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-primary tracking-widest uppercase">{post.category}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full" />
                      <span className="text-[10px] font-bold text-brand-dark/40 tracking-widest uppercase">{post.date}</span>
                   </div>
                   <h3 className="text-3xl font-serif font-bold text-brand-dark leading-tight group-hover:text-primary transition-colors">{post.title}</h3>
                   <p className="text-brand-dark/60 leading-relaxed line-clamp-3">{post.excerpt}</p>
                   <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 font-bold text-brand-dark hover:gap-4 transition-all">
                      Read Full Story <ChevronRight size={20} className="text-primary" />
                   </Link>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Newsletter In Grid */}
        <div className="bg-secondary/10 rounded-[3rem] p-12 md:p-20 mt-24 text-center space-y-8 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -ml-32 -mt-32" />
           <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <h2 className="text-4xl md:text-5xl font-serif text-brand-dark leading-tight">Transformation stories delivered to you</h2>
              <p className="text-lg text-brand-dark/60">Join 12,000+ women on our mailing list and never miss a chapter of growth.</p>
              <form className="flex flex-col sm:flex-row gap-4 pt-4" onSubmit={e => e.preventDefault()}>
                 <input type="email" placeholder="Your email address" className="flex-grow p-4 px-8 rounded-full bg-white border-none outline-none focus:ring-1 focus:ring-primary shadow-inner" />
                 <button className="bg-brand-dark text-white px-10 py-5 rounded-full font-bold shadow-lg hover:bg-opacity-90 active:scale-95 transition-all">Join the Family</button>
              </form>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Blog;
