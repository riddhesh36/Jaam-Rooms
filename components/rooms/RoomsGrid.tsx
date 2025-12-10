"use client";

import React from "react";
import { motion } from "framer-motion";
import { RoomCard } from "@/components/ui/RoomCard";
import { Room } from "@/types";

interface RoomsGridProps {
  rooms: Room[];
}

export const RoomsGrid: React.FC<RoomsGridProps> = ({ rooms }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {rooms.map((room, index) => (
        <motion.div
          key={room.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
        >
          <RoomCard room={room} />
        </motion.div>
      ))}
    </div>
  );
};

