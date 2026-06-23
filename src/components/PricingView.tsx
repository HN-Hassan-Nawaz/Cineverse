import React, { useState, useEffect } from "react";
import { CreditCard, Check, Sparkles, Award } from "lucide-react";
import { pricingPlans } from "../data";
import { PricingPlan } from "../types";

export default function PricingView() {
  const [activePlanId, setActivePlanId] = useState("p2"); // Defaults to Standard
  const [showToast, setShowToast] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState("Standard");

  // Load saved subscription level upon initialization
  useEffect(() => {
    const saved = localStorage.getItem("cineverse_subscription");
    if (saved) {
      const plan = pricingPlans.find(p => p.name === saved);
      if (plan) setActivePlanId(plan.id);
    }
  }, []);

  const handleSelectPlan = (plan: PricingPlan) => {
    setActivePlanId(plan.id);
    localStorage.setItem("cineverse_subscription", plan.name);
    setSelectedPlanName(plan.name);
    setShowToast(true);

    // Dispatch global event for profile updates syncing
    window.dispatchEvent(new Event("cineverse_profile_updated"));

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <div className="bg-zinc-950 pb-16 pt-20 sm:pt-24 min-h-screen text-left animate-in fade-in duration-300 relative select-none" id="view-pricing">
      
      {/* Toast Alert pop notification */}
      {showToast && (
        <div className="fixed top-20 right-4 sm:right-10 z-50 bg-emerald-950/95 border border-emerald-500/50 text-emerald-450 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-right-8">
          <Award className="text-emerald-400" size={18} />
          <div>
            <h4 className="font-bold text-white uppercase text-xxs">CineVerse Subscription Saved</h4>
            <p className="text-zinc-400 font-normal mt-0.5">Activated: <span className="text-emerald-400 font-extrabold">{selectedPlanName} Package</span></p>
          </div>
        </div>
      )}

      {/* Page Title */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center mb-12 select-none">
        <span className="text-red-500 text-xs font-black uppercase tracking-widest pl-1 border-l-2 border-red-550 inline-block mb-3">
          Subscription Packages
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-sans">
          Simple Plans. Unlimited Stream.
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 font-light mt-2 max-w-lg mx-auto leading-relaxed">
          Unlock high-fidelity 4K streamings, multi-device sync, offline downloads, and Dolby spatial audio feeds tailored to fit your household.
        </p>
      </div>

      {/* Grid Comparison layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 select-none">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan) => {
            const isSelected = activePlanId === plan.id;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 bg-zinc-900 border transition duration-300 ${
                  isSelected
                    ? "border-red-650 ring-2 ring-red-650/15 scale-[1.02] shadow-2xl bg-gradient-to-b from-zinc-900 via-zinc-900 to-red-950/20"
                    : "border-zinc-850 hover:border-zinc-800 hover:scale-[1.01]"
                }`}
                id={`pricing-plan-${plan.id}`}
              >
                {/* Popular badges overlay */}
                {plan.isPopular && (
                  <span className="absolute top-[-14px] left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-600 to-amber-500 text-white font-extrabold text-[10px] px-3.5 py-1 rounded-full uppercase tracking-widest shadow-md flex items-center gap-1">
                    <Sparkles size={11} fill="currentColor" />
                    Highly Recommended Selection
                  </span>
                )}

                {/* Plan Core Info */}
                <div className="text-left select-none">
                  <span className="text-zinc-500 font-black text-xxs uppercase tracking-wider block mb-1">
                    {plan.devices} Account
                  </span>
                  <h3 className="text-xl font-bold text-white uppercase font-sans tracking-wide">
                    {plan.name}
                  </h3>

                  <div className="flex items-baseline gap-1 mt-3 pb-4 border-b border-zinc-850/60 mb-6">
                    <span className="text-2xl sm:text-3xl font-black text-white">{plan.price}</span>
                    <span className="text-zinc-500 text-xs font-semibold">{plan.period}</span>
                  </div>

                  {/* Plan parameters bullet list */}
                  <div className="space-y-3.5 mb-8">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 block flex-shrink-0" />
                      <p className="text-zinc-400 font-medium">Resolution quality: <span className="text-zinc-200 font-bold">{plan.quality}</span></p>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-650 block flex-shrink-0" />
                      <p className="text-zinc-400 font-medium">Download support: <span className="text-zinc-200 font-bold">{plan.downloads}</span></p>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-650 block flex-shrink-0" />
                      <p className="text-zinc-400 font-medium">Audio spectrum: <span className="text-zinc-200 font-bold">{plan.audio}</span></p>
                    </div>

                    {/* General characteristics */}
                    <p className="text-[10px] uppercase font-black text-zinc-500 tracking-wider pt-2.5">Features Included:</p>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex gap-2.5 text-xs">
                        <Check size={12} className="text-red-500 mt-0.5 flex-shrink-0 stroke-[3]" />
                        <span className="text-zinc-300 font-light leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confirm Plan selection Button */}
                <div>
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wide transition active:scale-95 cursor-pointer ${
                      isSelected
                        ? "bg-red-655 text-white hover:bg-red-600 shadow-xl shadow-red-650/10"
                        : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white"
                    }`}
                    id={`btn-select-plan-${plan.id}`}
                  >
                    {isSelected ? "Select Active Tier" : "Upgrade to " + plan.name}
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
