import React, { useState, useEffect } from "react";
import { List, Trash2, ShieldAlert, Film, ChevronRight, Play } from "lucide-react";
import MovieCard from "./MovieCard";
import { moviesData } from "../data";
import { Movie, Series } from "../types";

export default function WatchlistView() {
  const [watchlist, setWatchlist] = useState<(Movie | Series)[]>([]);

  // Core syncing function
  const syncWatchlist = () => {
    const list = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
    setWatchlist(list);
  };

  useEffect(() => {
    syncWatchlist();

    const handleWatchlistChange = () => syncWatchlist();
    window.addEventListener("cineverse_watchlist_updated", handleWatchlistChange);
    return () => window.removeEventListener("cineverse_watchlist_updated", handleWatchlistChange);
  }, []);

  const handleClearWatchlist = () => {
    localStorage.setItem("cineverse_watchlist", "[]");
    setWatchlist([]);
    window.dispatchEvent(new Event("cineverse_watchlist_updated"));
  };

  // Curated picks to show if empty
  const suggestions = moviesData.slice(3, 9);

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 select-none" id="view-watchlist">
      
      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-8 text-left border-b border-zinc-900 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2 font-sans">
            <List className="text-red-500" />
            My Watchlist
          </h1>
          <p className="text-xs text-zinc-500 font-light mt-1">
            Articles and episodes flagged for future streaming across connected devices.
          </p>
        </div>

        {watchlist.length > 0 && (
          <button
            onClick={handleClearWatchlist}
            className="px-4 py-2 bg-zinc-90 border border-zinc-900 hover:bg-zinc-900 text-xs font-bold text-red-500 rounded-lg transition"
            id="btn-clear-all-watchlist"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Grid listing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none text-left">
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-5">
            {watchlist.map((item) => (
              <div key={item.id} className="relative flex justify-center group/wl-item">
                <MovieCard item={item} isSeries={"seasons" in item} />
              </div>
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="space-y-12 animate-in fade-in">
            <div className="text-center py-20 max-w-sm mx-auto border border-zinc-900 bg-zinc-900/10 rounded-3xl p-8 shadow-xl">
              <Film size={34} className="text-zinc-605 mx-auto" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mt-4">Your watchlist of bookmarks is empty</h3>
              <p className="text-xs text-zinc-500 font-light leading-relaxed mt-2.5 max-w-xs mx-auto">
                Discover trending films, categories, or releases and touch "+" to bookmark items dynamically on local state.
              </p>
              <a
                href="#movies"
                className="inline-flex items-center gap-1 mt-6 px-4 py-2 bg-red-650 hover:bg-red-600 text-white text-xs font-bold rounded-lg transition"
              >
                Go to movies
                <ChevronRight size={12} />
              </a>
            </div>

            {/* Recs for empty state */}
            <div>
              <div className="mb-6">
                <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide border-l-2 border-red-600 pl-2 sm:pl-3">
                  Highly matches you
                </h3>
                <p className="text-xs text-zinc-500 font-light mt-1 pl-3.5">
                  Try adding some of these featured selections to your watchlist file.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {suggestions.map((sug) => (
                  <div key={sug.id} className="scale-95 hover:scale-100 transition duration-300">
                    <MovieCard item={sug} isSeries={false} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
