"use client";

import React, { useState } from "react";
import { Room, LiveListener } from "@/types";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { AlbumGrid } from "@/components/animations/AlbumGrid";
import { formatUserCount } from "@/lib/utils";
import { GENRE_ICONS } from "@/lib/constants";
import { Copy, Check, Users } from "lucide-react";

interface RoomDetailsProps {
  room: Room;
  listeners?: LiveListener[];
}

export const RoomDetails: React.FC<RoomDetailsProps> = ({
  room,
  listeners = [],
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(room.jamLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const mockListeners: LiveListener[] = listeners.length
    ? listeners
    : [
        { id: "1", name: "Alex", nickname: "alex_music" },
        { id: "2", name: "Sam", nickname: "sam_jams" },
        { id: "3", name: "Jordan", nickname: "jordan_beats" },
        { id: "4", name: "Taylor", nickname: "taylor_vibes" },
      ];

  return (
    <div className="space-y-6">
      {/* Top Section */}
      <Card className="p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="text-5xl">{GENRE_ICONS[room.genre]}</div>
          <div className="flex-1">
            <h1 className="text-h1 font-semibold text-gray-950 mb-2">
              {room.name}
            </h1>
            {room.description && (
              <p className="text-body text-gray-400 mb-4">{room.description}</p>
            )}
            <div className="flex flex-wrap gap-2 mb-4">
              <Chip label={room.genre} variant="genre" />
              {room.moods.map((mood) => (
                <Chip key={mood} label={mood} variant="mood" />
              ))}
            </div>
            <p className="text-sm text-gray-400">
              Created by: {room.creatorName}
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200">
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Spotify Jam Link
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={room.jamLink}
              readOnly
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-950"
            />
            <Button
              onClick={handleCopyLink}
              variant={copied ? "secondary" : "primary"}
              size="md"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Link
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Middle Section - Live Listeners */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-gray-950" />
              <h2 className="text-h3 font-medium text-gray-950">
                Live Listeners ({mockListeners.length})
              </h2>
            </div>
            <div className="space-y-3">
              {mockListeners.map((listener) => (
                <div
                  key={listener.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-950 font-medium">
                    {listener.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-950">
                      {listener.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      @{listener.nickname}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Playlist Preview */}
          <Card className="p-6">
            <h2 className="text-h3 font-medium text-gray-950 mb-4">
              Playlist Preview
            </h2>
            <AlbumGrid />
          </Card>
        </div>

        {/* Right Panel - Placeholder for Chat/Reactions */}
        <div className="lg:col-span-1">
          <Card className="p-6">
            <h2 className="text-h3 font-medium text-gray-950 mb-4">
              Coming Soon
            </h2>
            <p className="text-sm text-gray-400">
              Chat and reactions will be available here in a future update.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

