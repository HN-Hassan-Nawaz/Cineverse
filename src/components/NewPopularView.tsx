import React, { useState } from "react";
import { Sparkles, Calendar, TrendingUp, HelpCircle, BellRing, Play } from "lucide-react";
import MovieCard from "./MovieCard";
import { moviesData, seriesData } from "../data";
import { Movie, Series } from "../types";

export default function NewPopularView() {
  const [remindedList, setRemindedList] = useState<string[]>([]);

  // Split datasets appropriately
  const newThisWeek = moviesData.filter(m => m.isNew).slice(0, 6);
  const recentlyAdded = [...moviesData].reverse().slice(0, 6);

  // Top 10 trending items combined
  const top10List = [...moviesData, ...seriesData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10);

  // Coming soon mock elements
  const comingSoon = [
    {
      id: "cs1",
      title: "Zero Hour",
      backdrop: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=800&h=450&q=80",
      release: "Friday, June 26",
      genres: ["Thriller", "Drama"],
      synopsis: "A high-tension political lockout forces the administration into emergency sub-surface bunkers after satellites go silent."
    },
    {
      id: "cs2",
      title: "Broken Orbit: Reconnect",
      backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&h=450&q=80",
      release: "July 12, 2026",
      genres: ["Sci-Fi", "Adventure"],
      synopsis: "Returning crew members face complex docking puzzles when an AI pilot locks down the orbital refinery."
    },
    {
      id: "cs3",
      title: "Shadow Protocol 2",
      backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&h=450&q=80",
      release: "August 04, 2026",
      genres: ["Action", "Cyberpunk"],
      synopsis: "Marcus Vance heads deep into high-altitude sky lounges to trace neural security pins before they are wiped."
    }
  ];

  const handleToggleReminder = (id: string) => {
    if (remindedList.includes(id)) {
      setRemindedList(remindedList.filter(item => item !== id));
    } else {
      setRemindedList([...remindedList, id]);
    }
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 select-none" id="view-new-popular">
      
      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-8 select-none">
        <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2 font-sans border-b border-zinc-900 pb-3">
          <TrendingUp className="text-red-500 animate-pulse" />
          New & Popular Releases
        </h1>
      </div>

      {/* 1. Curated Top 10 Row - Netflix-style large rank indicators */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-10 overflow-hidden select-none">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide border-l-2 border-red-650 pl-2 sm:pl-3">
              Top 10 Today
            </h3>
            <p className="text-xxs sm:text-xs text-zinc-500 font-light mt-1 pl-3">
              Worldwide trending rankings compiled live for active profiles.
            </p>
          </div>
        </div>

        {/* Top 10 Flex Track with styled ranks */}
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto scrollbar-none py-4 px-2" style={{ scrollbarWidth: "none" }}>
          {top10List.map((item, index) => (
            <div key={item.id} className="relative flex items-center flex-shrink-0 group pl-10 md:pl-16 pr-4 mr-2" id={`top10-item-${index + 1}`}>
              
              {/* Giant Numeric Outline Styling */}
              <span className="absolute left-0 bottom-[-5px] sm:bottom-[-15px] text-7xl sm:text-8xl md:text-9xl font-black text-zinc-900 hover:text-zinc-800 tracking-tighter cursor-default font-sans select-none pointer-events-none transition duration-300 leading-none" style={{ WebkitTextStroke: "1.5px #52525B" }}>
                {index + 1}
              </span>

              {/* Poster card itself */}
              <div className="relative z-10 shadow-2xl hover:scale-105 duration-300">
                <MovieCard item={item} isSeries={"seasons" in item} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Grid split - New & Recently Added */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-10 select-none text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* New This Week */}
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide border-l-2 border-amber-500 pl-2 sm:pl-3 mb-5">
              New This Week
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {newThisWeek.map((movie) => (
                <div key={movie.id} className="flex justify-center">
                  <MovieCard item={movie} isSeries={false} />
                </div>
              ))}
            </div>
          </div>

          {/* Recently Added */}
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide border-l-2 border-red-650 pl-2 sm:pl-3 mb-5">
              Recently Added Catalog
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {recentlyAdded.map((movie) => (
                <div key={movie.id} className="flex justify-center">
                  <MovieCard item={movie} isSeries={false} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* 3. Coming Soon - Tense trailers & launch alerts layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-12 select-none text-left">
        <div className="mb-6">
          <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide border-l-2 border-amber-500 pl-3">
            Coming Soon to CineVerse
          </h3>
          <p className="text-xs text-zinc-500 font-light pl-3.5 mt-1">
            Turn on release reminders to receive automated alerts on active profiles.
          </p>
        </div>

        {/* Coming soon columns cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {comingSoon.map((cs) => {
            const hasReminder = remindedList.includes(cs.id);
            return (
              <div key={cs.id} className="bg-zinc-900/50 border border-zinc-850 rounded-2xl overflow-hidden hover:border-zinc-800 transition shadow-lg flex flex-col justify-between" id={`coming-soon-card-${cs.id}`}>
                
                {/* Backdrop mock */}
                <div className="relative aspect-video bg-zinc-950 overflow-hidden">
                  <img src={cs.backdrop} alt={cs.title} className="w-full h-full object-cover brightness-50" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-3 left-3 bg-zinc-950/85 border border-zinc-800 text-[10px] text-zinc-200 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider flex items-center gap-1">
                    <Calendar size={10} className="text-amber-500" />
                    {cs.release}
                  </span>
                </div>

                {/* Info and action */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide uppercase">{cs.title}</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cs.genres.map((g, idx) => (
                        <span key={idx} className="text-[9px] text-zinc-400 bg-zinc-900 border border-zinc-850 px-2 py-0.2 rounded-full">
                          {g}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-zinc-400 font-light mt-3 leading-relaxed">
                      {cs.synopsis}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-zinc-850/60 text-center flex items-center justify-between gap-3">
                    <button
                      onClick={() => handleToggleReminder(cs.id)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        hasReminder
                          ? "bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-900/40"
                          : "bg-zinc-950 hover:bg-zinc-800 border border-zinc-850 text-zinc-300"
                      }`}
                      id={`reminder-btn-${cs.id}`}
                    >
                      <BellRing size={12} className={hasReminder ? "text-emerald-400" : ""} />
                      <span>{hasReminder ? "Reminder Active" : "Remind Me"}</span>
                    </button>
                    
                    <button
                      className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 rounded-xl"
                      title="Preview details tease"
                    >
                      Tease
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
