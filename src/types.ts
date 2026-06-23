export interface CastMember {
  id: string;
  name: string;
  role: string;
  characterName: string;
  avatarUrl: string;
}

export interface Review {
  id: string;
  userName: string;
  avatarUrl?: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Movie {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  poster: string;
  backdrop: string;
  trailerThumbnail: string;
  year: number;
  duration: string; // e.g., "2h 15m"
  rating: number; // e.g., 8.7
  ageRating: string; // e.g., "PG-13", "R"
  genres: string[];
  language: string; // e.g., "English", "Spanish"
  quality: string; // e.g., "4K", "FHD", "HD"
  isTrending?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  director: string;
  cast: CastMember[];
  releaseDate: string;
  reviews?: Review[];
}

export interface Episode {
  id: string;
  title: string;
  duration: string;
  season: number;
  episodeNumber: number;
  description: string;
  stillUrl: string;
}

export interface Series {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  poster: string;
  backdrop: string;
  seasons: number;
  episodes: Episode[];
  rating: number;
  year: number;
  genres: string[];
  ageRating: string;
  language: string;
  quality: string;
  isTrending?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  cast?: CastMember[];
}

export interface Genre {
  id: string;
  name: string;
  description: string;
  count: number;
  backdrop: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  quality: string;
  devices: string;
  downloads: string;
  audio: string;
  features: string[];
  isPopular?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  isKids?: boolean;
  color: string; // CSS color string or class for initial background
}

export interface WatchProgress {
  movieId: string;
  progress: number; // percentage 0 - 100
  timeLeft: string; // e.g., "45m left"
}
