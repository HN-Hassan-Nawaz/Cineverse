import React, { useState } from "react";
import { HelpCircle, Shield, CreditCard, Play, Tablet, FileText, CheckCircle, Search, Mail, ChevronDown, ChevronUp } from "lucide-react";

export default function HelpView() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [ticketName, setTicketName] = useState("");
  const [ticketEmail, setTicketEmail] = useState("");
  const [ticketMsg, setTicketMsg] = useState("");
  const [showDone, setShowDone] = useState(false);

  const categories = [
    { title: "Account & Login", icon: Shield, text: "Update subscription passwords, manage profile avatars, delete history logs." },
    { title: "Billing & Plans", icon: CreditCard, text: "Modify credit details, adjust pricing tiers, download vat receipt forms." },
    { title: "Playback & Audio", icon: Play, text: "Fix sound delays, troubleshoot 4K loading speeds, sync Dolby channels." },
    { title: "Devices & Sync", icon: Tablet, text: "Configure multi-screen streams on TV hardware, tablets, or consoles." }
  ];

  const faqs = [
    {
      q: "Does CineVerse support high resolution 4K HDR playback?",
      a: "Absolutely! Our Premium Tier plans offer complete support for immersive 4K Ultra HD and Dolby Atmos spatial surround audio systems, provided your output monitor or television complies with HDMI 2.2 standards."
    },
    {
      q: "How do I add or switch viewing profiles?",
      a: "Simply hover over the user avatar at the top right of the CineVerse header, and select from your family's available profiles. In kids mode, content filtering is automatically enforced."
    },
    {
      q: "Can I download movies to play without cellular connections?",
      a: "Yes! High-speed offline downloads are active on both our Standard and Premium packages. Simply click the download bookmark next to compatible articles within the mobile console."
    },
    {
      q: "Are contracts long-term or can I cancel anytime?",
      a: "CineVerse is completely flexible. There are no locking long-term contracts. You are free to pause, modify, or terminate your active subscription level anytime inside your profile manager."
    }
  ];

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName || !ticketEmail || !ticketMsg) return;

    setShowDone(true);
    setTicketName("");
    setTicketEmail("");
    setTicketMsg("");

    setTimeout(() => {
      setShowDone(false);
    }, 4000);
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left select-none animate-in fade-in duration-350" id="view-help">
      
      {/* Toast Ticket Success alert notification */}
      {showDone && (
        <div className="fixed top-20 right-4 sm:right-10 z-50 bg-emerald-950/95 border border-emerald-500/50 text-emerald-450 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-right-8">
          <CheckCircle className="text-emerald-400 stroke-[3]" size={18} />
          <div>
            <h4 className="font-bold text-white uppercase text-xxs">Ticket Dispatched Successfully</h4>
            <p className="text-zinc-400 font-normal mt-0.5">Reference id: #CV-993. We'll reply within 24 hours.</p>
          </div>
        </div>
      )}

      {/* Hero Header */}
      <div className="relative w-full h-[28vh] overflow-hidden bg-black flex items-center mb-8 px-4 sm:px-8 md:px-12 select-none">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&h=500&q=80"
            alt="Help banner"
            className="w-full h-full object-cover brightness-[0.22] blur-[1px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>

        <div className="relative z-10 max-w-xl text-left space-y-1.5 select-none">
          <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-widest pl-1 border-l-2 border-red-500">CineVerse Help Desk</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-sans">
            How can we support you?
          </h1>
          <p className="text-xs sm:text-sm text-zinc-405 leading-relaxed font-light">
            Search active categories, explore FAQs, or directly type support inquiry tickets down below.
          </p>
        </div>
      </div>

      {/* Categories Bento Panel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 mb-12 select-none text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <div key={idx} className="p-5 bg-zinc-900 border border-zinc-850/60 rounded-2xl space-y-3 hover:border-zinc-800 transition shadow block">
              <div className="p-3 bg-red-955/35 border border-red-900/60 text-red-505 rounded-xl w-fit">
                <cat.icon size={18} />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide leading-tight">{cat.title}</h3>
                <p className="text-[11px] text-zinc-400 font-light mt-1.5 leading-snug">{cat.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion & Form Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* FAQ Accordion column */}
          <div className="lg:col-span-7 space-y-4 text-left select-none">
            <h3 className="text-sm sm:text-base font-bold text-zinc-200 uppercase tracking-wide pb-2.5 border-b border-zinc-900 flex items-center gap-1.5">
              <HelpCircle className="text-red-500" size={16} />
              Frequently Asked Questions (FAQ)
            </h3>

            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-zinc-850/60 bg-zinc-900/40 hover:bg-zinc-900/70 rounded-xl overflow-hidden transition"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-4 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-white focus:outline-none"
                    >
                      <span className="pr-4 leading-relaxed">{faq.q}</span>
                      {isOpen ? <ChevronUp size={14} className="text-zinc-500" /> : <ChevronDown size={14} className="text-zinc-500" />}
                    </button>

                    {isOpen && (
                      <div className="p-4 pt-0 border-t border-zinc-850 bg-zinc-950/40 text-xxs sm:text-xs text-zinc-405 leading-relaxed font-light font-sans animate-in fade-in slide-in-from-top-1">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ticket Request feedback column form */}
          <div className="lg:col-span-5 select-none">
            <div className="bg-zinc-900 border border-zinc-850/80 p-5 sm:p-6 rounded-2xl text-left space-y-4 shadow-lg">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-200 flex items-center gap-1.5">
                  <Mail className="text-red-500" size={14} />
                  Submit Support Ticket
                </h3>
                <p className="text-[10px] sm:text-xxs text-zinc-505 leading-relaxed font-light mt-1">
                  Our specialized streaming technicians remain active 24/7.
                </p>
              </div>

              <form onSubmit={handleSendTicket} className="space-y-3.5 pt-1.5">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-zinc-500">Contact Name</label>
                  <input
                    type="text"
                    required
                    value={ticketName}
                    onChange={(e) => setTicketName(e.target.value)}
                    placeholder="Clara Oswald"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-semibold placeholder-zinc-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-zinc-500">Email coordinate</label>
                  <input
                    type="email"
                    required
                    value={ticketEmail}
                    onChange={(e) => setTicketEmail(e.target.value)}
                    placeholder="clara@tardis.com"
                    className="w-full bg-zinc-950 border border-zinc-805 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 font-semibold placeholder-zinc-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-zinc-505">Details regarding query</label>
                  <textarea
                    required
                    rows={3}
                    value={ticketMsg}
                    onChange={(e) => setTicketMsg(e.target.value)}
                    placeholder="E.g., Dolby sound channels latency with Apple device..."
                    className="w-full bg-zinc-950 border border-zinc-805 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-655 placeholder-zinc-505 font-light leading-relaxed resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-655 hover:bg-red-600 text-white font-black text-xs uppercase tracking-widest rounded-xl transition shadow-lg shadow-red-655/10 cursor-pointer"
                  id="btn-help-submit"
                >
                  Send Support Query
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
