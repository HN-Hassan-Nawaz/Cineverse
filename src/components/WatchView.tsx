import React, { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize2, Settings, List, Tv, ShieldAlert, Sparkles } from "lucide-react";
import { Movie, Series, Episode } from "../types";
import { moviesData, seriesData } from "../data";
import MovieCard from "./MovieCard";

interface WatchViewProps {
  itemId: string;
  onNavigate: (hash: string) => void;
}

export default function WatchView({ itemId, onNavigate }: WatchViewProps) {
  // Find item
  const isSeries = itemId.startsWith("s");
  const movieItem = moviesData.find(m => m.id === itemId);
  const seriesItem = seriesData.find(s => s.id === itemId);
  const item = movieItem || seriesItem;

  const [activeEpisode, setActiveEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(12); // Simulated starting second
  const [duration, setDuration] = useState(3600); // Simulated duration limit (1 hour)

  // Configure initial episode
  useEffect(() => {
    if (seriesItem && seriesItem.episodes.length > 0) {
      // Check query string for specific episode
      const hash = window.location.hash;
      const match = hash.match(/[?&]ep=([^&]+)/);
      const epId = match ? match[1] : null;
      const matchedEp = seriesItem.episodes.find(e => e.id === epId);
      setActiveEpisode(matchedEp || seriesItem.episodes[0]);
    } else {
      setActiveEpisode(null);
    }
  }, [seriesItem, itemId]);

  // Simulated playback time incrementer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  if (!item) {
    return (
      <div className="bg-zinc-950 text-center py-24 min-h-screen text-white select-none">
        <h3 className="text-lg font-bold">Catalog Title Not Found</h3>
        <p className="text-xs text-zinc-500 mt-2">The requested ID does not correspond to an active title.</p>
        <button
          onClick={() => onNavigate("#home")}
          className="mt-6 px-4 py-2 bg-red-655 text-xs font-bold rounded-lg"
        >
          Return Home
        </button>
      </div>
    );
  }

  // Format display seconds
  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    const formattedMins = mins < 10 ? `0${mins}` : mins;
    const formattedSecs = secs < 10 ? `0${secs}` : secs;

    if (hrs > 0) {
      return `${hrs}:${formattedMins}:${formattedSecs}`;
    }
    return `${mins}:${formattedSecs}`;
  };

  // Recommendations other than active item
  const otherRecs = moviesData.filter(m => m.id !== item.id).slice(0, 4);

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 select-none" id={`watching-${item.id}`}>
      
      {/* 1. Large immersive dark room simulator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none">
        
        {/* Connection simulator banner */}
        <div className="bg-yellow-950/30 border border-yellow-800/40 p-4 rounded-2xl mb-5 flex items-center gap-3.5 text-left">
          <ShieldAlert className="text-yellow-500 flex-shrink-0" size={18} />
          <div>
            <span className="text-[10px] md:text-xxs font-black text-yellow-500 uppercase tracking-widest block">Simulation Warning</span>
            <p className="text-xxs sm:text-xs text-yellow-500/80 font-semibold leading-relaxed">
              Video player preview only — streaming backend not connected. All media is static-mocked for front-end demonstration of the CineVerse experience.
            </p>
          </div>
        </div>

        {/* Cinematic Player Container */}
        <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-zinc-850 group-hud">
          {/* Backdrop layer */}
          <img
            src={activeEpisode ? activeEpisode.stillUrl : item.backdrop}
            alt={item.title}
            className={`w-full h-full object-cover transition-all duration-1000 ${
              isPlaying ? "brightness-[0.45] scale-102" : "brightness-[0.2]"
            }`}
            referrerPolicy="no-referrer"
          />

          {/* Central Play/Pause prompt overlay */}
          {!isPlaying && (
            <div 
              className="absolute inset-0 flex items-center justify-center cursor-pointer z-10"
              onClick={() => setIsPlaying(true)}
            >
              <span className="p-5 sm:p-6 bg-red-600 rounded-full text-white shadow-2xl shadow-red-650/40 animate-pulse hover:scale-105 duration-200">
                <Play size={28} fill="currentColor" />
              </span>
            </div>
          )}

          {/* Dynamic player controls panel (Bottom HUD) */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black via-black/90 to-transparent pt-12">
            
            {/* Title / meta */}
            <div className="text-left mb-4 select-none">
              <span className="text-[9px] text-red-500 font-extrabold uppercase tracking-widest pl-1.5 border-l-2 border-red-500">
                NOW CASTING {isSeries ? "EPISODE" : "THEATRICAL FILM"}
              </span>
              <h1 className="text-base sm:text-xl font-black text-white uppercase tracking-tight mt-1">
                {item.title} {activeEpisode && `— Season ${activeEpisode.season} Episode ${activeEpisode.episodeNumber}: ${activeEpisode.title}`}
              </h1>
            </div>

            {/* Subtitles mockup */}
            {isPlaying && (
              <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 text-center pointer-events-none drop-shadow-md">
                <div className="bg-black/75 text-white border border-zinc-900 rounded px-3 py-1 text-xs md:text-sm font-medium">
                  {isSeries ? "[Subtitles synchronizing...]" : "[Instrumental intro playing...]"}
                </div>
              </div>
            )}

            {/* Playback seeking timeline slider */}
            <div className="relative w-full h-1 bg-zinc-805 rounded-full mb-4 cursor-pointer group">
              <div 
                className="absolute left-0 top-0 h-full bg-red-605 rounded-full pointer-events-none transition-all duration-300"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>

            {/* Buttons station */}
            <div className="flex items-center justify-between">
              
              {/* Left hand controls */}
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 sm:p-2.5 bg-white text-black hover:bg-red-600 hover:text-white rounded-full transition cursor-pointer"
                  id="btn-play-theater"
                >
                  {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                </button>

                <button
                  onClick={() => setCurrentTime(12)}
                  className="p-2 text-zinc-400 hover:text-white transition cursor-pointer"
                  title="Re-run segment"
                >
                  <RotateCcw size={16} />
                </button>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-zinc-400 hover:text-white transition cursor-pointer"
                  id="btn-mute-theater"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>

              {/* Right hand controls */}
              <div className="flex items-center gap-4">
                <span className="font-mono text-xxs sm:text-xs text-zinc-400 tracking-wider">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                <button className="p-2 text-zinc-400 hover:text-white transition" title="Adjust details">
                  <Settings size={16} />
                </button>

                <button className="p-2 text-zinc-400 hover:text-white transition" title="Fullscreen modes">
                  <Maximize2 size={15} />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* 2. Series Episode list (Only displayed if it's a TV Show) */}
      {isSeries && seriesItem && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-10 select-none text-left">
          <div className="bg-zinc-90 w-full border border-zinc-900 bg-zinc-900/10 p-5 rounded-3xl">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-200 pl-2.5 border-l-2 border-red-650 mb-4 flex items-center gap-1.5">
              <List size={14} />
              Chapters Selection Table
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {seriesItem.episodes.map((ep) => {
                const isActive = activeEpisode?.id === ep.id;
                return (
                  <div
                    key={ep.id}
                    onClick={() => {
                      setActiveEpisode(ep);
                      setCurrentTime(0);
                    }}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition flex flex-col gap-2 ${
                      isActive
                        ? "bg-red-950/20 border-red-600 text-white shadow-md shadow-red-950/10"
                        : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                    }`}
                    id={`active-ep-${ep.id}`}
                  >
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-zinc-900">
                      <img src={ep.stillUrl} alt={ep.title} className="w-full h-full object-cover" />
                      <span className="absolute bottom-1 right-1 text-[8px] bg-black/80 px-1 py-0.2 rounded font-mono">
                        {ep.duration}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[8px] font-extrabold uppercase tracking-wide">Episode {ep.episodeNumber}</span>
                      <h4 className="text-xs font-bold line-clamp-1 truncate">{ep.title}</h4>
                      <p className="text-[10px] text-zinc-500 font-light line-clamp-1 truncate leading-relaxed">{ep.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. Movie stats details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 my-8 select-none text-left">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-8 space-y-3">
            <span className="text-[10px] text-red-505 font-bold uppercase tracking-widest block">About this title</span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-sans">
              {item.title}
            </h2>
            <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
              {item.longDescription || item.description}
            </p>
          </div>

          <div className="md:col-span-4 bg-zinc-900/35 border border-zinc-905 p-5 rounded-2xl space-y-3 text-xs leading-relaxed text-zinc-400 text-left">
            <div>
              <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Year / Release</span>
              <span className="text-zinc-200 mt-1 block font-semibold">{item.year} National Catalog</span>
            </div>
            <div>
              <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Audio Settings</span>
              <span className="text-zinc-200 mt-1 block font-semibold">{item.quality} UHD / Dolby Atmos Surround</span>
            </div>
            <div>
              <span className="text-zinc-500 font-bold block uppercase tracking-wider text-[10px]">Acoustic language feed</span>
              <span className="text-zinc-200 mt-1 block font-semibold">{item.language} original</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
