"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { RoomDetails } from "@/components/rooms/RoomDetails";
import { mockRooms } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Room } from "@/types";
import { useAuth } from "@/hooks/useAuth";

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();
  const id = params?.id as string;
  const [room, setRoom] = useState<Room | null>(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
      return;
    }

    // Check mock rooms first
    let foundRoom = mockRooms.find((r) => r.id === id);

    // If not found in mock rooms, check localStorage for created rooms
    if (!foundRoom) {
      const createdRooms = JSON.parse(localStorage.getItem('createdRooms') || '[]');
      foundRoom = createdRooms.find((r: Room) => r.id === id);

      // Convert createdAt string back to Date object if found
      if (foundRoom) {
        foundRoom.createdAt = new Date(foundRoom.createdAt);
      }
    }

    setRoom(foundRoom || null);
  }, [id, isAuthenticated, loading, router]);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-h1 font-semibold text-gray-950 mb-4">
            Room Not Found
          </h1>
          <p className="text-body text-gray-400">
            The room you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <RoomDetails room={room} />
        </motion.div>
      </main>
    </div>
  );
}
