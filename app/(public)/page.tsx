"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RoomCard } from "@/components/ui/RoomCard";
import { Waveform } from "@/components/animations/Waveform";
import { mockRooms } from "@/lib/mockData";
import { Music, Users, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-semibold text-gray-950 mb-6">
                Listen. Jam. Vibe — Together.
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Real-time music rooms powered by Spotify Jam. Create rooms,
                join communities, and discover global vibes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/login">
                  <Button variant="primary" size="lg">
                    Login with Spotify
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="secondary" size="lg">
                    Explore Rooms
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Waveform Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-16 flex justify-center"
            >
              <Waveform />
            </motion.div>

            {/* Floating Album Covers */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(6)].map((_, i) => {
                const randomX = Math.random() * 100;
                const randomY = Math.random() * 100;
                const randomOffset = Math.random() * 20 - 10;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-24 h-24 bg-gray-200 rounded-lg opacity-20"
                    initial={{
                      x: `${randomX}%`,
                      y: `${randomY}%`,
                    }}
                    animate={{
                      y: [`${randomY}%`, `${randomY + randomOffset}%`],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 10 + Math.random() * 10,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-h2 font-semibold text-center text-gray-950 mb-12"
            >
              How It Works
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "1️⃣",
                  title: "Login with Spotify",
                  description: "Secure authentication using Kinde",
                  icon: Music,
                },
                {
                  step: "2️⃣",
                  title: "Choose or Create a Room",
                  description: "Find your vibe or start your own",
                  icon: Sparkles,
                },
                {
                  step: "3️⃣",
                  title: "Listen Together",
                  description: "Collaborate on music in real time",
                  icon: Users,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <Card hover className="p-8 text-center h-full">
                    <div className="text-4xl mb-4">{item.step}</div>
                    <item.icon className="w-12 h-12 mx-auto mb-4 text-gray-950" />
                    <h3 className="text-h3 font-medium text-gray-950 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-body text-gray-400">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-h2 font-semibold text-center text-gray-950 mb-12"
            >
              Features
            </motion.h2>
            <div className="max-w-3xl mx-auto">
              <ul className="space-y-4">
                {[
                  "Join global Jam rooms",
                  "Create vibe-based communities",
                  "Curated playlists for non-premium users",
                  "Smooth minimal UI",
                  "Zero distractions, pure music flow",
                ].map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="flex items-center gap-3 text-body text-gray-900"
                  >
                    <span className="text-green-500">✓</span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Rooms Preview */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-h2 font-semibold text-gray-950 mb-4">
                Popular Rooms
              </h2>
              <p className="text-body text-gray-400">
                Discover trending music rooms from around the world
              </p>
            </motion.div>

            <div className="overflow-x-auto pb-4 -mx-4 px-4">
              <div className="flex gap-6 min-w-max">
                {mockRooms.slice(0, 4).map((room, index) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="w-80 flex-shrink-0"
                  >
                    <RoomCard room={room} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

