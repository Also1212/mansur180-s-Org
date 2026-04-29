/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Mail, Lock, LogIn, UserPlus, Github as Google } from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[80vh] flex items-center justify-center py-20 px-6 bg-brand-bg relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 opacity-10 animate-float pointer-events-none">
         <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor" className="text-primary"><path d="M12 19c-1-1-6-1-6-7s4-7 6-7c2 0 6 1 6 7s-5 6-6 7Z" /></svg>
      </div>

      <div className="w-full max-w-md space-y-10 relative z-10">
        <div className="text-center space-y-6">
           <Link to="/" className="inline-flex items-center gap-2">
             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary animate-glow"><path d="M12 19c-1-1-6-1-6-7s4-7 6-7c2 0 6 1 6 7s-5 6-6 7Z" /></svg>
             <span className="font-logo text-3xl font-bold tracking-tight text-brand-dark">WingGlow</span>
           </Link>
           <div className="space-y-2">
              <h2 className="text-4xl font-serif font-bold text-brand-dark">{isLogin ? "Welcome Back" : "Start Your Journey"}</h2>
              <p className="text-brand-dark/50 italic font-accent text-2xl">{isLogin ? "Continue your transformation" : "Join the WingGlow family"}</p>
           </div>
        </div>

        <div className="glass-card p-10 space-y-8 shadow-2xl border-white/50">
           {/* Social Login */}
           <button className="w-full flex items-center justify-center gap-3 py-3 border-2 border-gray-100 rounded-xl font-bold text-brand-dark hover:bg-white hover:border-primary transition-all">
              <Google size={20} /> Continue with Google
           </button>

           <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100" /></div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold"><span className="bg-white/40 backdrop-blur-md px-4 text-brand-dark/40">Or with Email</span></div>
           </div>

           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                     <input type="text" placeholder="Elara Wingflow" className="w-full bg-white/50 border-none p-4 pl-12 rounded-xl outline-none focus:ring-1 focus:ring-primary shadow-sm" />
                     <Google size={18} className="absolute left-4 top-4 text-gray-300" />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Email Address</label>
                <div className="relative">
                   <input type="email" placeholder="name@email.com" className="w-full bg-white/50 border-none p-4 pl-12 rounded-xl outline-none focus:ring-1 focus:ring-primary shadow-sm" />
                   <Mail size={18} className="absolute left-4 top-4 text-gray-300" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                   <label className="text-[10px] font-bold uppercase text-brand-dark/40 tracking-widest ml-1">Password</label>
                   {isLogin && <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Forgot?</button>}
                </div>
                <div className="relative">
                   <input type="password" placeholder="••••••••" className="w-full bg-white/50 border-none p-4 pl-12 rounded-xl outline-none focus:ring-1 focus:ring-primary shadow-sm" />
                   <Lock size={18} className="absolute left-4 top-4 text-gray-300" />
                </div>
              </div>

              <button className="btn-primary w-full py-4 text-lg font-bold shadow-primary/20">
                 {isLogin ? "Sign In" : "Register Now"} {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
              </button>
           </form>

           <div className="text-center">
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm font-bold text-brand-dark/60 hover:text-primary transition-colors"
              >
                {isLogin ? "New to WingGlow? " : "Already have an account? "}
                <span className="text-primary hover:underline">{isLogin ? "Create Account" : "Sign In"}</span>
              </button>
           </div>
        </div>

        <div className="text-center opacity-40">
           <p className="text-[10px] font-bold uppercase tracking-[0.2em]">By continuing, you agree to our Terms & Privacy</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Auth;
