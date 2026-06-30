import React, { useState, useEffect } from "react";
import { Play, Plus, Check, Info, Star, Flame, Trophy } from "lucide-react";
import { Movie } from "../types";

interface HeroBannerProps {
  movie: Movie;
  onPlayTrailer: () => void;
}

export default function HeroBanner({ movie, onPlayTrailer }: HeroBannerProps) {
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    const checkWatchlist = () => {
      const watchlist = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
      setIsInWatchlist(watchlist.some((w: any) => w.id === movie.id));
    };
    checkWatchlist();

    const handleWatchlistChange = () => checkWatchlist();
    window.addEventListener("cineverse_watchlist_updated", handleWatchlistChange);
    return () => window.removeEventListener("cineverse_watchlist_updated", handleWatchlistChange);
  }, [movie.id]);

  const toggleWatchlist = () => {
    const watchlist = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
    let updated;
    if (isInWatchlist) {
      updated = watchlist.filter((w: any) => w.id !== movie.id);
    } else {
      updated = [...watchlist, { ...movie, isSeries: false }];
    }
    localStorage.setItem("cineverse_watchlist", JSON.stringify(updated));
    setIsInWatchlist(!isInWatchlist);
    window.dispatchEvent(new Event("cineverse_watchlist_updated"));
  };

  return (
    <div className="relative w-full h-[55vh] sm:h-[70vh] md:h-[85vh] bg-[#050505] flex flex-col justify-end overflow-hidden" id={`hero-${movie.id}`}>
      {/* Background Image with Cinematic Aspect */}
      <div className="absolute inset-0">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover object-center select-none"
          referrerPolicy="no-referrer"
        />
        {/* Dark Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
      </div>

      {/* Main Content Info Card */}
      <div className="relative z-10 w-full max-w-2xl px-4 sm:px-8 md:px-12 pb-8 sm:pb-12 md:pb-16 pt-24 text-left">
        {/* Featured Tag and Category badges */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 bg-red-650 text-[10px] font-black uppercase tracking-widest rounded-sm">Trending</span>
          <span className="text-xs text-zinc-400 font-bold tracking-widest uppercase">4K ULTRA HD • 7.1 AUDIO</span>
        </div>

        {/* Cinematic Title design */}
        <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-none mb-4 uppercase drop-shadow-2xl line-clamp-2">
          {movie.title}
        </h1>

        {/* Movie Info Badges */}
        <div className="flex items-center gap-3 mb-4 text-xs sm:text-sm">
          <span className="text-green-500 font-bold">98% Match</span>
          <span className="text-zinc-400">{movie.year}</span>
          <span className="border border-zinc-650 px-1.5 py-0 text-[10px] font-bold text-zinc-300 bg-[#141414]/80">{movie.ageRating}</span>
          <span className="text-zinc-400">{movie.duration}</span>
        </div>

        {/* Synopsis Paragraph */}
        <p className="text-sm sm:text-[15px] md:text-lg text-zinc-200 leading-relaxed max-w-xl line-clamp-3 font-medium mb-6">
          {movie.description}
        </p>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {movie.genres.map((g, idx) => (
            <span
              key={idx}
              className="text-[9px] sm:text-xxs font-bold text-zinc-400 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-sm uppercase tracking-wider"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Buttons Section */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Play/Watch Now */}
          <a
            href={`#watch/${movie.id}`}
            className="flex items-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3 bg-white text-black font-bold text-xs sm:text-sm rounded hover:bg-zinc-200 transition-colors duration-300 shadow-lg"
            id={`btn-watch-hero-${movie.id}`}
          >
            <Play size={14} fill="currentColor" className="text-black" />
            Watch Now
          </a>

          {/* More details */}
          <a
            href={`#movie/${movie.id}`}
            className="flex items-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3 bg-zinc-500/30 backdrop-blur-md text-white font-bold text-xs sm:text-sm rounded hover:bg-zinc-500/50 transition-colors duration-300"
            id={`btn-info-hero-${movie.id}`}
          >
            <Info size={14} />
            More Info
          </a>

          {/* Quick Trailer Trigger */}
          <button
            onClick={onPlayTrailer}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-800/40 border border-white/5 hover:border-white/20 text-white font-semibold text-xs sm:text-sm rounded hover:bg-zinc-800/60 transition-all duration-300"
            id={`btn-trailer-hero-${movie.id}`}
          >
            Preview Trailer
          </button>

          {/* Watchlist toggle */}
          <button
            onClick={toggleWatchlist}
            className={`flex items-center justify-center p-2.5 sm:py-2.5 sm:px-4 rounded border transition-all duration-300 ${
              isInWatchlist
                ? "bg-red-650/10 border-red-500/50 text-red-500 hover:bg-red-650/20"
                : "bg-zinc-800/40 border-white/5 text-zinc-200 hover:bg-zinc-800/60"
            }`}
            title={isInWatchlist ? "Remove from List" : "Add to List"}
            id={`btn-lst-hero-${movie.id}`}
          >
            {isInWatchlist ? (
              <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold">
                <Check size={14} className="stroke-[3]" />
                Added
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold">
                <Plus size={14} />
                My List
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
