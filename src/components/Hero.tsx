"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24">
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 shadow-[0_4px_24px_0_rgba(0,0,0,0.2)]"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_0_rgba(74,222,128,0.8)]" />
          <span className="text-sm font-medium text-slate-300">Accepting new projects</span>
        </motion.div>

        <motion.h1 
          className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight text-white mb-6 md:mb-8 leading-[1.1] sm:leading-[1.1]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          Transforming Ideas Into <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
            Visual Masterpieces
          </span>
        </motion.h1>

        <motion.p 
          className="text-base sm:text-lg md:text-2xl text-slate-400 mb-10 md:mb-12 max-w-2xl mx-auto font-light leading-relaxed px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Premium DTP, Professional Printing & Online Services tailored for your business needs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link href="#services" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-bold rounded-2xl hover:bg-slate-200 transition-colors shadow-[0_0_40px_0_rgba(255,255,255,0.15)]">
            Explore Services
          </Link>
          <Link href="#order" className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-bold rounded-2xl border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
            Place an Order
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
