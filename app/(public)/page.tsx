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
    <div className="min-h-screen flex flex-col bg-gray-50 text-white selection:bg-accent-primary selection:text-black">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-40">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-100 via-gray-50 to-gray-50 opacity-80" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent-primary/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="text-7xl md:text-9xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
                Unite <br className="md:hidden" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">the Vibe</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
                Connect deeply through sound. Join live <span className="text-accent-primary font-bold">Spotify Jam</span> rooms and experience music together, wherever you are.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <Link href="/login">
                  <Button className="bg-accent-primary text-black hover:bg-accent-primary/90 text-lg px-8 py-6 rounded-full font-bold uppercase tracking-wider shadow-glow hover:scale-105 transition-transform">
                    Login with Spotify
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="secondary" className="bg-gray-200 text-white hover:bg-gray-300 text-lg px-8 py-6 rounded-full font-bold uppercase tracking-wider hover:scale-105 transition-transform">
                    Explore Rooms
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Waveform Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-20 flex justify-center opacity-80"
            >
              <Waveform />
            </motion.div>

            {/* Floating Elements (Replaced old album covers with abstract shapes or keep standard) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-32 h-32 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 rounded-full blur-2xl"
                  initial={{
                    x: `${Math.random() * 100}%`,
                    y: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -40, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 15 + Math.random() * 10,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works - Detailed */}
        <section className="py-20 md:py-32 bg-gray-50 relative">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black text-center text-gray-950 mb-12 md:mb-20 uppercase tracking-tight"
            >
              How Jams <span className="text-accent-primary">Work</span>
            </motion.h2>

            <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center mb-16 md:mb-24">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative w-full"
              >
                <div className="aspect-video bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xl relative group">
                  {/* Decorative UI Mockup */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <Music className="w-16 h-16 text-accent-secondary mb-4 mx-auto animate-pulse" />
                      <p className="text-gray-400 font-mono text-sm">SYNCING AUDIO...</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-center md:text-left"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 uppercase">Real-time <span className="text-accent-secondary">Sync</span></h3>
                <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8">
                  When you join a room, your Spotify account links with the host. Every pause, skip, and play happens instantaneously across all devices.
                </p>
                <ul className="space-y-4 inline-block text-left">
                  <li className="flex items-center gap-4 text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-accent-primary flex items-center justify-center text-black font-bold text-sm shrink-0">1</div>
                    <span className="text-sm md:text-base">Connect Premium Spotify</span>
                  </li>
                  <li className="flex items-center gap-4 text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-accent-primary flex items-center justify-center text-black font-bold text-sm shrink-0">2</div>
                    <span className="text-sm md:text-base">Tap "Join Session" popup</span>
                  </li>
                  <li className="flex items-center gap-4 text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-accent-primary flex items-center justify-center text-black font-bold text-sm shrink-0">3</div>
                    <span className="text-sm md:text-base">Vibe in harmony</span>
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Connect",
                  description: "Link your premium account to unlock the full potential of Jam Rooms.",
                  icon: Music,
                },
                {
                  step: "02",
                  title: "Discover",
                  description: "Jump into an existing vibe or curate your own sonic journey.",
                  icon: Sparkles,
                },
                {
                  step: "03",
                  title: "Experience",
                  description: "Experience synchronized listening with friends and strangers alike.",
                  icon: Users,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group h-full"
                >
                  <div className="h-full p-8 rounded-3xl bg-gray-100 border border-gray-300 hover:border-accent-secondary transition-all duration-300 relative overflow-hidden">
                    <div className="text-5xl font-black text-gray-300 mb-8 opacity-50">{item.step}</div>
                    <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-accent-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 font-medium leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="py-32 bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-12 rounded-[3rem] bg-gradient-to-b from-gray-100 to-gray-50 border border-gray-200 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="inline-block px-4 py-2 rounded-full bg-accent-secondary/20 text-accent-secondary font-bold text-sm uppercase tracking-widest mb-6">
                  Coming Soon
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-white mb-8 uppercase leading-tight">
                  Live Chat & <span className="text-accent-secondary">Interactions</span>
                </h2>
                <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                  We're building a whole new way to interact with the squad. Soon you'll be able to send reactions, chat in real-time, and vote on the next track.
                </p>
                <div className="flex justify-center gap-4">
                  <div className="px-6 py-4 bg-gray-200 rounded-2xl flex items-center gap-3">
                    <span className="text-2xl">🔥</span>
                    <span className="font-bold text-white">Fire Reactions</span>
                  </div>
                  <div className="px-6 py-4 bg-gray-200 rounded-2xl flex items-center gap-3">
                    <span className="text-2xl">💬</span>
                    <span className="font-bold text-white">Live Chat</span>
                  </div>
                  <div className="px-6 py-4 bg-gray-200 rounded-2xl flex items-center gap-3">
                    <span className="text-2xl">🗳️</span>
                    <span className="font-bold text-white">Track Voting</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Popular Rooms */}
        <section className="py-32 bg-gray-100 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-h2 font-black text-white uppercase tracking-tight mb-2">
                  Trending <span className="text-accent-primary">Rooms</span>
                </h2>
                <p className="text-gray-400 font-medium text-lg">
                  Jump into what's hot right now.
                </p>
              </div>
              <Link href="/explore">
                <Button variant="ghost" className="text-white hover:text-accent-primary hover:bg-transparent font-bold uppercase tracking-wider">
                  View All Rooms →
                </Button>
              </Link>
            </div>

            <div className="overflow-x-auto pb-8 -mx-4 px-4 scrollbar-hide">
              <div className="flex gap-6 min-w-max">
                {mockRooms.slice(0, 4).map((room, index) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="w-96 flex-shrink-0"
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

