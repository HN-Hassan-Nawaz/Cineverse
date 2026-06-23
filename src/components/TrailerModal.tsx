import React, { useState, useEffect } from "react";
import { X, Play, Pause, Volume2, VolumeX, RotateCcw, Maximize } from "lucide-react";

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  backdrop: string;
  year?: number;
  duration?: string;
  rating?: number;
}

export default function TrailerModal({
  isOpen,
  onClose,
  title,
  backdrop,
  year,
  duration,
  rating
}: TrailerModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && isOpen) {
      interval = setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity duration-300">
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Header bar */}
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onClose}
            className="p-2 bg-black/60 hover:bg-red-600 text-white rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
            title="Close Mode"
            id="btn-close-trailer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cinematic Video Layer */}
        <div className="relative aspect-video bg-zinc-900 overflow-hidden">
          {/* Backdrop simulation */}
          <img
            src={backdrop}
            alt={title}
            className={`w-full h-full object-cover select-none transition-all duration-700 ${
              isPlaying ? "scale-105 brightness-[0.7] contrast-[1.05]" : "scale-100 brightness-[0.4]"
            }`}
            referrerPolicy="no-referrer"
          />

          {/* Glowing neon scanner lines for cyber feel */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40 pointer-events-none" />

          {/* Subtitle simulation Overlay */}
          {isPlaying && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center drop-shadow-lg pointer-events-none">
              <span className="bg-black/60 text-secondary text-sm md:text-base px-3 py-1.5 rounded border border-zinc-800 font-medium">
                [Intense dramatic score plays]
              </span>
            </div>
          )}

          {/* Mock Player HUD */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
            {/* Title / meta */}
            <div className="mb-3 md:mb-4">
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest bg-red-950/50 px-2 py-1 rounded border border-red-800/45 mb-2 inline-block">
                Now Playing: Trailer Preview
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{title}</h3>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-zinc-400">
                {year && <span>{year}</span>}
                {duration && <span>{duration}</span>}
                {rating && (
                  <span className="text-amber-400 font-bold bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                    ★ {rating.toFixed(1)}
                  </span>
                )}
                <span className="text-xs text-zinc-500">Auto-streaming feed</span>
              </div>
            </div>

            {/* Video seeking bar */}
            <div className="relative w-full h-1.5 bg-zinc-800 rounded-full mb-4 overflow-hidden cursor-pointer group">
              <div
                className="absolute left-0 top-0 h-full bg-red-600 rounded-full transition-all duration-300 pointer-events-none"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Controls panel */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 md:gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center justify-center p-3 text-black bg-white hover:bg-red-600 hover:text-white rounded-full transition-all active:scale-95"
                  id="trailer-play-pause-btn"
                >
                  {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                </button>

                <button
                  onClick={() => setProgress(0)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full transition"
                  id="trailer-rewind-btn"
                  title="Rewind"
                >
                  <RotateCcw size={18} />
                </button>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full transition"
                  id="trailer-mute-btn"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-zinc-400 select-none">
                  00:{progress < 10 ? `0${Math.floor(progress)}` : Math.floor(progress)} / 02:30
                </span>
                <button
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full transition"
                  id="trailer-fullscreen-btn"
                  title="Fullscreen"
                >
                  <Maximize size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom instruction */}
        <div className="p-3 md:p-4 text-center bg-zinc-950 border-t border-zinc-900 text-xs text-zinc-500">
          Experiencing CineVerse interactive simulator. This video player is for user-experience mockups only.
        </div>
      </div>
    </div>
  );
}
