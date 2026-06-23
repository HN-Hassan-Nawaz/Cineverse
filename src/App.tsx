import React, { useState, useEffect, useMemo } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TrailerModal from "./components/TrailerModal";

// Views imports
import HomeView from "./components/HomeView";
import MoviesView from "./components/MoviesView";
import SeriesView from "./components/SeriesView";
import NewPopularView from "./components/NewPopularView";
import GenresView from "./components/GenresView";
import MovieDetailsView from "./components/MovieDetailsView";
import WatchView from "./components/WatchView";
import WatchlistView from "./components/WatchlistView";
import PricingView from "./components/PricingView";
import ProfileView from "./components/ProfileView";
import LoginView from "./components/LoginView";
import SignupView from "./components/SignupView";
import HelpView from "./components/HelpView";

import { Movie, Series } from "./types";

export default function App() {
  const [hash, setHash] = useState(window.location.hash || "#home");
  const [trailerItem, setTrailerItem] = useState<Movie | Series | null>(null);

  // Parse location hashes and queries
  const parseHash = () => {
    setHash(window.location.hash || "#home");
    // Scroll to top of window automatically on route shifts
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    // Keep routing in sync
    window.addEventListener("hashchange", parseHash);
    
    // Automatically establish standard active profiles when empty
    if (!localStorage.getItem("cineverse_active_profile")) {
      const defaultProf = {
        id: "p1",
        name: "Alex",
        avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
        color: "#DC2626",
        isKids: false
      };
      localStorage.setItem("cineverse_active_profile", JSON.stringify(defaultProf));
    }

    return () => window.removeEventListener("hashchange", parseHash);
  }, []);

  const handleNavigate = (hashTarget: string) => {
    window.location.hash = hashTarget;
  };

  const handlePlayTrailer = (item: Movie | Series) => {
    setTrailerItem(item);
  };

  // Structured route decomposition memo
  const { baseRoute, param, searchParams } = useMemo(() => {
    const cleanHash = hash.replace(/^#/, "");
    const [pathPart, queryPart] = cleanHash.split("?");
    const sParams = new URLSearchParams(queryPart || "");
    
    const segments = pathPart.split("/");
    const base = segments[0] || "home";
    const p = segments[1] || "";
    return { baseRoute: base, param: p, searchParams: sParams };
  }, [hash]);

  // Conditional Rendering Engine
  const renderActiveView = () => {
    switch (baseRoute) {
      case "movies":
        return <MoviesView />;
      case "series":
        return <SeriesView />;
      case "new":
        return <NewPopularView />;
      case "genres":
        return <GenresView initialGenreId={searchParams.get("id") || ""} />;
      case "movie":
        return (
          <MovieDetailsView
            itemId={param}
            onPlayTrailer={handlePlayTrailer}
            onNavigate={handleNavigate}
          />
        );
      case "watch":
        return <WatchView itemId={param} onNavigate={handleNavigate} />;
      case "watchlist":
        return <WatchlistView />;
      case "pricing":
        return <PricingView />;
      case "profile":
        return <ProfileView />;
      case "login":
        return <LoginView onNavigate={handleNavigate} />;
      case "signup":
        return <SignupView onNavigate={handleNavigate} />;
      case "help":
        return <HelpView />;
      case "home":
      default:
        return (
          <HomeView
            onPlayTrailer={handlePlayTrailer}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  // Hide Navbar/Footer on dedicated auth gates (Login / Signup)
  const isAuthGate = baseRoute === "login" || baseRoute === "signup";

  return (
    <div className="bg-[#050505] min-h-screen flex flex-col justify-between text-zinc-100 font-sans selection:bg-red-600 selection:text-white">
      
      {/* 1. Global Navigation Bar */}
      {!isAuthGate && <Navbar currentPath={baseRoute} />}

      {/* 2. Primary Layout Stage */}
      <main className="flex-1 w-full">
        {renderActiveView()}
      </main>

      {/* 3. Global Atmospheric Footer */}
      {!isAuthGate && <Footer />}

      {/* 4. Overlay simulated video trailer popup */}
      {trailerItem && (
        <TrailerModal
          isOpen={true}
          title={trailerItem.title}
          backdrop={trailerItem.backdrop}
          year={trailerItem.year}
          duration={"duration" in trailerItem ? trailerItem.duration : undefined}
          rating={trailerItem.rating}
          onClose={() => setTrailerItem(null)}
        />
      )}

    </div>
  );
}
