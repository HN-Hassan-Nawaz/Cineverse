import React, { useState, useEffect, useMemo } from "react";
import { Play, Plus, Check, Star, CornerDownRight, MessageSquare, PlusCircle, Sparkles, Tv, HelpCircle } from "lucide-react";
import { Movie, Series, Review, CastMember, Episode } from "../types";
import { moviesData, seriesData } from "../data";
import MovieCard from "./MovieCard";

interface MovieDetailsViewProps {
  itemId: string;
  onPlayTrailer: (item: Movie | Series) => void;
  onNavigate: (hash: string) => void;
}

export default function MovieDetailsView({ itemId, onPlayTrailer, onNavigate }: MovieDetailsViewProps) {
  // Try to locate details item in movies or series catalog
  const isSeries = itemId.startsWith("s");
  const movieItem = useMemo(() => {
    return moviesData.find(m => m.id === itemId);
  }, [itemId]);

  const seriesItem = useMemo(() => {
    return seriesData.find(s => s.id === itemId);
  }, [itemId]);

  const item = movieItem || seriesItem;

  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [reviewerName, setReviewerName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [activeTab, setActiveTab] = useState<"overflow" | "cast" | "episodes">("overflow");

  // Sync watchlist status
  useEffect(() => {
    if (!item) return;
    const checkWatchlist = () => {
      const watchlist = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
      setIsInWatchlist(watchlist.some((w: any) => w.id === item.id));
    };
    checkWatchlist();

    // Load or generate initial comments
    const initialComments = item.reviews || [
      { id: "r1", userName: "Marcus Vance", rating: 5, date: "June 14, 2026", comment: "Outstanding production! The atmospheric design was top tier." }
    ];
    setReviews(initialComments);

    const handleWatchlistChange = () => checkWatchlist();
    window.addEventListener("cineverse_watchlist_updated", handleWatchlistChange);
    return () => window.removeEventListener("cineverse_watchlist_updated", handleWatchlistChange);
  }, [item?.id]);

  // Find recommended items based on matching genres
  const recommendations = useMemo(() => {
    if (!item) return [];
    return moviesData
      .filter(m => m.id !== item.id && m.genres.some(g => item.genres.includes(g)))
      .slice(0, 6);
  }, [item?.id]);

  if (!item) {
    return (
      <div className="bg-zinc-950 text-center py-24 min-h-screen text-white select-none">
        <h3 className="text-lg font-bold">Catalog Title Not Found</h3>
        <p className="text-xs text-zinc-500 mt-2">The requested ID does not correspond to an active title.</p>
        <button
          onClick={() => onNavigate("#home")}
          className="mt-6 px-4 py-2 bg-red-655 text-xs font-bold rounded-lg cursor-pointer"
        >
          Return Home
        </button>
      </div>
    );
  }

  const toggleWatchlist = () => {
    const watchlist = JSON.parse(localStorage.getItem("cineverse_watchlist") || "[]");
    let updated;
    if (isInWatchlist) {
      updated = watchlist.filter((w: any) => w.id !== item.id);
    } else {
      updated = [...watchlist, { ...item, isSeries }];
    }
    localStorage.setItem("cineverse_watchlist", JSON.stringify(updated));
    setIsInWatchlist(!isInWatchlist);
    window.dispatchEvent(new Event("cineverse_watchlist_updated"));
  };

  // Submit comment details
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !reviewerName.trim()) return;

    const newRev: Review = {
      id: `rc_${Date.now()}`,
      userName: reviewerName.trim(),
      rating: reviewRating,
      date: "Today",
      comment: commentInput.trim()
    };

    setReviews([newRev, ...reviews]);
    setCommentInput("");
    setReviewerName("");
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 select-none" id={`details-view-${item.id}`}>
      
      {/* 1. Large Immersive Backdrop banner */}
      <div className="relative w-full h-[55vh] sm:h-[70vh] bg-zinc-950 flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={item.backdrop}
            alt={item.title}
            className="w-full h-full object-cover object-center scale-102 brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950" />
        </div>

        {/* Content summary overlay */}
        <div className="relative z-10 w-full max-w-4xl px-4 sm:px-8 md:pl-12 pb-8 pt-20 text-left">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="bg-amber-500 text-black font-black text-[9px] sm:text-xxs px-2.5 py-0.5 rounded uppercase tracking-wider">
              {item.quality} Ultra HD
            </span>
            <span className="text-[9px] sm:text-xxs bg-zinc-900 border border-zinc-700/60 text-zinc-300 px-2 py-0.5 rounded font-bold uppercase tracking-wider backdrop-blur-sm">
              {item.language}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none mb-2">
            {item.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm font-semibold text-zinc-300 mb-3.5">
            <span className="flex items-center gap-0.5 text-amber-400">
              <Star size={14} fill="currentColor" />
              {item.rating.toFixed(1)}
            </span>
            <span>{item.year}</span>
            <span>{"duration" in item ? item.duration : `${item.seasons} Seasons`}</span>
            <span className="border border-zinc-700 px-1 rounded text-[10px] bg-zinc-900 text-zinc-300">
              {item.ageRating}
            </span>
          </div>

          {/* Buttons row */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <a
              href={`#watch/${item.id}`}
              className="flex items-center gap-1.5 px-6 py-3 bg-red-650 hover:bg-red-600 text-white font-black text-xs sm:text-sm rounded-xl transition cursor-pointer shadow-lg shadow-red-650/15"
              id="details-action-play"
            >
              <Play size={14} fill="currentColor" />
              Watch Now
            </a>

            <button
              onClick={() => onPlayTrailer(item)}
              className="px-5 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-300 font-bold text-xs sm:text-sm rounded-xl transition cursor-pointer"
              id="details-action-trailer"
            >
              Play Trailer
            </button>

            {/* Watchlist toggle */}
            <button
              onClick={toggleWatchlist}
              className={`flex items-center gap-1.5 px-4 py-3 rounded-xl border transition ${
                isInWatchlist
                  ? "bg-emerald-950/40 border-emerald-505/50 text-emerald-400"
                  : "bg-zinc-950 border-zinc-850 text-zinc-300 hover:bg-zinc-900"
              }`}
              id="details-action-watchlist"
            >
              {isInWatchlist ? <Check size={14} className="stroke-[3]" /> : <Plus size={14} />}
              <span>{isInWatchlist ? "In My List" : "Add to List"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Structured Information Blocks (Bento Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-8 select-none text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Info column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Tab switch station */}
            <div className="flex border-b border-zinc-900 gap-6">
              <button
                onClick={() => setActiveTab("overflow")}
                className={`pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider relative transition-colors ${
                  activeTab === "overflow" ? "text-red-500" : "text-zinc-500 hover:text-zinc-300"
                }`}
                id="tab-btn-overflow"
              >
                Overview
                {activeTab === "overflow" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />}
              </button>
              
              <button
                onClick={() => setActiveTab("cast")}
                className={`pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider relative transition-colors ${
                  activeTab === "cast" ? "text-red-500" : "text-zinc-500 hover:text-zinc-300"
                }`}
                id="tab-btn-cast"
              >
                Cast & Production
                {activeTab === "cast" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />}
              </button>

              {isSeries && (
                <button
                  onClick={() => setActiveTab("episodes")}
                  className={`pb-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider relative transition-colors ${
                    activeTab === "episodes" ? "text-red-500" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                  id="tab-btn-episodes"
                >
                  Season Episodes
                  {activeTab === "episodes" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />}
                </button>
              )}
            </div>

            {/* TAB CONTENTS */}

            {/* 2.1 Overview Panel */}
            {activeTab === "overflow" && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <p className="text-zinc-300 text-sm leading-relaxed font-light">
                  {item.longDescription || item.description}
                </p>

                {/* Directors, release metrics list */}
                <div className="bg-zinc-900/40 border border-zinc-905 p-5 rounded-2xl grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Director</span>
                    <span className="text-zinc-200 font-semibold text-xs mt-1 block">{"director" in item ? item.director : "CineVerse Original Team"}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Release Date</span>
                    <span className="text-zinc-200 font-semibold text-xs mt-1 block">{"releaseDate" in item ? item.releaseDate : "Year " + item.year}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Genres Settings</span>
                    <span className="text-zinc-200 font-semibold text-xs mt-1 block">{item.genres.join(" / ")}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Original Audio</span>
                    <span className="text-zinc-200 font-semibold text-xs mt-1 block">Supported with Atmos Surround DTS</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2.2 Cast Panel */}
            {activeTab === "cast" && (
              <div className="animate-in fade-in duration-150">
                <span className="text-[10px] text-zinc-500 font-extrabold uppercase tracking-widest block mb-4">Lead Cast Members</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {(item.cast || []).map((cast: CastMember) => (
                    <div key={cast.id} className="bg-zinc-900/60 border border-zinc-850 p-3 rounded-xl flex items-center gap-3">
                      <img src={cast.avatarUrl} alt={cast.name} className="w-10 h-10 rounded-full object-cover shadow border border-zinc-800" referrerPolicy="no-referrer" />
                      <div className="text-left">
                        <h4 className="text-xs font-bold text-white line-clamp-1 truncate">{cast.name}</h4>
                        <p className="text-[10px] text-zinc-500 line-clamp-1 leading-normal">{cast.characterName}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2.3 TV Episodes Panel */}
            {activeTab === "episodes" && isSeries && seriesItem && (
              <div className="space-y-4 animate-in fade-in duration-155">
                <div className="grid grid-cols-1 gap-3">
                  {seriesItem.episodes.map((ep: Episode) => (
                    <a
                      key={ep.id}
                      href={`#watch/${seriesItem.id}?ep=${ep.id}`}
                      className="flex flex-col sm:flex-row gap-4 p-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850/60 rounded-xl transition duration-300"
                    >
                      <div className="relative w-full sm:w-[150px] aspect-video rounded-lg overflow-hidden bg-zinc-950 flex-shrink-0">
                        <img src={ep.stillUrl} alt={ep.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 right-2 text-[9px] bg-black/80 px-1.5 py-0.5 rounded-md text-zinc-300 tracking-wide font-mono">
                          {ep.duration}
                        </span>
                      </div>
                      <div className="flex flex-col justify-center text-left">
                        <span className="text-[9px] text-zinc-500 font-extrabold uppercase">Episode {ep.episodeNumber}</span>
                        <h4 className="text-xs sm:text-sm font-bold text-white mt-0.5">{ep.title}</h4>
                        <p className="text-xxs sm:text-xs text-zinc-400 mt-1 lines-clamp-2 leading-relaxed font-light">{ep.description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Recommender section - matching categories */}
            {recommendations.length > 0 && (
              <div className="pt-8 select-none">
                <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide border-l-2 border-red-600 pl-3 mb-5">
                  More Like This
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {recommendations.slice(0, 4).map((rec) => (
                    <div key={rec.id} className="flex justify-center">
                      <MovieCard item={rec} isSeries={false} />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Side Feedback Terminal Section */}
          <div className="lg:col-span-4 select-none">
            <div className="bg-zinc-900/60 border border-zinc-850/80 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-200 pl-2 border-l-2 border-amber-500">
                User Reviews ({reviews.length})
              </h3>

              {/* Review submit form */}
              <form onSubmit={handleSubmitReview} className="space-y-3 pt-1 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-zinc-500">Reviewer Name</label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="E.g., Clara Oswald"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-650 font-medium placeholder-zinc-650"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-zinc-500 block">Rating Stars</label>
                  <div className="flex gap-1.5 pt-0.5">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setReviewRating(stars)}
                        className={`text-sm transition-all focus:outline-none duration-150 ${
                          stars <= reviewRating ? "text-amber-400 scale-102" : "text-zinc-700"
                        }`}
                        title={`${stars} Stars`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-zinc-500">Comments Details</label>
                  <textarea
                    required
                    rows={2}
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Type feedback here..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-650 font-medium placeholder-zinc-650 leading-relaxed resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-zinc-950 hover:bg-zinc-850 hover:text-red-500 border border-zinc-800 text-zinc-300 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  id="btn-submit-review"
                >
                  <PlusCircle size={13} />
                  <span>Submit Comment</span>
                </button>
              </form>

              {/* Feed items list */}
              <div className="space-y-3 pt-3 border-t border-zinc-850 max-h-64 overflow-y-auto pr-1 scrollbar-none" style={{ scrollbarWidth: "none" }}>
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-3 bg-zinc-950 rounded-xl space-y-1.5 text-left border border-zinc-900/60">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-200">{rev.userName}</span>
                      <span className="text-[9px] text-zinc-500">{rev.date}</span>
                    </div>

                    <div className="flex text-amber-500 text-[10px] font-bold gap-0.5">
                      <span>★</span>
                      <span>{rev.rating}</span>
                    </div>

                    <p className="text-xxs sm:text-xs text-zinc-400 leading-relaxed font-light">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
