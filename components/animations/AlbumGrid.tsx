"use client";

import React from "react";
import { motion } from "framer-motion";

export const AlbumGrid: React.FC = () => {
  const albums = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
      {albums.map((album) => (
        <motion.div
          key={album}
          className="aspect-square bg-gray-200 rounded-lg relative overflow-hidden"
          initial={{ opacity: 0.6 }}
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: album * 0.1,
            ease: "easeInOut",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200" />
        </motion.div>
      ))}
    </div>
  );
};

