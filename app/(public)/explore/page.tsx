"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { GENRES } from "@/lib/constants";
import { Music } from "lucide-react";

export default function ExplorePage() {
  const playlists = [
    {
      id: "1",
      name: "Chill Vibes Collection",
      genre: "Chill",
      description: "Relaxing beats for your downtime",
      tracks: 45,
    },
    {
      id: "2",
      name: "Party Starters",
      genre: "Party",
      description: "High energy tracks to get the party going",
      tracks: 60,
    },
    {
      id: "3",
      name: "Hip-Hop Essentials",
      genre: "Hip-Hop",
      description: "The best in hip-hop and rap",
      tracks: 50,
    },
    {
      id: "4",
      name: "Lo-fi Study Sessions",
      genre: "Lo-fi",
      description: "Focus music for studying and work",
      tracks: 40,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h1 className="text-h1 font-semibold text-gray-950 mb-4">
                Explore Playlists
              </h1>
              <p className="text-body text-gray-400 max-w-2xl">
                Discover curated playlists from our community. These collections
                are handpicked to match your vibe.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {playlists.map((playlist, index) => (
                <motion.div
                  key={playlist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <Card hover className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Music className="w-8 h-8 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-h3 font-medium text-gray-950 mb-1 truncate">
                          {playlist.name}
                        </h3>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-2">
                          {playlist.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 bg-gray-200 text-gray-900 text-xs rounded-full">
                            {playlist.genre}
                          </span>
                          <span className="text-xs text-gray-400">
                            {playlist.tracks} tracks
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-12 text-center"
            >
              <p className="text-body text-gray-400 mb-4">
                Want to join real-time Jam sessions?
              </p>
              <a
                href="https://www.spotify.com/premium"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-gray-950 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
              >
                Get Spotify Premium
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

