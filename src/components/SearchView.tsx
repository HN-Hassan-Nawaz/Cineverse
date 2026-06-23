import React, { useState, useEffect, useMemo } from "react";
import { Search, Sparkles, CornerDownRight, Flame, Film } from "lucide-react";
import MovieCard from "./MovieCard";
import { moviesData, seriesData, searchSuggestions } from "../data";
import { Movie, Series } from "../types";

interface SearchViewProps {
  initialQuery?: string;
}

export default function SearchView({ initialQuery = "" }: SearchViewProps) {
  const [query, setQuery] = useState(initialQuery);

  // Sync initial query
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  // Combine movies and series for massive global search indexing
  const combinedCatalog = useMemo(() => {
    return [...moviesData, ...seriesData];
  }, []);

  // Filter items matching query string
  const results = useMemo(() => {
    if (!query.trim()) return [];
    
    const q = query.toLowerCase().trim();
    return combinedCatalog.filter(
      item => item.title.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q) ||
              item.genres.some(g => g.toLowerCase().includes(q))
    );
  }, [query, combinedCatalog]);

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 select-none" id="view-search">
      
      {/* 1. Dynamic query input bar box */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 mb-8 select-none">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles, series, directors, or specific genres..."
            className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-2xl px-12 py-3.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-650 font-medium placeholder-zinc-500 shadow-xl"
            id="search-main-input"
          />
          <Search size={18} className="absolute left-4.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition text-xs font-bold"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* 2. Search suggestions and trending pill tags */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 mb-10 select-none text-left">
        <div className="space-y-3">
          <span className="text-[10px] sm:text-xs font-black text-zinc-500 uppercase tracking-wider flex items-center gap-1">
            <Sparkles size={12} className="text-amber-500 animate-spin-slow" />
            Suggested Search Phrases
          </span>
          <div className="flex flex-wrap gap-2 pt-0.5">
            {searchSuggestions.map((sug) => (
              <button
                key={sug}
                onClick={() => {
                  setQuery(sug);
                  window.location.hash = `#search?q=${encodeURIComponent(sug)}`;
                }}
                className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold rounded-lg border border-zinc-85">
                {sug}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Search results section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none text-left">
        {query ? (
          <div>
            <h3 className="text-xs font-bold uppercase text-zinc-500 tracking-wider mb-5">
              Matched results for "{query}" ({results.length} found)
            </h3>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-5">
                {results.map((item) => (
                  <div key={item.id} className="flex justify-center animate-in zoom-in duration-200">
                    <MovieCard item={item} isSeries={"seasons" in item} />
                  </div>
                ))}
              </div>
            ) : (
              /* Search Empty state */
              <div className="text-center py-20 bg-zinc-90 w-full max-w-sm mx-auto border border-zinc-850 rounded-3xl p-8 mt-6">
                <span className="text-4xl">🍿</span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wide mt-4">No results found</h4>
                <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mt-2 font-light">
                  Experiment browsing with simpler keywords on our list of recommendations above.
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Initial search tutorial panel */
          <div className="py-16 text-center max-w-md mx-auto border border-zinc-900 bg-zinc-900/10 rounded-3xl p-8">
            <Film size={34} className="text-zinc-700 mx-auto" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mt-4">Unravel CineVerse Library</h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-light mt-2 max-w-sm">
              Enter any query regarding film summaries, actors, specific seasons, genres settings, or title directories using the bar above.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
