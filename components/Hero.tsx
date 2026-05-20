"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface HeroProps { t: any; }

export default function Hero({ t }: HeroProps) {
  const [offsetY, setOffsetY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${offsetY * 0.35}px)` }}
      >
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1800&q=85&auto=format&fit=crop"
          alt="Environmental remediation construction site"
          fill className="object-cover" priority
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1f15]/95 via-[#0e1f15]/80 to-[#0e1f15]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f15] via-transparent to-transparent" />
      </div>

      {/* Decorative green orb */}
      <div className="absolute top-1/4 right-[10%] w-96 h-96 rounded-full bg-[#7ecb60]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[20%] w-64 h-64 rounded-full bg-[#2d6a45]/20 blur-[80px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(126,203,96,1) 1px, transparent 1px), linear-gradient(90deg, rgba(126,203,96,1) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-28 pb-20 lg:pt-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 border border-[#7ecb60]/30 bg-[#7ecb60]/10 rounded-full px-4 py-1.5 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#7ecb60] animate-pulse" />
            <span className="text-[#7ecb60] text-xs font-medium tracking-[2px] uppercase">{t.hero.badge}</span>
          </div>

          {/* Headline */}
          <h1
            className={`font-display text-white leading-[0.92] mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "350ms", fontSize: "clamp(60px, 9vw, 130px)" }}
          >
            <span className="block">{t.hero.title1}</span>
            <span className="block shimmer-text">{t.hero.title2}</span>
            <span className="block text-white/80">{t.hero.title3}</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-white/65 text-lg leading-relaxed mb-10 max-w-xl font-light transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "500ms" }}
          >
            {t.hero.subtitle}
          </p>

          {/* CTA buttons */}
          <div
            className={`flex flex-wrap gap-4 mb-20 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "650ms" }}
          >
            <a href="#services"
              className="bg-[#7ecb60] text-[#0e1f15] px-8 py-4 rounded-full font-semibold text-sm tracking-widest uppercase hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(126,203,96,0.35)] hover:shadow-[0_0_60px_rgba(126,203,96,0.5)] hover:scale-105">
              {t.hero.cta1}
            </a>
            <a href="#contact"
              className="border border-white/30 text-white px-8 py-4 rounded-full font-medium text-sm tracking-widest uppercase hover:border-[#7ecb60] hover:text-[#7ecb60] transition-all duration-300 backdrop-blur-sm hover:scale-105">
              {t.hero.cta2}
            </a>
          </div>

          {/* Stats */}
          <div
            className={`flex flex-wrap gap-8 lg:gap-12 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "800ms" }}
          >
            {[
              { value: t.hero.stat1, label: t.hero.stat1l },
              { value: t.hero.stat2, label: t.hero.stat2l },
              { value: t.hero.stat3, label: t.hero.stat3l },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-1 border-l-2 border-[#7ecb60]/40 pl-5">
                <span className="font-display text-[#7ecb60] text-5xl leading-none">{stat.value}</span>
                <span className="text-white/50 text-xs tracking-[2px] uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/30 text-[9px] tracking-[3px] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#7ecb60]/60 to-transparent animate-pulse" />
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 lg:h-20">
          <path d="M0 80V40C240 0 480 80 720 40C960 0 1200 80 1440 40V80H0Z" fill="#f5f0e8" />
        </svg>
      </div>
    </section>
  );
}
