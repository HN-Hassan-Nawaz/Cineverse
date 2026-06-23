import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, ChevronDown, ListFilter, Star } from "lucide-react";
import MovieCard from "./MovieCard";
import { moviesData } from "../data";
import { Movie } from "../types";

export default function MoviesView() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating"); // "rating" | "year" | "title"
  const [visibleCount, setVisibleCount] = useState(12);

  const filters = ["All", "Action", "Sci-Fi", "Thriller", "Drama", "Crime", "Horror", "Romance"];

  // Filter and sort movies lists programmatically
  const filteredMovies = useMemo(() => {
    let result = [...moviesData];

    // Filter by genre
    if (selectedGenre !== "All") {
      result = result.filter(m => m.genres.includes(selectedGenre));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        m => m.title.toLowerCase().includes(q) || 
             m.director.toLowerCase().includes(q) ||
             m.genres.some(g => g.toLowerCase().includes(q))
      );
    }

    // Sort appropriately
    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
      result.sort((a, b) => b.year - a.year);
    } else if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [selectedGenre, searchQuery, sortBy]);

  const displayedMovies = filteredMovies.slice(0, visibleCount);

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300" id="view-movies">
      
      {/* Page Hero Graphic */}
      <div className="relative w-full h-[32vh] overflow-hidden bg-black flex items-center mb-8 px-4 sm:px-8 md:px-12 select-none">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&h=600&q=80"
            alt="Movies Banner"
            className="w-full h-full object-cover object-center scale-105 brightness-[0.22] blur-[1px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-1 sm:space-y-2 text-left">
          <span className="text-[10px] sm:text-xs font-black uppercase text-red-500 tracking-widest">
            Cinematic Experience
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-sans">
            Movies Catalog
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-lg leading-relaxed">
            Delve into unlimited blockbuster action, heartwarming dramas, bone-chilling thrillers, and award-winning features hand-picked by CineVerse.
          </p>
        </div>
      </div>

      {/* Interactive controls and query center */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-8 select-none">
        <div className="bg-zinc-900/60 border border-zinc-850/70 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* 1. Category filter tabs */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1" style={{ scrollbarWidth: "none" }}>
            {filters.map((gen) => (
              <button
                key={gen}
                onClick={() => {
                  setSelectedGenre(gen);
                  setVisibleCount(12);
                }}
                className={`flex-shrink-0 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedGenre === gen
                    ? "bg-red-600 text-white shadow-md shadow-red-650/10"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-850 hover:text-white"
                }`}
                id={`genre-btn-${gen.toLowerCase()}`}
              >
                {gen}
              </button>
            ))}
          </div>

          {/* 2. Search and Sort inputs */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Live catalog search filter input */}
            <div className="relative flex-1 md:flex-initial">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog..."
                className="w-full md:w-56 bg-zinc-950 border border-zinc-850 rounded-xl px-9 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-600 font-medium placeholder-zinc-500"
              />
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            </div>

            {/* Sort selector dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-zinc-950 border border-zinc-850 py-2 pl-9 pr-8 text-xs text-zinc-300 font-semibold rounded-xl focus:outline-none focus:ring-1 focus:ring-red-600 cursor-pointer"
              >
                <option value="rating">Sort by: Rating</option>
                <option value="year">Sort by: Release Year</option>
                <option value="title">Sort by: A-Z Title</option>
              </select>
              <ListFilter size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      {/* Grid listing content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none">
        
        {/* Statistics count indicator */}
        <div className="mb-4">
          <p className="text-xs text-zinc-500 font-medium">
            Showing <span className="text-zinc-300 font-bold">{filteredMovies.length}</span> titles found in catalog
          </p>
        </div>

        {/* Catalog grid */}
        {displayedMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-5">
            {displayedMovies.map((movie) => (
              <div key={movie.id} className="flex justify-center">
                <MovieCard item={movie} isSeries={false} />
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search results condition */
          <div className="py-20 text-center max-w-sm mx-auto border border-zinc-850/60 rounded-3xl bg-zinc-900/10 p-8">
            <span className="text-4xl">🎬</span>
            <h3 className="text-base font-bold text-white mt-4 uppercase tracking-wide">No Matches Found</h3>
            <p className="text-xs text-zinc-500 font-light mt-1.5 leading-relaxed">
              We couldn't locate any movies matching "{searchQuery}". Please check your spelling or experiment with other filters like "Sci-Fi" or "Action".
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedGenre("All");
              }}
              className="mt-5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold text-red-500 rounded-lg border border-zinc-800 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Simulated Infinite Load More button */}
        {filteredMovies.length > visibleCount && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount(prev => prev + 12)}
              className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white font-bold text-xs sm:text-sm rounded-xl transition cursor-pointer"
              id="btn-movies-load-more"
            >
              Load More Titles
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
