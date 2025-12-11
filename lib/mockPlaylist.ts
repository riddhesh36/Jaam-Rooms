import { Genre } from "./constants";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverArt: string; // placeholder color or gradient
  genre: Genre;
  isExplicit?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  tracks: Track[];
  totalDuration: number;
  genre: Genre;
  coverArt: string;
}

// Mock track data organized by genre
const TRACKS_BY_GENRE: Record<Genre, Track[]> = {
  Chill: [
    {
      id: "chill-1",
      title: "Midnight Reflections",
      artist: "Luna Bay",
      album: "Dreamscapes",
      duration: 245,
      coverArt: "from-blue-400-to-purple-500",
      genre: "Chill"
    },
    {
      id: "chill-2",
      title: "Urban Serenity",
      artist: "Metro Echo",
      album: "City Lights",
      duration: 198,
      coverArt: "from-green-400-to-blue-500",
      genre: "Chill"
    },
    {
      id: "chill-3",
      title: "Waves of Calm",
      artist: "Ocean Drift",
      album: "Seaside Dreams",
      duration: 267,
      coverArt: "from-cyan-400-to-blue-500",
      genre: "Chill"
    },
    {
      id: "chill-4",
      title: "Golden Hour",
      artist: "Sunset Collective",
      album: "Evening Glow",
      duration: 223,
      coverArt: "from-orange-400-to-pink-500",
      genre: "Chill"
    },
    {
      id: "chill-5",
      title: "Mindful Moments",
      artist: "Zen Garden",
      album: "Inner Peace",
      duration: 289,
      coverArt: "from-purple-400-to-indigo-500",
      genre: "Chill"
    }
  ],
  "Lo-fi": [
    {
      id: "lofi-1",
      title: "Rainy Window Study",
      artist: "Focus Beats",
      album: "Study Session",
      duration: 156,
      coverArt: "from-gray-400-to-blue-500",
      genre: "Lo-fi"
    },
    {
      id: "lofi-2",
      title: "Coffee Shop Ambience",
      artist: "Urban Lo-fi",
      album: "Café Beats",
      duration: 178,
      coverArt: "from-amber-400-to-orange-500",
      genre: "Lo-fi"
    },
    {
      id: "lofi-3",
      title: "Late Night Coding",
      artist: "Dev Beats",
      album: "Code & Chill",
      duration: 203,
      coverArt: "from-slate-400-to-gray-500",
      genre: "Lo-fi"
    },
    {
      id: "lofi-4",
      title: "Bookstore Vibes",
      artist: "Literary Lo-fi",
      album: "Reading Room",
      duration: 189,
      coverArt: "from-stone-400-to-amber-500",
      genre: "Lo-fi"
    },
    {
      id: "lofi-5",
      title: "Jazzhop Dreams",
      artist: "Smooth Lo-fi",
      album: "Midnight Jazz",
      duration: 221,
      coverArt: "from-indigo-400-to-purple-500",
      genre: "Lo-fi"
    }
  ],
  Party: [
    {
      id: "party-1",
      title: "Electric Nights",
      artist: "Club Pulse",
      album: "Dance Floor",
      duration: 198,
      coverArt: "from-pink-400-to-purple-500",
      genre: "Party"
    },
    {
      id: "party-2",
      title: "Bass Drop City",
      artist: "Bass Masters",
      album: "Club Bangers",
      duration: 187,
      coverArt: "from-red-400-to-pink-500",
      genre: "Party"
    },
    {
      id: "party-3",
      title: "Neon Lights",
      artist: "Glow Stick",
      album: "Festival Fever",
      duration: 223,
      coverArt: "from-cyan-400-to-pink-500",
      genre: "Party"
    },
    {
      id: "party-4",
      title: "Crowd Surfer",
      artist: "Arena Rock",
      album: "Live Energy",
      duration: 245,
      coverArt: "from-orange-400-to-red-500",
      genre: "Party"
    },
    {
      id: "party-5",
      title: "Midnight Madness",
      artist: "Club Underground",
      album: "After Hours",
      duration: 267,
      coverArt: "from-purple-400-to-pink-500",
      genre: "Party"
    }
  ],
  HipHop: [
    {
      id: "hiphop-1",
      title: "Street Flow",
      artist: "Urban Poet",
      album: "City Stories",
      duration: 203,
      coverArt: "from-gray-400-to-slate-500",
      genre: "Hip-Hop"
    },
    {
      id: "hiphop-2",
      title: "Beat Drop",
      artist: "Rhyme Master",
      album: "Flow State",
      duration: 189,
      coverArt: "from-blue-400-to-indigo-500",
      genre: "Hip-Hop"
    },
    {
      id: "hiphop-3",
      title: "Mic Check",
      artist: "Lyricist",
      album: "Spoken Word",
      duration: 234,
      coverArt: "from-green-400-to-emerald-500",
      genre: "Hip-Hop"
    },
    {
      id: "hiphop-4",
      title: "Bass Line",
      artist: "Groove Collective",
      album: "Rhythm & Flow",
      duration: 198,
      coverArt: "from-purple-400-to-violet-500",
      genre: "Hip-Hop"
    },
    {
      id: "hiphop-5",
      title: "Urban Legend",
      artist: "Street Story",
      album: "Block Tales",
      duration: 221,
      coverArt: "from-orange-400-to-amber-500",
      genre: "Hip-Hop"
    }
  ],
  Rock: [
    {
      id: "rock-1",
      title: "Electric Soul",
      artist: "Thunder Road",
      album: "Highway to Rock",
      duration: 245,
      coverArt: "from-red-400-to-orange-500",
      genre: "Rock"
    },
    {
      id: "rock-2",
      title: "Rebel Heart",
      artist: "Raging Fire",
      album: "Revolution",
      duration: 267,
      coverArt: "from-orange-400-to-yellow-500",
      genre: "Rock"
    },
    {
      id: "rock-3",
      title: "Stadium Anthem",
      artist: "Crowd Pleaser",
      album: "Live Forever",
      duration: 289,
      coverArt: "from-yellow-400-to-orange-500",
      genre: "Rock"
    },
    {
      id: "rock-4",
      title: "Guitar Hero",
      artist: "Solo Master",
      album: "Shredded Dreams",
      duration: 223,
      coverArt: "from-purple-400-to-pink-500",
      genre: "Rock"
    },
    {
      id: "rock-5",
      title: "Rock 'n' Roll Dreams",
      artist: "Classic Revival",
      album: "Timeless Hits",
      duration: 198,
      coverArt: "from-pink-400-to-red-500",
      genre: "Rock"
    }
  ],
  Jazz: [
    {
      id: "jazz-1",
      title: "Blue Note Blues",
      artist: "Smooth Sax",
      album: "Late Night Sessions",
      duration: 312,
      coverArt: "from-blue-400-to-indigo-500",
      genre: "Jazz"
    },
    {
      id: "jazz-2",
      title: "Scat Attack",
      artist: "Vocal Jazz",
      album: "Improvised Nights",
      duration: 278,
      coverArt: "from-purple-400-to-blue-500",
      genre: "Jazz"
    },
    {
      id: "jazz-3",
      title: "Piano Mantra",
      artist: "Keys Master",
      album: "Melody & Harmony",
      duration: 245,
      coverArt: "from-indigo-400-to-purple-500",
      genre: "Jazz"
    },
    {
      id: "jazz-4",
      title: "Trumpet Serenade",
      artist: "Brass Section",
      album: "Golden Age",
      duration: 267,
      coverArt: "from-amber-400-to-orange-500",
      genre: "Jazz"
    },
    {
      id: "jazz-5",
      title: "Swing Time",
      artist: "Big Band",
      album: "Dance Hall Classics",
      duration: 234,
      coverArt: "from-orange-400-to-red-500",
      genre: "Jazz"
    }
  ],
  Pop: [
    {
      id: "pop-1",
      title: "Heartstrings",
      artist: "Pop Sensation",
      album: "Chart Toppers",
      duration: 189,
      coverArt: "from-pink-400-to-rose-500",
      genre: "Pop"
    },
    {
      id: "pop-2",
      title: "Summer Vibes",
      artist: "Beach Wave",
      album: "Sunny Days",
      duration: 203,
      coverArt: "from-yellow-400-to-orange-500",
      genre: "Pop"
    },
    {
      id: "pop-3",
      title: "Love Story",
      artist: "Romance Singer",
      album: "Feel Good Hits",
      duration: 221,
      coverArt: "from-rose-400-to-pink-500",
      genre: "Pop"
    },
    {
      id: "pop-4",
      title: "Dance Floor",
      artist: "Club Hit",
      album: "Party Starters",
      duration: 198,
      coverArt: "from-purple-400-to-pink-500",
      genre: "Pop"
    },
    {
      id: "pop-5",
      title: "Pop Dreams",
      artist: "Star Maker",
      album: "Rising Star",
      duration: 234,
      coverArt: "from-cyan-400-to-blue-500",
      genre: "Pop"
    }
  ],
  Electronic: [
    {
      id: "electronic-1",
      title: "Digital Dreams",
      artist: "Synth Wave",
      album: "Future Sounds",
      duration: 267,
      coverArt: "from-cyan-400-to-blue-500",
      genre: "Electronic"
    },
    {
      id: "electronic-2",
      title: "Neon Nights",
      artist: "Glow Synth",
      album: "Cyber Beats",
      duration: 245,
      coverArt: "from-purple-400-to-pink-500",
      genre: "Electronic"
    },
    {
      id: "electronic-3",
      title: "Pulse Wave",
      artist: "Techno Pulse",
      album: "Machine Music",
      duration: 223,
      coverArt: "from-blue-400-to-cyan-500",
      genre: "Electronic"
    },
    {
      id: "electronic-4",
      title: "Bass Frequency",
      artist: "Deep House",
      album: "Underground Vibes",
      duration: 289,
      coverArt: "from-indigo-400-to-purple-500",
      genre: "Electronic"
    },
    {
      id: "electronic-5",
      title: "Cosmic Journey",
      artist: "Space Synth",
      album: "Galactic Sounds",
      duration: 312,
      coverArt: "from-violet-400-to-purple-500",
      genre: "Electronic"
    }
  ],
  Classical: [
    {
      id: "classical-1",
      title: "Moonlight Sonata",
      artist: "Piano Maestro",
      album: "Classical Essentials",
      duration: 345,
      coverArt: "from-amber-400-to-yellow-500",
      genre: "Classical"
    },
    {
      id: "classical-2",
      title: "Violin Concerto",
      artist: "String Quartet",
      album: "Orchestral Masterpieces",
      duration: 423,
      coverArt: "from-orange-400-to-amber-500",
      genre: "Classical"
    },
    {
      id: "classical-3",
      title: "Symphony No. 9",
      artist: "Full Orchestra",
      album: "Beethoven Collection",
      duration: 567,
      coverArt: "from-stone-400-to-amber-500",
      genre: "Classical"
    },
    {
      id: "classical-4",
      title: "Piano Prelude",
      artist: "Solo Pianist",
      album: "Bach Works",
      duration: 198,
      coverArt: "from-yellow-400-to-amber-500",
      genre: "Classical"
    },
    {
      id: "classical-5",
      title: "Cello Suite",
      artist: "Chamber Ensemble",
      album: "Timeless Classics",
      duration: 289,
      coverArt: "from-amber-400-to-orange-500",
      genre: "Classical"
    }
  ],
  Country: [
    {
      id: "country-1",
      title: "Country Roads",
      artist: "Honky Tonk",
      album: "Southern Comfort",
      duration: 234,
      coverArt: "from-green-400-to-lime-500",
      genre: "Country"
    },
    {
      id: "country-2",
      title: "Boot Scootin'",
      artist: "Line Dance",
      album: "Country Hits",
      duration: 198,
      coverArt: "from-amber-400-to-yellow-500",
      genre: "Country"
    },
    {
      id: "country-3",
      title: "Truck Song",
      artist: "Road Warrior",
      album: "Highway Anthems",
      duration: 221,
      coverArt: "from-orange-400-to-red-500",
      genre: "Country"
    },
    {
      id: "country-4",
      title: "Love in the Country",
      artist: "Heartland Singer",
      album: "Rural Romance",
      duration: 245,
      coverArt: "from-pink-400-to-rose-500",
      genre: "Country"
    },
    {
      id: "country-5",
      title: "Barn Dance",
      artist: "Fiddle Player",
      album: "Down Home Music",
      duration: 267,
      coverArt: "from-yellow-400-to-orange-500",
      genre: "Country"
    }
  ]
};

// Generate playlists for each genre
export const generatePlaylistForGenre = (genre: Genre): Playlist => {
  const tracks = TRACKS_BY_GENRE[genre] || TRACKS_BY_GENRE.Chill;
  const totalDuration = tracks.reduce((sum, track) => sum + track.duration, 0);

  return {
    id: `${genre.toLowerCase()}-playlist`,
    name: `${genre} Mix`,
    description: `A curated collection of ${genre.toLowerCase()} tracks perfect for jamming together`,
    tracks,
    totalDuration,
    genre,
    coverArt: tracks[0]?.coverArt || "from-gray-400-to-gray-500"
  };
};

// Utility functions
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatTotalDuration = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours > 0) {
    return `${hours} hr ${minutes} min`;
  }
  return `${minutes} min`;
};
