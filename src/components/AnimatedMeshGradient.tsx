"use client";

import { motion } from "framer-motion";

export default function AnimatedMeshGradient() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-950 pointer-events-none">
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-pink-600/30 rounded-full blur-[120px] mix-blend-screen"
        animate={{
          x: ["0%", "20%", "-10%", "0%"],
          y: ["0%", "10%", "-20%", "0%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div
        className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] bg-indigo-600/30 rounded-full blur-[120px] mix-blend-screen"
        animate={{
          x: ["0%", "-20%", "10%", "0%"],
          y: ["0%", "-10%", "20%", "0%"],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen"
        animate={{
          x: ["0%", "15%", "-15%", "0%"],
          y: ["0%", "-20%", "10%", "0%"],
          scale: [1, 1.3, 0.9, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div
        className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen"
        animate={{
          x: ["0%", "-25%", "20%", "0%"],
          y: ["0%", "20%", "-15%", "0%"],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      {/* A subtle dark overlay gradient to ensure text readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(2,6,23,0.8)_100%)]" />
    </div>
  );
}
