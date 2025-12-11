"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { GENRES, MOODS, Genre, Mood } from "@/lib/constants";
import { motion } from "framer-motion";

export const CreateRoomForm: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    jamLink: "",
    description: "",
    genre: "" as Genre | "",
    moods: [] as Mood[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGenreSelect = (genre: Genre) => {
    setFormData({ ...formData, genre: formData.genre === genre ? "" : genre });
  };

  const handleMoodToggle = (mood: Mood) => {
    setFormData({
      ...formData,
      moods: formData.moods.includes(mood)
        ? formData.moods.filter((m) => m !== mood)
        : [...formData.moods, mood],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.jamLink || !formData.genre) {
      return;
    }

    setIsSubmitting(true);

    // Mock room creation - in real app, this would be an API call
    setTimeout(() => {
      const newRoomId = Math.random().toString(36).substring(7);
      const newRoom = {
        id: newRoomId,
        name: formData.name,
        description: formData.description,
        jamLink: formData.jamLink,
        genre: formData.genre,
        moods: formData.moods,
        createdBy: "current-user", // In real app, this would be the authenticated user ID
        creatorName: "You", // In real app, this would be the authenticated user's name
        usersOnline: 1,
        isFavorite: false,
        createdAt: new Date(),
      };

      // Store the created room in localStorage
      const existingRooms = JSON.parse(localStorage.getItem('createdRooms') || '[]');
      existingRooms.push(newRoom);
      localStorage.setItem('createdRooms', JSON.stringify(existingRooms));

      router.push(`/rooms/${newRoomId}?created=true`);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <Input
          label="Room Name"
          placeholder="e.g., Chill Vibes Only"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <Input
          label="Spotify Jam Link"
          placeholder="Paste your Spotify Jam link here"
          value={formData.jamLink}
          onChange={(e) =>
            setFormData({ ...formData, jamLink: e.target.value })
          }
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-3">
          Genre
        </label>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => handleGenreSelect(genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                formData.genre === genre
                  ? "bg-gray-950 text-white"
                  : "bg-gray-200 text-gray-900 hover:bg-gray-300"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-3">
          Moods (optional)
        </label>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((mood) => (
            <button
              key={mood}
              type="button"
              onClick={() => handleMoodToggle(mood)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border-2 ${
                formData.moods.includes(mood)
                  ? "bg-gray-50 border-gray-950 text-gray-950"
                  : "bg-white border-gray-200 text-gray-900 hover:border-gray-300"
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Description (optional)
        </label>
        <textarea
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-950 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:border-transparent transition-all duration-200"
          placeholder="Tell us about your room..."
          rows={4}
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting || !formData.name || !formData.jamLink || !formData.genre}
        >
          {isSubmitting ? "Creating..." : "Create Room →"}
        </Button>
      </div>
    </form>
  );
};

