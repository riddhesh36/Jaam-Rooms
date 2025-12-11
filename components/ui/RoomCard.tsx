"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "./Card";
import { Chip } from "./Chip";
import { Button } from "./Button";
import { Room } from "@/types";
import { formatUserCount } from "@/lib/utils";
import { GENRE_ICONS } from "@/lib/constants";
import { Heart } from "lucide-react";

interface RoomCardProps {
  room: Room;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(room.isFavorite || false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleCardClick = () => {
    router.push(`/rooms/${room.id}`);
  };

  const handleJoinClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/rooms/${room.id}`);
  };

  return (
    <Card
      hover
      className="p-6 h-full flex flex-col cursor-pointer bg-gray-100 border-gray-300 hover:border-accent-primary group transition-all duration-300"
      onClick={handleCardClick}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
          {GENRE_ICONS[room.genre]}
        </div>
        <button
          onClick={handleFavorite}
          className="p-2 hover:bg-gray-200 rounded-full transition-colors z-10 text-gray-400 hover:text-white"
          aria-label="Toggle favorite"
        >
          <Heart
            className={`w-5 h-5 ${isFavorite ? "fill-accent-primary text-accent-primary" : "text-current"
              }`}
          />
        </button>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-primary transition-colors">
        {room.name}
      </h3>

      <p className="text-sm text-gray-400 mb-6 font-medium">
        HOST: <span className="text-gray-300">{room.creatorName}</span>
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        <Chip label={room.genre} variant="genre" className="bg-gray-200 text-white border-0 text-xs font-bold uppercase" />
        {room.moods.slice(0, 2).map((mood) => (
          <Chip key={mood} label={mood} variant="mood" className="bg-transparent border border-gray-400 text-gray-400 text-xs" />
        ))}
        {room.moods.length > 2 && (
          <span className="text-xs text-gray-500 py-1 px-2">+{room.moods.length - 2}</span>
        )}
      </div>

      <div className="mt-auto pt-6 border-t border-gray-300/30">
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
            {formatUserCount(room.usersOnline)} VIBING
          </p>
          <Button
            size="sm"
            className="z-10 bg-white text-black hover:bg-accent-primary font-bold border-none"
            onClick={handleJoinClick}
          >
            JOIN
          </Button>
        </div>
      </div>
    </Card>
  );
};

