"use client";

import { motion } from "framer-motion";

export default function ColorPopAnimation() {
  const lines = [
    { angle: 15, color: "#ff007f", length: 250, curve: 50 },
    { angle: 45, color: "#00e5ff", length: 300, curve: -40 },
    { angle: 75, color: "#ffea00", length: 280, curve: 60 },
    { angle: 105, color: "#d500f9", length: 320, curve: -50 },
    { angle: 135, color: "#00e676", length: 260, curve: 45 },
    { angle: 165, color: "#ff3d00", length: 290, curve: -60 },
    { angle: 195, color: "#ff007f", length: 310, curve: 35 },
    { angle: 225, color: "#00e5ff", length: 270, curve: -45 },
    { angle: 255, color: "#ffea00", length: 295, curve: 40 },
    { angle: 285, color: "#d500f9", length: 330, curve: -35 },
    { angle: 315, color: "#00e676", length: 280, curve: 50 },
    { angle: 345, color: "#ff3d00", length: 300, curve: -55 },
  ];

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#121212]">
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="absolute origin-center"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
            style={{
              rotate: `${line.angle}deg`,
            }}
          >
            <div 
              className="relative flex items-start justify-center"
              style={{ height: `${line.length}px`, transform: `translateY(-${line.length / 2}px)` }}
            >
              <svg width="100" height={line.length} className="overflow-visible opacity-80">
                <path 
                  d={`M 50 ${line.length} Q ${50 + line.curve} ${line.length / 2} 50 0`} 
                  stroke={line.color} 
                  strokeWidth="4" 
                  fill="none" 
                  strokeLinecap="round"
                />
                <circle cx="50" cy="0" r="8" fill={line.color} />
              </svg>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <motion.h1 
          className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter uppercase text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Colour Spot
        </motion.h1>
        <motion.p 
          className="mt-2 text-lg md:text-3xl font-bold tracking-widest uppercase text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Graphic Design
        </motion.p>
      </div>
      
    </div>
  );
}
