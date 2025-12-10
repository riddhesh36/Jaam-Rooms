import { Genre, Mood } from "@/lib/constants";

export interface User {
  id: string;
  name: string;
  nickname: string;
  email: string;
  hasSpotifyPremium: boolean;
  createdAt: Date;
}

export interface Room {
  id: string;
  name: string;
  description?: string;
  jamLink: string;
  genre: Genre;
  moods: Mood[];
  createdBy: string;
  creatorName: string;
  usersOnline: number;
  isFavorite?: boolean;
  createdAt: Date;
}

export interface OnboardingData {
  name: string;
  nickname: string;
  hasSpotifyPremium: boolean;
}

export interface LiveListener {
  id: string;
  name: string;
  nickname: string;
  avatar?: string;
}

