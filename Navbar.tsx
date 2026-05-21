"use client";

import { useEffect, useState } from "react";
import { type Lang } from "@/lib/i18n";

interface NavbarProps {
  t: any;
  lang: Lang;
  setLang: (l: Lang) => void;
}

export default function Navbar({ t, lang, setLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#about",    label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact",  label: t.nav.contact },
  ];

  const langs: Lang[] = ["en", "es", "fr"];
  const langLabel: Record<Lang, string> = { en: "EN", es: "ES", fr: "FR" };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0e1f15]/95 backdrop-blur-xl shadow-[0_2px_40px_rgba(0,0,0,0.4)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex-shrink-0">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <rect width="40" height="40" rx="9" fill="url(#logoGrad)" />
              <circle cx="20" cy="20" r="11" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
              <circle cx="20" cy="20" r="7" fill="rgba(255,255,255,0.1)" />
              <text x="20" y="23.5" textAnchor="middle" fill="white" fontSize="7" fontFamily="Bebas Neue, sans-serif" letterSpacing="0.5">CPM</text>
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2d6a45" />
                  <stop offset="1" stopColor="#7ecb60" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="leading-none">
            <p className="font-display text-white text-xl tracking-[3px] leading-none">CPM ENVIRONMENTAL</p>
            <p className="text-[#7ecb60] text-[9px] tracking-[2px] font-medium uppercase">Est. 1993 · San Francisco, CA</p>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-white/75 hover:text-[#7ecb60] text-[12px] font-medium tracking-[1.5px] uppercase transition-colors duration-200 relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#7ecb60] group-hover:w-full transition-all duration-300" />
            </a>
          ))}

          {/* Language switcher */}
          <div className="flex items-center border border-white/20 rounded-full overflow-hidden">
            {langs.map((l) => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-3 py-1 text-[10px] tracking-widest uppercase font-medium transition-all duration-200 ${
                  lang === l ? "bg-[#7ecb60] text-[#0e1f15]" : "text-white/60 hover:text-white"
                }`}>
                {langLabel[l]}
              </button>
            ))}
          </div>

          <a href="#contact"
            className="bg-[#7ecb60] text-[#0e1f15] px-5 py-2 rounded-full text-[11px] font-semibold tracking-[1.5px] uppercase hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(126,203,96,0.3)]">
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-400 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-[#0e1f15] border-t border-white/10 px-5 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-[#7ecb60] text-sm font-medium tracking-widest uppercase transition-colors">
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-2 mt-2">
            {langs.map((l) => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-medium border border-white/20 transition-all ${
                  lang === l ? "bg-[#7ecb60] text-[#0e1f15] border-[#7ecb60]" : "text-white/60"
                }`}>
                {langLabel[l]}
              </button>
            ))}
          </div>
          <a href="#contact" onClick={() => setMenuOpen(false)}
            className="bg-[#7ecb60] text-[#0e1f15] text-center py-3 rounded-full text-sm font-semibold tracking-widest uppercase mt-2">
            {t.nav.cta}
          </a>
        </div>
      </div>
    </nav>
  );
}
