"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 18;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0e1f15]">
      {/* Logo */}
      <div className="flex flex-col items-center gap-6 mb-12">
        {/* SVG Logo */}
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"
          style={{ animation: "spin 3s linear infinite" }}>
          <circle cx="40" cy="40" r="36" stroke="#2d6a45" strokeWidth="2" />
          <circle cx="40" cy="40" r="28" stroke="#7ecb60" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M40 12 L40 20 M40 60 L40 68 M12 40 L20 40 M60 40 L68 40" stroke="#7ecb60" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="40" r="12" fill="#1a4a2e" />
          <text x="40" y="44" textAnchor="middle" fill="#7ecb60" fontSize="10" fontFamily="Bebas Neue, sans-serif" letterSpacing="1">CPM</text>
        </svg>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

        <div className="text-center">
          <p className="font-display text-[#7ecb60] text-3xl tracking-[6px]">CPM ENVIRONMENTAL</p>
          <p className="text-[#7ecb60]/50 text-xs tracking-[3px] mt-1 uppercase">Loading experience…</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#7ecb60] to-[#c8a96e] rounded-full transition-all duration-200 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className="text-[#7ecb60]/40 text-xs mt-4 tracking-widest font-display">
        {Math.min(Math.round(progress), 100)}%
      </p>
    </div>
  );
}
