import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUserCount(count: number): string {
  if (count === 0) return "No listeners";
  if (count === 1) return "1 listener";
  return `${count} listeners`;
}

export function getGenreColor(genre: string): string {
  const genreColors: Record<string, string> = {
    Chill: "#5E81FF",
    Party: "#FF4D6D",
    "Hip-Hop": "#FFD039",
    "Lo-fi": "#8A5EFF",
    Rock: "#FF6B6B",
    Jazz: "#4ECDC4",
    Electronic: "#95E1D3",
    Pop: "#F38181",
  };
  return genreColors[genre] || "#A1A1A1";
}

