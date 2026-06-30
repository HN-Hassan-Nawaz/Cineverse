import React, { useState, useEffect, useRef } from "react";
import { Search, Bell, Menu, X, User, LogOut, CreditCard, HelpCircle, Film, Sparkles } from "lucide-react";
import { userProfiles } from "../data";
import { UserProfile } from "../types";

interface NavbarProps {
  currentPath: string;
  onSearchQueryChange?: (q: string) => void;
}

export default function Navbar({ currentPath, onSearchQueryChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isBellDropdownOpen, setIsBellDropdownOpen] = useState(false);
  const [activeProfile, setActiveProfile] = useState<UserProfile>(userProfiles[0]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Load and listen for profile alterations
  const loadProfile = () => {
    const saved = localStorage.getItem("cineverse_active_profile");
    if (saved) {
      try {
        setActiveProfile(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse active profile", err);
      }
    } else {
      setActiveProfile(userProfiles[0]);
    }
  };

  useEffect(() => {
    loadProfile();
    const handleProfileChange = () => loadProfile();
    window.addEventListener("cineverse_profile_updated", handleProfileChange);
    return () => window.removeEventListener("cineverse_profile_updated", handleProfileChange);
  }, []);

  // Handle transparent to dark background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync search state or trigger search hash redirects
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      window.location.hash = `#search?q=${encodeURIComponent(searchInput.trim())}`;
    }
  };

  // Close toggles on route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileDropdownOpen(false);
    setIsBellDropdownOpen(false);
  }, [currentPath]);

  const switchProfile = (profile: UserProfile) => {
    localStorage.setItem("cineverse_active_profile", JSON.stringify(profile));
    setActiveProfile(profile);
    setIsProfileDropdownOpen(false);
    // Dispatch event to app
    window.dispatchEvent(new Event("cineverse_profile_updated"));
  };

  const navLinks = [
    { name: "Home", hash: "#home" },
    { name: "Movies", hash: "#movies" },
    { name: "Series", hash: "#series" },
    { name: "New & Popular", hash: "#new-popular" },
    { name: "Genres", hash: "#genres" },
    { name: "My List", hash: "#my-list" }
  ];

  const notifications = [
    { id: "n1", title: "New Release!", text: "'Shadow Protocol' now streaming in Dolby 4K.", date: "Just now" },
    { id: "n2", title: "Continue Watching", text: "Resume 'Neon Skyline' Season 1 Episode 2.", date: "2 hours ago" },
    { id: "n3", title: "Coming Soon Alert", text: "'Zero Hour' starts streaming this Friday.", date: "1 day ago" }
  ];

  const cleanPath = currentPath.split("?")[0];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "bg-[#050505]/95 backdrop-blur-md border-b border-white/5 shadow-xl py-5"
            : "bg-gradient-to-b from-black/90 to-transparent py-8"
        }`}
        id="navbar-cineverse"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-8 md:gap-10">
            {/* CineVerse cinematic brand logo */}
            <a href="#home" className="flex items-center focus:outline-none group">
              <img
                src="/logo.png"
                alt="CineVerse"
                className="h-8 sm:h-12 md:h-16 w-auto object-contain transition-transform duration-300"
              />
            </a>

            {/* Nav links */}
            <div className="hidden lg:flex items-center gap-5 text-sm">
              {navLinks.map((link) => {
                const isActive = cleanPath === link.hash || (link.hash === "#home" && cleanPath === "");
                return (
                  <a
                    key={link.name}
                    href={link.hash}
                    className={`transition-colors tracking-wide ${
                      isActive
                        ? "text-white underline underline-offset-8 decoration-[#E50914] decoration-2 font-bold text-[14px]"
                        : "text-gray-300 hover:text-white font-medium text-[14px]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </div>

          {/* User functions */}
          <div className="flex items-center gap-3 sm:gap-5">
            
            {/* Inline Toggle Search */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Titles, people, genres..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (onSearchQueryChange) onSearchQueryChange(e.target.value);
                }}
                className={`bg-zinc-900 border border-zinc-800 rounded-full text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-600 font-medium placeholder-zinc-500 transition-all duration-300 ${
                  searchOpen || searchInput ? "w-[150px] sm:w-[220px] px-3.5 py-1.5 opacity-100" : "w-0 opacity-0 pointer-events-none"
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  if (!searchOpen) {
                    setTimeout(() => searchInputRef.current?.focus(), 150);
                  }
                }}
                className="p-2 text-zinc-300 hover:text-white focus:outline-none transition cursor-pointer"
                id="navbar-search-toggle"
                title="Search Titles"
              >
                <Search size={18} />
              </button>
            </form>

            {/* Notifications icon */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsBellDropdownOpen(!isBellDropdownOpen);
                  setIsProfileDropdownOpen(false);
                }}
                className="relative p-2 text-zinc-300 hover:text-white focus:outline-none transition cursor-pointer"
                id="navbar-bell-btn"
                title="Notifications"
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full animate-ping" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full" />
              </button>

              {/* Notification drop menu */}
              {isBellDropdownOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-[#050505] border border-white/5 rounded-2xl shadow-2xl py-3 px-1 animate-in fade-in slide-in-from-top-3 duration-200 z-50">
                  <div className="flex items-center justify-between px-3 pb-2 border-b border-zinc-900 mb-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Notifications</span>
                    <span className="text-[10px] text-red-500 font-bold hover:underline cursor-pointer">Clear all</span>
                  </div>
                  <div className="flex flex-col gap-1 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="px-3 py-2 hover:bg-white/5 transition rounded-lg flex flex-col text-left gap-0.5"
                      >
                        <span className="text-xs font-bold text-zinc-100">{n.title}</span>
                        <span className="text-[11px] text-zinc-400 font-light leading-snug">{n.text}</span>
                        <span className="text-[9px] text-zinc-500 mt-0.5">{n.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User profile with active status avatar */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileDropdownOpen(!isProfileDropdownOpen);
                  setIsBellDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 focus:outline-none group active:scale-95 transition"
                id="navbar-profile-btn"
                title="Profile Menu"
              >
                <div
                  className="w-8 h-8 rounded-lg overflow-hidden border-2 shadow-md group-hover:border-red-500 transition"
                  style={{ borderColor: activeProfile?.color || "#DC2626" }}
                >
                  <img
                    src={activeProfile?.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80"}
                    alt={activeProfile?.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>

              {/* Profile sub-menu */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-[#050505] border border-white/5 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-3 duration-200 z-50">
                  {/* Profiles selector stream */}
                  <div className="p-3 border-b border-zinc-900">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-zinc-500 block mb-2">Switch Profile</span>
                    <div className="flex flex-col gap-1.5">
                      {userProfiles.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => switchProfile(p)}
                          className="flex items-center gap-2 w-full p-1.5 rounded-lg hover:bg-zinc-900 text-left transition"
                        >
                          <img
                            src={p.avatarUrl}
                            alt={p.name}
                            className="w-6 h-6 rounded-md object-cover border border-zinc-800"
                          />
                          <span
                            className={`text-xs font-semibold ${
                              p.id === activeProfile?.id ? "text-[#E50914]" : "text-zinc-300"
                            }`}
                          >
                            {p.name} {p.isKids && <span className="text-[9px] bg-blue-600 text-white px-1 rounded ml-1 scale-90">KIDS</span>}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Actions list */}
                  <div className="flex flex-col p-1.5 border-b border-zinc-900">
                    <a
                      href="#profile"
                      className="flex items-center gap-2.5 px-3 py-2 text-zinc-300 hover:text-white text-xs font-semibold hover:bg-zinc-900 rounded-lg transition"
                    >
                      <User size={14} className="text-zinc-500" />
                      <span>Manage Profiles</span>
                    </a>
                    <a
                      href="#pricing"
                      className="flex items-center gap-2.5 px-3 py-2 text-zinc-300 hover:text-white text-xs font-semibold hover:bg-zinc-900 rounded-lg transition"
                    >
                      <CreditCard size={14} className="text-zinc-500" />
                      <span>Change Plan</span>
                    </a>
                    <a
                      href="#help"
                      className="flex items-center gap-2.5 px-3 py-2 text-zinc-300 hover:text-white text-xs font-semibold hover:bg-zinc-900 rounded-lg transition"
                    >
                      <HelpCircle size={14} className="text-zinc-500" />
                      <span>Help Center</span>
                    </a>
                  </div>

                  {/* Log out UI trigger */}
                  <div className="p-1.5">
                    <a
                      href="#login"
                      className="flex items-center gap-2.5 px-3 py-2 text-red-500 hover:text-white hover:bg-red-950/40 rounded-lg text-xs font-semibold transition"
                    >
                      <LogOut size={14} />
                      <span>Log Out</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu open burger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white focus:outline-none transition cursor-pointer"
              id="mobile-hamburger-btn"
              title="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#050505]/98 backdrop-blur-md pt-20 px-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300 pointer-events-auto">
          <div className="flex flex-col gap-4 mt-6">
            {navLinks.map((link) => {
              const isActive = cleanPath === link.hash || (link.hash === "#home" && cleanPath === "");
              return (
                <a
                  key={link.name}
                  href={link.hash}
                  className={`text-lg font-bold transition py-2 ${
                    isActive ? "text-[#E50914] pl-3 border-l-4 border-[#E50914]" : "text-zinc-300 hover:text-white"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="mt-8 pt-8 border-t border-zinc-900 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src={activeProfile?.avatarUrl}
                alt={activeProfile?.name}
                className="w-10 h-10 rounded-lg border-2 border-zinc-700"
              />
              <div>
                <h4 className="text-sm font-bold text-white">{activeProfile?.name}</h4>
                <p className="text-xs text-zinc-500">Active Profile</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <a
                href="#profile"
                className="bg-zinc-900 hover:bg-zinc-800 text-center py-2 text-xs font-bold text-zinc-300 rounded-lg border border-zinc-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Profiles
              </a>
              <a
                href="#pricing"
                className="bg-zinc-900 hover:bg-zinc-800 text-center py-2 text-xs font-bold text-zinc-300 rounded-lg border border-zinc-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Subscription
              </a>
            </div>
            <a
              href="#login"
              className="bg-[#E50914] hover:bg-[#B30710] text-center py-3 text-sm font-bold text-white rounded-xl shadow-lg mt-4 cursor-pointer"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign Out
            </a>
          </div>
        </div>
      )}
    </>
  );
}
