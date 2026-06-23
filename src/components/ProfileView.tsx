import React, { useState, useEffect } from "react";
import { User, Shield, CreditCard, Sparkles, Sliders, ChevronRight, Eye, Check, RefreshCw } from "lucide-react";
import { userProfiles } from "../data";
import { UserProfile } from "../types";

export default function ProfileView() {
  const [activeProfile, setActiveProfile] = useState<UserProfile>(userProfiles[0]);
  const [subscriptionPlan, setSubscriptionPlan] = useState("Standard");
  const [showSaveAlert, setShowSaveAlert] = useState(false);

  // Settings mock states
  const [autoplayNext, setAutoplayNext] = useState(true);
  const [previewSounds, setPreviewSounds] = useState(true);
  const [videoQualityPreference, setVideoQualityPreference] = useState("auto");

  useEffect(() => {
    // Sync current profile
    const savedProf = localStorage.getItem("cineverse_active_profile");
    if (savedProf) {
      try {
        setActiveProfile(JSON.parse(savedProf));
      } catch (e) {
        console.error(e);
      }
    }

    // Sync active plan levels
    const savedPlan = localStorage.getItem("cineverse_subscription");
    if (savedPlan) {
      setSubscriptionPlan(savedPlan);
    }
  }, []);

  const handleProfileSwitch = (p: UserProfile) => {
    setActiveProfile(p);
    localStorage.setItem("cineverse_active_profile", JSON.stringify(p));
    // Dispatch event to app
    window.dispatchEvent(new Event("cineverse_profile_updated"));
  };

  const handleSaveSettings = () => {
    setShowSaveAlert(true);
    setTimeout(() => {
      setShowSaveAlert(false);
    }, 3000);
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 relative select-none" id="view-profile">
      
      {/* Settings Saved Notification Toast */}
      {showSaveAlert && (
        <div className="fixed top-20 right-4 sm:right-10 z-50 bg-emerald-950/95 border border-emerald-500/50 text-emerald-450 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-right-8">
          <Check className="text-emerald-400 stroke-[3]" size={18} />
          <div>
            <h4 className="font-bold text-white uppercase text-xxs">Settings Applied</h4>
            <p className="text-zinc-400 font-normal mt-0.5">Preferences updated inside this browser sandbox.</p>
          </div>
        </div>
      )}

      {/* Page header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center mb-10 select-none">
        <span className="text-red-500 text-xs font-black uppercase tracking-widest pl-1 border-l-2 border-red-550 inline-block mb-3">
          Profile Hub
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-sans">
          Who's Watching?
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 font-light mt-1.5 max-w-sm mx-auto leading-relaxed">
          Switch active profiles or edit playback preferences such as auto-plays and stream resolutions.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8 select-none">
        <div className="space-y-10">
          
          {/* 1. Profile Carousel Selector Cards */}
          <div className="flex flex-wrap items-center justify-center gap-6 pb-6 border-b border-zinc-900">
            {userProfiles.map((p) => {
              const isSelected = p.id === activeProfile.id;
              return (
                <div
                  key={p.id}
                  onClick={() => handleProfileSwitch(p)}
                  className="flex flex-col items-center gap-3 cursor-pointer group"
                  id={`profile-icon-${p.id}`}
                >
                  <div
                    className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 transition-all duration-300 group-hover:scale-105 ${
                      isSelected
                        ? "shadow-2xl shadow-red-950/30 ring-4 ring-white/10"
                        : "opacity-60 grayscale hover:opacity-100 hover:grayscale-0"
                    }`}
                    style={{ borderColor: isSelected ? p.color : "transparent" }}
                  >
                    <img src={p.avatarUrl} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    {isSelected && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="bg-red-600 p-1.5 rounded-lg text-white">
                          <Check size={14} className="stroke-[3]" />
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-center font-bold text-sm">
                    <span className={isSelected ? "text-red-500" : "text-zinc-400 group-hover:text-white transition"}>
                      {p.name}
                    </span>
                    {p.isKids && (
                      <span className="block text-[8px] bg-blue-600 text-white rounded px-1.5 py-0.2 mt-0.5 inline-block select-none scale-90">KIDS</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2. Bento details - Account and Settings split columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-left">
            
            {/* Playback preferences list */}
            <div className="md:col-span-8 bg-zinc-905 border border-zinc-850/60 p-5 sm:p-7 rounded-3xl space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-zinc-200 pl-2 border-l-2 border-red-550">
                Playback & Content Preferences
              </h3>

              <div className="space-y-4">
                {/* Autoplay Next checkbox */}
                <div className="flex items-center justify-between py-3 border-b border-zinc-850/40">
                  <div>
                    <label className="text-xs sm:text-sm font-bold text-white block">Autoplay Next Episode</label>
                    <span className="text-[10px] sm:text-xs text-zinc-500 leading-normal font-light">Automatically start casting the upcoming chapter of any active TV show.</span>
                  </div>
                  <button
                    onClick={() => setAutoplayNext(!autoplayNext)}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors ${
                      autoplayNext ? "bg-red-655 justify-end" : "bg-zinc-800 justify-start"
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow" />
                  </button>
                </div>

                {/* Preview sounds checkbox */}
                <div className="flex items-center justify-between py-3 border-b border-zinc-850/40">
                  <div>
                    <label className="text-xs sm:text-sm font-bold text-white block">Autoplay Sound Previews</label>
                    <span className="text-[10px] sm:text-xs text-zinc-500 leading-normal font-light">Instantly play musical snippets or teaser audio when cards are focused.</span>
                  </div>
                  <button
                    onClick={() => setPreviewSounds(!previewSounds)}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors ${
                      previewSounds ? "bg-red-655 justify-end" : "bg-zinc-800 justify-start"
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow" />
                  </button>
                </div>

                {/* Render Quality dropdown choice */}
                <div className="flex items-center justify-between py-3 border-b border-zinc-850/40">
                  <div>
                    <label className="text-xs sm:text-sm font-bold text-white block">Default Render Resolution</label>
                    <span className="text-[10px] sm:text-xs text-zinc-500 leading-normal font-light">Enforce data limits or lock streaming inputs to premium cinematic 4K UHD.</span>
                  </div>
                  <select
                    value={videoQualityPreference}
                    onChange={(e) => setVideoQualityPreference(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 px-3 py-1.5 rounded-lg focus:outline-none"
                  >
                    <option value="auto">Auto Adaptive</option>
                    <option value="4k">4K Cinematic (Max)</option>
                    <option value="1080p">Full HD (1080p)</option>
                    <option value="720p">Standard (725p)</option>
                  </select>
                </div>
              </div>

              {/* Submit preferences settings */}
              <div>
                <button
                  onClick={handleSaveSettings}
                  className="px-5 py-2.5 bg-red-655 hover:bg-red-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-655/15 cursor-pointer"
                  id="btn-settings-save"
                >
                  Save Preferences
                </button>
              </div>
            </div>

            {/* Quick account details metadata card */}
            <div className="md:col-span-4 bg-zinc-900/60 border border-zinc-850/60 p-5 rounded-2xl text-left space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 pl-2 border-l-2 border-amber-500">
                Subscription Summary
              </h3>

              <div className="space-y-4">
                <div className="p-3.5 bg-zinc-950 rounded-xl space-y-1">
                  <span className="text-[9px] uppercase font-bold text-zinc-500">Active package</span>
                  <span className="text-sm font-black text-amber-400 uppercase tracking-wide block">
                    {subscriptionPlan} Plan
                  </span>
                  <span className="text-[10px] font-medium text-zinc-500 block leading-snug">4K Ultra HD & Spatial Audio enabled on profiles.</span>
                </div>

                <div className="space-y-2 text-xxs sm:text-xs leading-relaxed text-zinc-400 pl-1">
                  <p>• Linked email: <span className="text-zinc-200 font-bold">user@cineverse.com</span></p>
                  <p>• Billing period ends: <span className="text-zinc-200 font-bold">June 2026</span></p>
                  <p>• Device synchronizations active</p>
                </div>

                <a
                  href="#pricing"
                  className="w-full py-2.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <CreditCard size={12} />
                  <span>Modify Plan level</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
