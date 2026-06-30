import React from "react";
import HeroBanner from "./HeroBanner";
import MovieCarousel from "./MovieCarousel";
import { moviesData, seriesData, genresData, continueWatchingMock, pricingPlans } from "../data";
import { Play, Info, Flame, Eye, Sparkles, Check, ChevronRight } from "lucide-react";
import { Movie, Series } from "../types";

interface HomeViewProps {
  onPlayTrailer: (item: Movie | Series) => void;
  onNavigate: (hash: string) => void;
}

export default function HomeView({ onPlayTrailer, onNavigate }: HomeViewProps) {
  // Filter appropriate datasets
  const featuredMovie = moviesData.find(m => m.isFeatured) || moviesData[0];
  const trendingNow = moviesData.filter(m => m.isTrending);
  const newReleases = moviesData.filter(m => m.isNew);
  const topRated = moviesData.filter(m => m.rating >= 8.5);
  const actionMovies = moviesData.filter(m => m.genres.includes("Action"));
  const sciFiMovies = moviesData.filter(m => m.genres.includes("Sci-Fi"));
  const recommendedMovies = moviesData.slice(8, 14);

  // Map continue watching progress
  const continueWatchingItems = continueWatchingMock.map(progressItem => {
    const matchedMovie = moviesData.find(m => m.id === progressItem.movieId);
    return {
      movie: matchedMovie,
      progress: progressItem.progress,
      timeLeft: progressItem.timeLeft
    };
  }).filter(c => c.movie !== undefined) as { movie: Movie; progress: number; timeLeft: string }[];

  // Select a second featured movie for the mid-page Bento container (e.g. "Neon Skyline" id: "m2")
  const bentoMovie = moviesData.find(m => m.id === "m2") || moviesData[1];

  return (
    <div className="bg-[#050505] pb-12 animate-in fade-in duration-500 overflow-hidden" id="view-home">
      
      {/* 1. Large Cinematic Hero Block */}
      <HeroBanner 
        movie={featuredMovie} 
        onPlayTrailer={() => onPlayTrailer(featuredMovie)} 
      />

      {/* Spacing Offset layer */}
      <div className="relative z-20 -mt-16 sm:-mt-24 md:-mt-28 space-y-2 sm:space-y-4">
        
        {/* 2. Continue Watching progress row (Simulated Local Engine) */}
        {continueWatchingItems.length > 0 && (
          <div className="px-4 sm:px-8 md:px-12 select-none mb-6">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-zinc-300 tracking-wide border-l-2 border-[#E50914] pl-2 sm:pl-3 uppercase mb-4">
              Continue Watching
            </h3>
            <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto scrollbar-none py-1.5" style={{ scrollbarWidth: 'none' }}>
              {continueWatchingItems.map(({ movie, progress, timeLeft }) => (
                <div
                  key={movie.id}
                  className="relative flex-shrink-0 w-[160px] sm:w-[200px] md:w-[240px] bg-[#141414] border border-white/5 rounded-xl overflow-hidden group hover:border-[#E50914] transition duration-300 cursor-pointer shadow-md"
                  onClick={() => onNavigate(`#watch/${movie.id}`)}
                  id={`cont-watch-${movie.id}`}
                >
                  {/* Backdrop */}
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img
                      src={movie.backdrop}
                      alt={movie.title}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {/* Hover overlay button style */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="p-2.5 bg-red-650 hover:bg-red-600 rounded-full text-white shadow-lg shadow-red-600/30">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </div>
                  </div>

                  {/* Title and duration banner */}
                  <div className="p-2.5 sm:p-3 text-left">
                    <h4 className="text-[10px] sm:text-xs font-bold text-white line-clamp-1 truncate">{movie.title}</h4>
                    <p className="text-[9px] sm:text-[10px] text-zinc-500 font-medium mt-0.5">{timeLeft}</p>
                  </div>

                  {/* Red progress line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800">
                    <div 
                      className="h-full bg-red-605 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Carousels Track lists */}
        <MovieCarousel title="Trending Now" items={trendingNow} />
        <MovieCarousel title="New Releases" items={newReleases} />
        <MovieCarousel title="Top Rated Classics" items={topRated} />
      </div>

      {/* 4. Visually rich Mid-Page Featured Movie Bento element */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-8 sm:my-12 md:my-16 select-none animate-in fade-in">
        <div className="relative bg-[#141414] border border-white/5 overflow-hidden rounded-2xl sm:rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 p-4 sm:p-6 md:p-8 lg:p-10 hover:border-[#E50914] transition duration-300">
          {/* Backdrop on mobile, visual graphic column on desktop */}
          <div className="md:col-span-6 relative aspect-video md:aspect-auto rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-white/5">
            <img
              src={bentoMovie.backdrop}
              alt={bentoMovie.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:hidden" />
          </div>

          <div className="md:col-span-6 flex flex-col justify-center text-left space-y-3 sm:space-y-4 md:pl-4">
            <span className="flex items-center gap-1.5 text-[9px] sm:text-[10px] md:text-xxs text-amber-400 font-extrabold uppercase tracking-widest">
              <Sparkles size={10} sm:size={12} />
              Critic's Highly Recommended Selection
            </span>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight line-clamp-2">
                {bentoMovie.title}
              </h2>
              <p className="text-[10px] sm:text-xs font-semibold text-zinc-400">
                Directed by <span className="text-zinc-200 font-bold">{bentoMovie.director}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-zinc-400 font-medium">
              <span className="text-amber-400 font-bold flex items-center gap-0.5">★ {bentoMovie.rating}</span>
              <span>{bentoMovie.year}</span>
              <span>{bentoMovie.duration}</span>
              <span className="border border-white/5 font-extrabold text-[9px] sm:text-[10px] px-1 py-0.2 rounded scale-90 text-zinc-300 bg-white/5">
                {bentoMovie.ageRating}
              </span>
            </div>

            <p className="text-[10px] sm:text-xs md:text-sm text-zinc-300 font-light leading-relaxed line-clamp-3">
              {bentoMovie.longDescription}
            </p>

            {/* Cast preview snippet */}
            <div className="space-y-2">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-zinc-500">Starring Leads</p>
              <div className="flex items-center gap-2 sm:gap-3">
                {bentoMovie.cast.slice(0, 3).map((act) => (
                  <div key={act.id} className="flex items-center gap-1.5 bg-[#050505]/80 rounded-full pl-1 pr-2.5 py-0.5 border border-white/5">
                    <img src={act.avatarUrl} alt={act.name} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full object-cover" />
                    <span className="text-[9px] sm:text-[10px] font-bold text-zinc-300 truncate max-w-[60px] sm:max-w-[80px]">{act.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2">
              <button
                onClick={() => onNavigate(`#watch/${bentoMovie.id}`)}
                className="flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-[#E50914] hover:bg-[#B30710] rounded-xl text-white font-bold text-[10px] sm:text-xs md:text-sm transition shadow-lg shadow-[#E50914]/10 cursor-pointer"
                id={`btn-watch-bento-${bentoMovie.id}`}
              >
                <Play size={12} sm:size={14} fill="currentColor" />
                Play Feature
              </button>
              <button
                onClick={() => onPlayTrailer(bentoMovie)}
                className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 bg-[#050505] hover:bg-[#141414] border border-white/5 rounded-xl text-zinc-300 hover:text-white font-bold text-[10px] sm:text-xs md:text-sm transition"
                id={`btn-trailer-bento-${bentoMovie.id}`}
              >
                Preview Snippet
              </button>
              <button
                onClick={() => onNavigate(`#movie/${bentoMovie.id}`)}
                className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 bg-white/10 hover:bg-white/20 border border-white/5 rounded-xl text-zinc-300 font-bold text-[10px] sm:text-xs md:text-sm transition"
                id={`btn-details-bento-${bentoMovie.id}`}
              >
                Full Summary
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Additional Categorizations Rows */}
      <div className="space-y-2 sm:space-y-4">
        <MovieCarousel title="Sci-Fi Marvels" items={sciFiMovies} />
        <MovieCarousel title="Action & Combat Thrillers" items={actionMovies} />
        <MovieCarousel title="Curated Picks For You" items={recommendedMovies} />
      </div>

      {/* 6. Dynamic Grid Genres Navigator Component */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-8 sm:my-12 select-none text-left">
        <div className="mb-4 sm:mb-6">
          <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white tracking-wide border-l-2 border-red-600 pl-2 sm:pl-3 uppercase font-sans">
            Explore Atmospheric Genres
          </h3>
          <p className="text-[10px] sm:text-xs text-zinc-500 font-light mt-1 pl-3.5">
            Decide by visual moods and professional story settings of your favorite films.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {genresData.slice(0, 8).map((gen) => (
            <div
              key={gen.id}
              onClick={() => onNavigate(`#genres?id=${gen.id}`)}
              className="relative aspect-[16/10] bg-[#141414] border border-white/5 rounded-xl sm:rounded-2xl p-3 sm:p-4 overflow-hidden group cursor-pointer hover:border-[#E50914] hover:scale-[1.02] transition duration-300 shadow-md"
              id={`genre-pill-${gen.id}`}
            >
              {/* Blur backdrop graphic */}
              <div className="absolute inset-0 z-0">
                <img
                  src={gen.backdrop}
                  alt={gen.name}
                  className="w-full h-full object-cover brightness-[0.22] blur-[1px] group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
              </div>

              {/* Title & Count Info */}
              <div className="relative z-10 h-full flex flex-col justify-between items-start text-left">
                <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider text-[#E50914] bg-red-950/50 border border-red-900/40 rounded px-2 sm:px-2.5 py-0.5 leading-snug">
                  {gen.count} titles
                </span>
                <div className="mt-3 sm:mt-4">
                  <h4 className="text-[10px] sm:text-xs md:text-sm font-bold text-white tracking-wide uppercase font-sans">{gen.name}</h4>
                  <p className="text-[8px] sm:text-[10px] text-zinc-400 font-light line-clamp-1 leading-normal sm:line-clamp-2 mt-0.5">{gen.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Subscriptions Pitch call-to-action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-8 sm:my-12 select-none animate-in fade-in">
        <div className="relative rounded-2xl sm:rounded-3xl bg-[#141414] border border-white/5 p-6 sm:p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 overflow-hidden">
          {/* Subtle light effects */}
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-red-650/5 rounded-full blur-[60px] sm:blur-[80px]" />
          
          <div className="relative z-10 space-y-2 max-w-xl">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-white leading-normal uppercase">
              Unlimited entertainment, anytime.
            </h2>
            <p className="text-zinc-400 text-[10px] sm:text-xs md:text-sm font-light leading-relaxed">
              Stream movies, series, and exclusive originals with a cinematic experience designed for every screen. Start today. Cancel anytime.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate("#pricing")}
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-[#E50914] hover:bg-[#B30710] active:scale-95 transition text-white font-black text-[10px] sm:text-xs md:text-sm rounded-xl shadow-lg shadow-[#E50914]/15 cursor-pointer"
              id="cta-view-plans"
            >
              View Plans & Options
            </button>
            <button
              onClick={() => onNavigate("#signup")}
              className="flex items-center gap-1 px-4 py-2.5 sm:px-5 sm:py-3 bg-[#050505] hover:bg-white/5 border border-white/5 text-zinc-200 hover:text-white font-bold text-[10px] sm:text-xs md:text-sm rounded-xl transition cursor-pointer"
              id="cta-start-watching"
            >
              Register Account
              <ChevronRight size={12} sm:size={14} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
