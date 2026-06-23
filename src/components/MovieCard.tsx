import React, { useState, useEffect } from "react";
import { Play, Plus, Check, Info, Star } from "lucide-react";
import { Movie, Series } from "../types";

interface MovieCardProps {
  item: Movie | Series;
  isSeries?: boolean;
}

export default function MovieCard({ item, isSeries = false }: MovieCardProps) {
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  // Sync watchlist status using localStorage
  useEffect(() => {
    const checkWatchlist = () => {
      const watchlist = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
      setIsInWatchlist(watchlist.some((w: any) => w.id === item.id));
    };
    checkWatchlist();

    const handleWatchlistChange = () => checkWatchlist();
    window.addEventListener("cineverse_watchlist_updated", handleWatchlistChange);
    return () => window.removeEventListener("cineverse_watchlist_updated", handleWatchlistChange);
  }, [item.id]);

  const toggleWatchlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const watchlist = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
    let updated;
    if (isInWatchlist) {
      updated = watchlist.filter((w: any) => w.id !== item.id);
    } else {
      updated = [...watchlist, { ...item, isSeries }];
    }
    localStorage.setItem("cineverse_watchlist", JSON.stringify(updated));
    setIsInWatchlist(!isInWatchlist);
    // Dispatch custom event to sync state across other components
    window.dispatchEvent(new Event("cineverse_watchlist_updated"));
  };

  return (
    <div
      className="relative z-0 flex-shrink-0 w-[140px] sm:w-[170px] md:w-[200px] aspect-[2/3] group rounded-lg overflow-hidden bg-[#141414] border border-white/5 select-none transition-all duration-300 hover:z-10 hover:shadow-2xl hover:shadow-[#E50914]/15 hover:border-[#E50914] cursor-pointer"
      id={`movie-card-${item.id}`}
    >
      {/* High Quality Cinematic Image */}
      <img
        src={item.poster}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover select-none opacity-80 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />

      {/* Top badges bar */}
      <div className="absolute top-2 left-2 right-2 flex items-center justify-between pointer-events-none z-10 transition-opacity duration-300">
        <span className="text-[9px] md:text-xxs font-bold text-white bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded border border-white/10">
          {item.quality || "4K"}
        </span>
        <span className="text-[9px] md:text-xxs font-bold text-amber-400 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded border border-amber-400/20 flex items-center gap-0.5">
          <Star size={8} fill="currentColor" className="text-amber-400" />
          {item?.rating?.toFixed(1) || "8.5"}
        </span>
      </div>

      {/* Movie Info Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 sm:p-3 md:p-4">
        
        {/* Title and details */}
        <div>
          <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider mb-0.5 block">
            {isSeries ? "TV Series" : "Movie"}
          </span>
          <h4 className="text-xs md:text-sm font-bold text-white line-clamp-1 leading-tight tracking-tight">
            {item.title}
          </h4>
          <div className="flex items-center gap-1.5 mt-1 text-[9px] md:text-xxs text-zinc-400">
            <span>{item.year}</span>
            <span>•</span>
            <span>{"duration" in item ? item.duration : `${item.seasons} Seasons`}</span>
            <span>•</span>
            <span className="border border-zinc-700 px-1 py-[1px] md:py-[1.5px] rounded text-[8px] text-zinc-300 scale-90">
              {item.ageRating}
            </span>
          </div>
        </div>

        {/* Action Buttons row */}
        <div className="flex items-center gap-2 mt-2 sm:mt-3">
          {/* Play/Watch now */}
          <a
            href={`#watch/${item.id}`}
            className="flex-1 flex items-center justify-center gap-1 py-1 sm:py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] md:text-xs rounded-lg transition-colors cursor-pointer"
            id={`btn-watch-card-${item.id}`}
          >
            <Play size={10} fill="currentColor" />
            <span>Watch</span>
          </a>

          {/* More details */}
          <a
            href={`#movie/${item.id}`}
            className="flex items-center justify-center p-1 sm:p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white rounded-lg transition-colors"
            title="More Info"
            id={`btn-info-card-${item.id}`}
          >
            <Info size={12} />
          </a>

          {/* Watchlist toggle */}
          <button
            onClick={toggleWatchlist}
            className={`flex items-center justify-center p-1 sm:p-1.5 rounded-lg border transition ${
              isInWatchlist
                ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-400 hover:bg-emerald-900/40"
                : "bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700"
            }`}
            title={isInWatchlist ? "Remove from List" : "Add to List"}
            id={`btn-lst-card-${item.id}`}
          >
            {isInWatchlist ? <Check size={12} className="stroke-[3]" /> : <Plus size={12} />}
          </button>
        </div>

        {/* Genres tag */}
        <div className="flex flex-wrap gap-1 mt-2 pointer-events-none">
          {item.genres.slice(0, 2).map((g, idx) => (
            <span
              key={idx}
              className="text-[8px] md:text-[9px] text-zinc-400 bg-zinc-900/80 px-1.5 py-0.5 rounded-full"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
