import React, { useState } from "react";
import { Film, UserPlus, Mail, Lock, User, Check, ShieldAlert } from "lucide-react";
import { pricingPlans } from "../data";

interface SignupViewProps {
  onNavigate: (hash: string) => void;
}

export default function SignupView({ onNavigate }: SignupViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Standard"); // default starting plan

  const [errorText, setErrorText] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setErrorText("Please fill out all registration inputs.");
      return;
    }

    if (password.length < 5) {
      setErrorText("Password must contain at least 5 character characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorText("Security passwords do not match.");
      return;
    }

    // Success flow
    setSuccess(true);
    localStorage.setItem("cineverse_active_session", "true");
    localStorage.setItem("cineverse_subscription", selectedPlan);
    
    setTimeout(() => {
      onNavigate("#home");
    }, 1500);
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen flex items-center justify-center text-left select-none animate-in fade-in duration-350" id="view-signup">
      
      {/* Immersive background backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&h=900&q=80"
          alt="Signup background"
          className="w-full h-full object-cover brightness-[0.06]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950" />
      </div>

      <div className="relative z-10 w-full max-w-lg mx-auto px-4 select-none">
        <div className="bg-zinc-900/80 border border-zinc-850 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-md space-y-5 text-center">
          
          {/* Header */}
          <div className="flex flex-col items-center">
            <div className="p-3 bg-red-955/35 border border-red-900/60 text-red-500 rounded-full w-fit mb-2">
              <UserPlus size={26} className="animate-bounce" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-red-655 via-red-500 to-amber-500 bg-clip-text text-transparent uppercase tracking-tight">
              Create CineVerse Credentials
            </h2>
            <p className="text-zinc-500 text-[11px] sm:text-xs">
              Configure your multi-screen viewing credentials and select plans.
            </p>
          </div>

          {/* Alert conditions */}
          {errorText && (
            <div className="p-3 bg-red-955/30 border border-red-900/60 text-red-450 text-xs rounded-xl font-medium text-left">
              ⚠️ {errorText}
            </div>
          )}

          {success && (
            <div className="p-3 bg-emerald-950/50 border border-emerald-505/50 text-emerald-450 text-xs rounded-xl font-extrabold flex items-center justify-center gap-1.5 leading-none animate-ping">
              Processing credential tokens and activating plan...
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSignupSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Doctor Who"
                    className="w-full bg-zinc-950 border border-zinc-805 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-semibold placeholder-zinc-650"
                  />
                  <User size={12} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Email address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full bg-zinc-950 border border-zinc-805 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-semibold placeholder-zinc-650"
                  />
                  <Mail size={12} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Secure Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 5 characters"
                    className="w-full bg-zinc-950 border border-zinc-805 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-semibold placeholder-zinc-650"
                  />
                  <Lock size={12} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Confirm Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Retype password"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-semibold"
                  />
                  <Lock size={12} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                </div>
              </div>

            </div>

            {/* Quick Starting plan tier selector pills */}
            <div className="space-y-1.5 pt-1">
              <label className="text-[10px] uppercase font-bold text-zinc-500 block">Select Starting Subscription Plan</label>
              <div className="grid grid-cols-3 gap-2.5">
                {pricingPlans.map((p) => {
                  const isSelected = selectedPlan === p.name;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setSelectedPlan(p.name)}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center gap-0.5 ${
                        isSelected
                          ? "bg-gradient-to-b from-red-950/20 to-zinc-950 border-red-500 text-white"
                          : "bg-zinc-950 border-zinc-805 text-zinc-400 hover:text-white"
                      }`}
                      id={`select-tier-${p.name}`}
                    >
                      <span className="text-[11px] font-extrabold uppercase tracking-wide block">{p.name}</span>
                      <span className="text-[10px] font-bold block text-red-500">{p.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-red-655 hover:bg-red-600 text-white font-black text-xs uppercase tracking-wider rounded-xl transition shadow-lg shadow-red-655/10 cursor-pointer"
              id="btn-signup-submit"
            >
              Configure Account
            </button>
          </form>

          {/* Return log-in block */}
          <div className="text-xs text-zinc-500 pt-3 border-t border-zinc-900/60 leading-none">
            <span>Already registered? </span>
            <a href="#login" className="text-red-500 font-bold hover:underline">Log In</a>
          </div>

        </div>
      </div>

    </div>
  );
}
