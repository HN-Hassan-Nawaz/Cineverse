import React from "react";
import { Film, Github, Twitter, Instagram, Youtube, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    {
      title: "Navigation",
      items: [
        { name: "Home", href: "#home" },
        { name: "Movies Collection", href: "#movies" },
        { name: "TV Series Catalog", href: "#series" },
        { name: "New Releases", href: "#new-popular" },
        { name: "Explore Genres", href: "#genres" }
      ]
    },
    {
      title: "Support",
      items: [
        { name: "Help Center", href: "#help" },
        { name: "Account Settings", href: "#profile" },
        { name: "Billing Details", href: "#pricing" },
        { name: "Playback Status", href: "#help" },
        { name: "Device Compatibility", href: "#help" }
      ]
    },
    {
      title: "Legal",
      items: [
        { name: "Terms of Service", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Cookie Preferences", href: "#" },
        { name: "Corporate Info", href: "#" },
        { name: "Media Center", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8 px-4 sm:px-8 md:px-12 relative z-10" id="footer-cineverse">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top brand portion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-4 text-left">
            <a href="#home" className="flex items-center gap-2 group">
              <span className="text-2xl font-black text-[#E50914] uppercase tracking-tighter">
                CINEVERSE
              </span>
            </a>
            <p className="text-zinc-400 text-sm max-w-sm font-light leading-relaxed">
              Unlimited entertainment, anytime. Stream movies, series, and exclusive originals with a cinematic experience designed for every screen.
            </p>
            <div className="flex items-center gap-3.5 mt-2">
              <a href="#" className="p-2 bg-white/5 hover:bg-[#E50914] hover:text-white text-zinc-400 rounded-full transition-all" aria-label="Twitter">
                <Twitter size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-[#E50914] hover:text-white text-zinc-400 rounded-full transition-all" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-[#E50914] hover:text-white text-zinc-400 rounded-full transition-all" aria-label="Youtube">
                <Youtube size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-[#E50914] hover:text-white text-zinc-400 rounded-full transition-all" aria-label="Github">
                <Github size={16} />
              </a>
            </div>
          </div>

          {/* Links collections */}
          {links.map((col) => (
            <div key={col.title} className="flex flex-col gap-3 text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider pl-1.5 border-l-2 border-[#E50914] leading-tight">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2 mt-2">
                {col.items.map((it) => (
                  <li key={it.name}>
                    <a
                      href={it.href}
                      className="text-xs text-zinc-400 hover:text-[#E50914] transition-colors py-0.5 block"
                    >
                      {it.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom portion */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-zinc-500">
          <div className="flex items-center gap-2">
            <Globe size={14} />
            <span>English (US)</span>
            <span className="mx-2">•</span>
            <span>Watch More. Discover Better.</span>
          </div>

          <div>
            <p>© {currentYear} CineVerse Global. Developed for AI Studio demonstration. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
