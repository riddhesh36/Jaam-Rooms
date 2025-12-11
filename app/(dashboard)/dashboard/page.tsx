"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { RoomsGrid } from "@/components/rooms/RoomsGrid";
import { mockRooms } from "@/lib/mockData";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { Room } from "@/types";

export default function DashboardPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }

    // Load rooms from mock data and localStorage
    const createdRooms = JSON.parse(localStorage.getItem('createdRooms') || '[]');
    // Convert createdAt strings back to Date objects
    const processedCreatedRooms = createdRooms.map((room: any) => ({
      ...room,
      createdAt: new Date(room.createdAt)
    }));

    setRooms([...mockRooms, ...processedCreatedRooms]);
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-body text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-h1 font-semibold text-gray-950 mb-2">
            Your Jam Rooms
          </h1>
          <p className="text-body text-gray-400">
            Discover and join music rooms from around the world
          </p>
        </motion.div>

        <RoomsGrid rooms={rooms} />
      </main>
    </div>
  );
}
