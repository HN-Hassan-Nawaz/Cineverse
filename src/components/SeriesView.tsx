import React, { useState } from "react";
import { Play, Sparkles, Tv, List, ChevronRight, Star } from "lucide-react";
import MovieCard from "./MovieCard";
import { seriesData } from "../data";
import { Series, Episode } from "../types";

export default function SeriesView() {
  const [selectedSeries, setSelectedSeries] = useState<Series>(seriesData[0]);
  const [activeSeason, setActiveSeason] = useState(1);

  // Filter episodes for the active season
  const activeSeasonEpisodes = selectedSeries.episodes.filter(ep => ep.season === activeSeason);

  // Selected series cast preview
  const castList = selectedSeries.cast || [];

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300" id="view-series">
      
      {/* 1. Large Immersive TV Hero for "Active Selected Show" */}
      <div className="relative w-full h-[55vh] sm:h-[70vh] bg-zinc-950 flex flex-col justify-end overflow-hidden select-none">
        <div className="absolute inset-0">
          <img
            src={selectedSeries.backdrop}
            alt={selectedSeries.title}
            className="w-full h-full object-cover object-center scale-105 brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950" />
        </div>

        <div className="relative z-10 w-full max-w-4xl px-4 sm:px-8 md:pl-12 pb-8 pt-20 text-left">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="flex items-center gap-1 bg-red-600 text-white font-extrabold text-[9px] sm:text-xxs px-2 py-0.5 rounded uppercase tracking-wider">
              <Tv size={10} />
              CineVerse Prime Show
            </span>
            <span className="text-[9px] sm:text-xxs bg-zinc-900 border border-zinc-700/60 text-zinc-300 px-2 py-0.5 rounded font-bold uppercase tracking-wider backdrop-blur-sm">
              {selectedSeries.quality}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none mb-2">
            {selectedSeries.title}
          </h2>

          <div className="flex items-center gap-3.5 text-xs sm:text-sm font-semibold text-zinc-300 mb-3.5">
            <span className="flex items-center gap-0.5 text-amber-400">
              <Star size={14} fill="currentColor" />
              {selectedSeries.rating.toFixed(1)}
            </span>
            <span>{selectedSeries.year}</span>
            <span>{selectedSeries.seasons} Seasons Available</span>
            <span className="border border-zinc-700 px-1 rounded text-[10px] bg-zinc-900 text-zinc-300">
              {selectedSeries.ageRating}
            </span>
          </div>

          <p className="text-zinc-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-light drop-shadow">
            {selectedSeries.description}
          </p>

          <div className="flex items-center gap-3 mt-6">
            <a
              href={`#watch/${selectedSeries.id}`}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-red-650 hover:bg-red-600 text-white font-black text-xs sm:text-sm rounded-xl transition cursor-pointer shadow-lg shadow-red-650/15"
              id="series-watch-now"
            >
              <Play size={14} fill="currentColor" />
              Stream Episode 1
            </a>
            <a
              href={`#movie/${selectedSeries.id}`}
              className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-bold text-xs sm:text-sm rounded-xl transition"
            >
              More Details
            </a>
          </div>
        </div>
      </div>

      {/* 2. Episode Selection Section (Interactive High-Fidelity) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-10 select-none text-left">
        <div className="border border-zinc-900 bg-zinc-900/10 p-5 sm:p-7 rounded-3xl">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-850 pb-4 gap-4 mb-5">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                <List size={16} className="text-red-500" />
                Episodes Interactive Track
              </h3>
              <p className="text-xxs sm:text-xs text-zinc-500 mt-1">
                Browse seasons and click episodes to immediately jump into CineVerse mock player.
              </p>
            </div>

            {/* Simulated Season pills switch */}
            <div className="flex items-center gap-2">
              <span className="text-xxs text-zinc-400 font-bold uppercase mr-1">Season</span>
              {Array.from({ length: selectedSeries.seasons }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSeason(idx + 1)}
                  className={`px-3 py-1 text-xs font-bold rounded ${
                    activeSeason === idx + 1
                      ? "bg-amber-500 text-black font-extrabold"
                      : "bg-zinc-900 hover:bg-zinc-800 text-zinc-400"
                  }`}
                  id={`btn-season-${idx + 1}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Episode Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {activeSeasonEpisodes.map((ep) => (
              <a
                key={ep.id}
                href={`#watch/${selectedSeries.id}?ep=${ep.id}`}
                className="group flex flex-col sm:flex-row gap-4 p-3 bg-zinc-950/60 rounded-2xl border border-zinc-850/30 hover:border-zinc-8c hover:scale-[1.01] transition duration-300"
                id={`ep-link-${ep.id}`}
              >
                {/* Episode still frame */}
                <div className="relative w-full sm:w-[170px] aspect-[16/9] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-850 flex-shrink-0">
                  <img src={ep.stillUrl} alt={ep.title} className="w-full h-full object-cover group-hover:scale-105 duration-300" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 bg-red-650 rounded-full text-white">
                      <Play size={12} fill="currentColor" />
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 text-[9px] bg-black/70 px-1.5 py-0.5 rounded text-zinc-300">
                    {ep.duration}
                  </span>
                </div>

                {/* Details text */}
                <div className="flex flex-col justify-center text-left">
                  <span className="text-[9px] text-zinc-500 font-extrabold uppercase">
                    Episode {ep.episodeNumber}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide group-hover:text-red-500 transition mt-0.5">
                    {ep.title}
                  </h4>
                  <p className="text-xxs sm:text-xs text-zinc-400 font-light line-clamp-2 leading-relaxed mt-1.5">
                    {ep.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>

      {/* 3. Catalog Grid of All 12 Series */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none text-left">
        <div className="mb-6">
          <h3 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wide border-l-2 border-red-600 pl-2 sm:pl-3 uppercase font-sans">
            Series & Season Shows Grid
          </h3>
          <p className="text-xs text-zinc-500 font-light mt-1 pl-3.5">
            Click on a series tile to load its layout, seasons, and episodes above.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-5">
          {seriesData.map((item) => {
            const isCurrent = item.id === selectedSeries.id;
            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedSeries(item);
                  setActiveSeason(1);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative rounded-2xl overflow-hidden transition cursor-pointer p-0.5 ${
                  isCurrent ? "bg-gradient-to-b from-red-650 to-amber-500 shadow-xl shadow-red-950/20" : ""
                }`}
                id={`series-select-card-${item.id}`}
              >
                <div className="bg-zinc-950 rounded-1.5xl overflow-hidden h-full">
                  <MovieCard item={item} isSeries={true} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
