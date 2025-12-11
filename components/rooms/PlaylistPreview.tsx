"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { generatePlaylistForGenre } from "@/lib/mockPlaylist";
import { Genre } from "@/lib/constants";

interface PlaylistPreviewProps {
  genre: Genre;
  className?: string;
}

export const PlaylistPreview: React.FC<PlaylistPreviewProps> = ({
  genre,
  className = ""
}) => {
  const playlist = generatePlaylistForGenre(genre);
  const [covers, setCovers] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    const loadCovers = async () => {
      const newCovers: Record<string, string> = {};

      // Load covers for all tracks in parallel
      await Promise.all(
        playlist.tracks.map(async (track) => {
          // If we already have a cover (cached likely in a real app, but here just local state), skip.
          // In this simple version we just fetch every mount.
          // Note: In a real app we'd want to cache this response.

          // Import dynamically or assuming it's available via global if we didn't bundle it, 
          // but better to import at top level. 
          // Since I can't change imports easily in this chunk without reading top, I'll assume I can add the import at the top in a separate edit or just use the function if imported.
          // Wait, I am replacing the whole file content effectively or large chunk?
          // I'll replace the whole component and add the import.

          try {
            // We need to import fetchAlbumArt. I will add the import statement in the ReplacementContent.
            const { fetchAlbumArt } = await import("@/lib/music-api");
            const url = await fetchAlbumArt(track.title, track.artist);
            if (url) {
              newCovers[track.id] = url;
            }
          } catch (e) {
            console.error(e);
          }
        })
      );

      setCovers(prev => ({ ...prev, ...newCovers }));
    };

    loadCovers();
  }, [genre]); // Re-run if genre changes (playlist changes)

  return (
    <Card className={`p-6 bg-gray-100 border-gray-300 ${className}`}>
      <h2 className="text-h3 font-bold text-white mb-6 uppercase tracking-wide">
        Vibe Preview
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {playlist.tracks.map((track, index) => (
          <motion.div
            key={track.id}
            className="aspect-square rounded-xl relative overflow-hidden cursor-pointer group shadow-card"
            initial={{ opacity: 0.6, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.05,
              ease: "easeOut",
            }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Album Art or Placeholder Gradient */}
            {covers[track.id] ? (
              <img
                src={covers[track.id]}
                alt={track.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className={`absolute inset-0 bg-gradient-to-br ${track.coverArt} opacity-80`} />
            )}

            {/* Overlay with track info */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
              <h4 className="text-white text-xs font-bold truncate mb-0.5">
                {track.title}
              </h4>
              <p className="text-gray-300 text-[10px] uppercase tracking-wider truncate">
                {track.artist}
              </p>
            </div>

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="w-10 h-10 bg-accent-primary rounded-full flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="w-0 h-0 border-l-[10px] border-l-black border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent ml-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};
