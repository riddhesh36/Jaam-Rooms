export const GENRES = [
  "Chill",
  "Party",
  "Hip-Hop",
  "Lo-fi",
  "Rock",
  "Jazz",
  "Electronic",
  "Pop",
] as const;

export const MOODS = [
  "Energetic",
  "Relaxed",
  "Focused",
  "Upbeat",
  "Mellow",
  "Intense",
] as const;

export type Genre = (typeof GENRES)[number];
export type Mood = (typeof MOODS)[number];

export const GENRE_COLORS: Record<Genre, string> = {
  Chill: "#5E81FF",
  Party: "#FF4D6D",
  "Hip-Hop": "#FFD039",
  "Lo-fi": "#8A5EFF",
  Rock: "#FF6B6B",
  Jazz: "#4ECDC4",
  Electronic: "#95E1D3",
  Pop: "#F38181",
};

export const GENRE_ICONS: Record<Genre, string> = {
  Chill: "🌊",
  Party: "🎉",
  "Hip-Hop": "🎤",
  "Lo-fi": "☕",
  Rock: "🎸",
  Jazz: "🎷",
  Electronic: "🎹",
  Pop: "🎵",
};

export const DESIGN_TOKENS = {
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
  },
  borderRadius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    full: "9999px",
  },
  shadows: {
    sm: "0 2px 8px rgba(0, 0, 0, 0.08)",
    md: "0 4px 16px rgba(0, 0, 0, 0.1)",
    lg: "0 8px 24px rgba(0, 0, 0, 0.12)",
  },
} as const;

