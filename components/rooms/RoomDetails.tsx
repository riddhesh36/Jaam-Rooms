"use client";

import React, { useState, useEffect } from "react";
import { Room, LiveListener } from "@/types";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { PlaylistPreview } from "@/components/rooms/PlaylistPreview";
import { Chat } from "@/components/chat/Chat";
import { formatUserCount } from "@/lib/utils";
import { GENRE_ICONS } from "@/lib/constants";
import { Copy, Check, Users, Wifi, WifiOff } from "lucide-react";
import { useLiveListeners } from "@/hooks/useLiveListeners";
import { motion, AnimatePresence } from "framer-motion";

interface RoomDetailsProps {
  room: Room;
  listeners?: LiveListener[];
}

export const RoomDetails: React.FC<RoomDetailsProps> = ({
  room,
  listeners = [],
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedJam, setCopiedJam] = useState(false);
  const { listeners: liveListeners, activities, totalListeners, activeListenersCount } = useLiveListeners(room.id, 3);

  const handleCopyJamLink = async () => {
    try {
      await navigator.clipboard.writeText(room.jamLink);
      setCopiedJam(true);
      setTimeout(() => setCopiedJam(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleShareRoom = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  // Use provided listeners or fall back to live listeners
  const displayListeners = listeners.length > 0 ? listeners : liveListeners;

  useEffect(() => {
    const announceJoin = async () => {
      try {
        await fetch("/api/rooms/join", {
          method: "POST",
          body: JSON.stringify({ roomId: room.id }),
        });
        // We rely on the Pusher event to add us, but we could optimistic update here too
      } catch (error) {
        console.error("Failed to announce join:", error);
      }
    };

    announceJoin();
  }, [room.id]);

  return (
    <div className="space-y-6">
      {/* Top Section */}
      <Card className="p-8 bg-gray-100 border-gray-300">
        <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
          <div className="w-24 h-24 rounded-2xl bg-gray-200 flex items-center justify-center text-6xl shadow-glow">
            {GENRE_ICONS[room.genre]}
          </div>
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
              <h1 className="text-h1 font-bold text-white tracking-tight">
                {room.name}
              </h1>
              <Button
                onClick={handleShareRoom}
                variant="secondary"
                className="shrink-0 flex items-center bg-accent-secondary text-white hover:bg-accent-secondary/80 border-none"
                size="md"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Share Room
                  </>
                )}
              </Button>
            </div>

            {room.description && (
              <p className="text-body text-gray-400 mb-6 max-w-2xl">{room.description}</p>
            )}
            <div className="flex flex-wrap gap-3 mb-6">
              <Chip label={room.genre} variant="genre" className="bg-accent-primary text-black font-bold border-none" />
              {room.moods.map((mood) => (
                <Chip key={mood} label={mood} variant="mood" className="bg-gray-300 text-white border-gray-300" />
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">
              HOSTED BY <span className="text-white uppercase tracking-wider">{room.creatorName}</span>
            </p>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-gray-200 border border-gray-300/50">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
            Spotify Jam Link
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={room.jamLink}
              readOnly
              className="flex-1 px-4 py-3 bg-gray-300 border border-gray-300 rounded-lg text-gray-400 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-accent-primary"
            />
            <Button
              onClick={handleCopyJamLink}
              className="bg-accent-primary flex items-center text-black hover:bg-accent-primary/90 font-bold border-none"
              size="md"
            >
              {copiedJam ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Jam Link
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Middle Section - Live Listeners */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 bg-gray-100 border-gray-300">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-accent-primary" />
              <h2 className="text-h3 font-bold text-white uppercase tracking-wide">
                Live Squad ({totalListeners})
              </h2>
              <div className="ml-auto flex items-center gap-2 text-xs text-gray-400 font-mono">
                <Wifi className="w-3 h-3 text-accent-primary" />
                {activeListenersCount} VIBING
              </div>
            </div>
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {displayListeners.map((listener) => {
                  const activity = activities.get(listener.id);
                  const isActive = activity?.isActive ?? true;

                  return (
                    <motion.div
                      key={listener.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className={`flex items-center gap-4 p-4 rounded-xl relative overflow-hidden transition-colors ${isActive ? 'bg-gray-200 border border-accent-primary/30' : 'bg-gray-200 border border-transparent'
                        }`}
                    >
                      {/* Activity indicator background */}
                      <motion.div
                        className={`absolute inset-0 ${isActive ? 'bg-accent-primary/5' : 'bg-transparent'
                          }`}
                        animate={{
                          opacity: isActive ? [0.5, 0.8, 0.5] : 1
                        }}
                        transition={{
                          duration: 2,
                          repeat: isActive ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                      />

                      <div className="relative z-10 flex items-center gap-4 w-full">
                        {/* Avatar with activity indicator */}
                        <div className="relative">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${isActive
                            ? 'bg-accent-primary text-black'
                            : 'bg-gray-300 text-gray-500'
                            }`}>
                            {listener.name[0]}
                          </div>
                          {/* Online indicator */}
                          <motion.div
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-gray-200 ${isActive ? 'bg-accent-primary' : 'bg-gray-400'
                              }`}
                            animate={isActive ? {
                              scale: [1, 1.2, 1],
                            } : {}}
                            transition={{
                              duration: 2,
                              repeat: isActive ? Infinity : 0,
                              ease: "easeInOut"
                            }}
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-base font-bold text-white">
                              {listener.name}
                            </p>
                            {isActive && (
                              <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                              >
                                <Wifi className="w-3 h-3 text-accent-primary" />
                              </motion.div>
                            )}
                          </div>
                          <p className="text-xs text-gray-400 font-mono">
                            @{listener.nickname}
                          </p>
                        </div>

                        {/* Activity status */}
                        <div className="flex items-center gap-1">
                          {isActive ? (
                            <div className="px-2 py-1 rounded bg-accent-primary/20 text-accent-primary text-xs font-bold uppercase">
                              Vibing
                            </div>
                          ) : (
                            <div className="px-2 py-1 rounded bg-gray-300 text-gray-500 text-xs font-bold uppercase">
                              Away
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </Card>

          {/* Playlist Preview */}
          <PlaylistPreview genre={room.genre} />
        </div>

        {/* Right Panel - Chat */}
        <div className="lg:col-span-1 h-full">
          <Chat roomId={room.id} />
        </div>
      </div>
    </div>
  );
};

