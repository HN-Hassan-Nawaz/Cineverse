import React, { useState, useEffect } from "react";
import { Grid, Sparkles, Filter, ChevronLeft, Calendar, Star } from "lucide-react";
import MovieCard from "./MovieCard";
import { genresData, moviesData } from "../data";
import { Movie } from "../types";

interface GenresViewProps {
  initialGenreId?: string;
}

export default function GenresView({ initialGenreId }: GenresViewProps) {
  const [activeGenreId, setActiveGenreId] = useState<string | null>(initialGenreId || null);

  // Sync initial genre param if provided
  useEffect(() => {
    if (initialGenreId) {
      setActiveGenreId(initialGenreId);
    }
  }, [initialGenreId]);

  const activeGenre = genresData.find(g => g.id === activeGenreId);

  // Filter movies lists matching the active genre
  const matchingMovies = activeGenre
    ? moviesData.filter(m => m.genres.includes(activeGenre.name))
    : [];

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 select-none" id="view-genres">
      
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-8 text-left select-none">
        <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2 font-sans border-b border-zinc-900 pb-3">
          <Grid className="text-red-500" />
          Atmospheric Genres Explore
        </h1>
        <p className="text-xs text-zinc-500 font-light mt-1.5 leading-relaxed">
          Unlock hidden titles based on story-telling styles, graphic scopes, moods, and direct director categories.
        </p>
      </div>

      {/* Main categories catalog grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-10 select-none text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {genresData.map((gen) => {
            const isSelected = activeGenreId === gen.id;
            return (
              <div
                key={gen.id}
                onClick={() => {
                  setActiveGenreId(isSelected ? null : gen.id);
                  // Update URL hash parameter subtly without a hard reload
                  window.location.hash = isSelected ? "#genres" : `#genres?id=${gen.id}`;
                }}
                className={`relative aspect-[16/9] rounded-2xl overflow-hidden p-4 sm:p-5 flex flex-col justify-between items-start transition cursor-pointer border ${
                  isSelected
                    ? "border-red-600 ring-2 ring-red-650/20 scale-[1.02] shadow-xl"
                    : "border-zinc-850 hover:border-zinc-700 hover:scale-[1.01]"
                }`}
                id={`genre-panel-${gen.id}`}
              >
                {/* Backdrop illustration background */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={gen.backdrop}
                    alt={gen.name}
                    className="w-full h-full object-cover brightness-[0.22] blur-[1px]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
                </div>

                {/* Subinfo and count tags */}
                <div className="relative z-10 w-full flex items-center justify-between">
                  <span className="text-[10px] sm:text-xs font-black text-red-505 bg-red-950/60 border border-red-900/60 px-2.5 py-0.5 rounded leading-snug">
                    {gen.count} Titles
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
                  )}
                </div>

                <div className="relative z-10 text-left">
                  <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide leading-tight group-hover:text-red-500 transition">
                    {gen.name}
                  </h3>
                  <p className="text-[10px] text-zinc-400 font-light mt-1 line-clamp-2 leading-relaxed">
                    {gen.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Selected Genre Results Section */}
      {activeGenre && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-10 select-none text-left animate-in fade-in slide-in-from-bottom-6 duration-300">
          <div className="bg-zinc-900/35 border border-zinc-904 rounded-3xl p-6 sm:p-8">
            
            {/* Expanded Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-850 pb-5 gap-4 mb-6">
              <div className="text-left">
                <span className="text-xs text-red-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Filter size={12} />
                  Active Category Focus
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mt-1.5 font-sans">
                  {activeGenre.name} Collection
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-1 leading-relaxed">
                  {activeGenre.description}
                </p>
              </div>

              {/* Close/Back button */}
              <button
                onClick={() => {
                  setActiveGenreId(null);
                  window.location.hash = "#genres";
                }}
                className="px-4 py-2 bg-zinc-950 border border-zinc-850 text-xs font-bold text-zinc-400 hover:text-white rounded-lg transition"
                id="btn-genres-clear"
              >
                Clear Focus Filter
              </button>
            </div>

            {/* Results Grid layout */}
            {matchingMovies.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-5">
                {matchingMovies.map((movie) => (
                  <div key={movie.id} className="flex justify-center">
                    <MovieCard item={movie} isSeries={false} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500">
                <p>No catalog titles loaded yet. Stay tuned!</p>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
