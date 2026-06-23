import React, { useState } from "react";
import { Film, LogIn, Mail, Lock, ShieldCheck } from "lucide-react";

interface LoginViewProps {
  onNavigate: (hash: string) => void;
}

export default function LoginView({ onNavigate }: LoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [errorText, setErrorText] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!email.trim() || !password.trim()) {
      setErrorText("Please complete all password and email specifications.");
      return;
    }

    if (password.length < 5) {
      setErrorText("Password details must exceed 5 characters.");
      return;
    }

    // Direct mock success trigger
    setLoginSuccess(true);
    localStorage.setItem("cineverse_active_session", "true");
    
    setTimeout(() => {
      onNavigate("#home");
    }, 1500);
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen flex items-center justify-center text-left select-none animate-in fade-in duration-300" id="view-login">
      
      {/* Absolute dark room wallpaper design */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&h=900&q=80"
          alt="Login wall"
          className="w-full h-full object-cover brightness-[0.08]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950" />
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto px-4 select-none">
        <div className="bg-zinc-900/80 border border-zinc-850 p-6 sm:p-10 rounded-3xl shadow-2xl backdrop-blur-md space-y-6 text-center">
          
          {/* Brand header */}
          <div className="space-y-1.5 flex flex-col items-center select-none">
            <div className="p-3 bg-red-950/30 border border-red-900/60 text-red-500 rounded-full w-fit">
              <Film size={28} className="animate-pulse" />
            </div>
            <h2 className="text-2xl font-black bg-gradient-to-r from-red-650 via-red-500 to-amber-500 bg-clip-text text-transparent uppercase tracking-tight scale-102">
              Sign In CineVerse
            </h2>
            <p className="text-zinc-500 text-xxs sm:text-xs">
              Welcome back. Enter your secure coordinates to start casting.
            </p>
          </div>

          {/* Validation indicators */}
          {errorText && (
            <div className="p-3 bg-red-955/30 border border-red-900/60 text-red-400 text-xs rounded-xl font-medium text-left">
              ⚠️ {errorText}
            </div>
          )}

          {loginSuccess && (
            <div className="p-3 bg-emerald-950/50 border border-emerald-500/50 text-emerald-400 text-xs rounded-xl font-bold flex items-center justify-center gap-1.5 animate-bounce">
              <ShieldCheck size={14} className="stroke-[3]" />
              Authenticating session credentials...
            </div>
          )}

          {/* Actual Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-zinc-500">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-600 font-medium placeholder-zinc-500"
                />
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase font-bold text-zinc-500">Security Password</label>
                <a href="#help" className="text-[10px] font-bold text-red-500 hover:underline">Forgot?</a>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 5 characters"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-medium placeholder-zinc-500"
                />
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>

            {/* Remember me trigger */}
            <div className="flex items-center justify-between pt-1 text-xs text-zinc-400">
              <label className="flex items-center gap-2 cursor-pointer select-none font-light">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="accent-red-655"
                />
                <span>Remember active profile</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-red-655 hover:bg-red-600 text-white font-black text-xs uppercase tracking-wider rounded-xl transition shadow-lg shadow-red-655/15 flex items-center justify-center gap-1.5 cursor-pointer"
              id="btn-login-submit"
            >
              <LogIn size={13} />
              <span>Connect Account</span>
            </button>
          </form>

          {/* Social connection options */}
          <div className="space-y-3 pt-2">
            <div className="relative text-center">
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-zinc-800 z-0" />
              <span className="relative z-10 bg-zinc-900/90 text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-2.5">Or Continue With</span>
            </div>

            {/* Fake Google Connect */}
            <button
              onClick={() => {
                setLoginSuccess(true);
                setTimeout(() => onNavigate("#home"), 1000);
              }}
              className="w-full py-2.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5.04c1.65 0 3.12.57 4.29 1.69l3.21-3.21C17.58 1.83 14.99 1 12 1 7.35 1 3.4 3.65 1.49 7.5l3.85 2.99C6.31 7.37 9.01 5.04 12 5.04z" />
                <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.28 1.48-1.11 2.74-2.36 3.59l3.66 2.84c2.14-1.97 3.39-4.88 3.39-8.58z" />
                <path fill="#FBBC05" d="M5.34 14.51c-.24-.72-.38-1.5-.38-2.31s.14-1.59.38-2.31L1.49 6.9C.54 8.81 0 10.95 0 13.2s.54 4.39 1.49 6.3l3.85-2.99z" strokeWidth="0" />
                <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.66-2.84c-1.01.68-2.31 1.09-3.96 1.09-2.99 0-5.69-2.33-6.66-5.45L1.49 15.7C3.4 19.55 7.35 23 12 23z" />
              </svg>
              <span>Google authentication</span>
            </button>
          </div>

          {/* New to platform details link */}
          <div className="text-xs text-zinc-500 pt-4 border-t border-zinc-900/60 select-auto">
            <span>New to CineVerse? </span>
            <a href="#signup" className="text-red-500 font-bold hover:underline">Create Account now</a>
          </div>

        </div>
      </div>

    </div>
  );
}
