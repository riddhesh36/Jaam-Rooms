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
      className="p-6 h-full flex flex-col cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">{GENRE_ICONS[room.genre]}</div>
        <button
          onClick={handleFavorite}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
          aria-label="Toggle favorite"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
            }`}
          />
        </button>
      </div>

      <h3 className="text-xl font-semibold text-gray-950 mb-2">
        {room.name}
      </h3>

      <p className="text-sm text-gray-400 mb-4">
        Created by: {room.creatorName}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <Chip label={room.genre} variant="genre" />
        {room.moods.map((mood) => (
          <Chip key={mood} label={mood} variant="mood" />
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">
            {formatUserCount(room.usersOnline)} online
          </p>
          <Button 
            size="sm" 
            variant="primary"
            onClick={handleJoinClick}
            className="z-10"
          >
            Join Room →
          </Button>
        </div>
      </div>
    </Card>
  );
};

