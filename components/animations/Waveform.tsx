"use client";

import { motion } from "framer-motion";

export const Waveform: React.FC = () => {
  const bars = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="flex items-end justify-center gap-1 h-16">
      {bars.map((bar) => {
        const height = Math.random() * 60 + 20;
        const delay = bar * 0.05;
        return (
          <motion.div
            key={bar}
            className="w-1 bg-accent-primary rounded-full"
            initial={{ height: 20 }}
            animate={{
              height: [20, height, 20],
            }}
            transition={{
              duration: 1,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
};

