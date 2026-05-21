"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

interface AboutProps { t: any; }

export default function About({ t }: AboutProps) {
  const { ref: leftRef, visible: leftVisible } = useReveal();
  const { ref: rightRef, visible: rightVisible } = useReveal();

  return (
    <section id="about" className="py-24 lg:py-36 bg-[#0e1f15] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at center, #7ecb60 0%, transparent 70%)' }} />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-[#7ecb60]/10 pointer-events-none" />
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#7ecb60]/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Images collage */}
        <div
          ref={leftRef}
          className={`relative transition-all duration-900 ${leftVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"}`}
        >
          <div className="grid grid-cols-2 gap-4 relative">
            {/* Main large image */}
            <div className="col-span-2 relative rounded-2xl overflow-hidden h-72 lg:h-80">
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=85&auto=format&fit=crop"
                alt="Construction management team" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f15]/60 to-transparent" />
              {/* Est. badge */}
              <div className="absolute bottom-4 left-4 bg-[#7ecb60] text-[#0e1f15] px-4 py-2 rounded-xl font-display text-lg tracking-widest">
                EST. 1993
              </div>
            </div>
            {/* Two smaller */}
            <div className="relative rounded-2xl overflow-hidden h-44">
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80&auto=format&fit=crop"
                alt="Environmental project" fill className="object-cover" />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-44">
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80&auto=format&fit=crop"
                alt="Safety inspection" fill className="object-cover" />
              {/* Floating stat card */}
              <div className="absolute -right-4 -bottom-4 bg-[#1a4a2e] border border-[#7ecb60]/20 rounded-2xl p-4 shadow-2xl animate-float">
                <p className="font-display text-[#7ecb60] text-4xl leading-none">50+</p>
                <p className="text-white/50 text-[10px] tracking-[2px] uppercase mt-1">Yrs Combined<br/>PM Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div
          ref={rightRef}
          className={`transition-all duration-900 ${rightVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`}
        >
          <span className="inline-block text-[#7ecb60] text-xs font-semibold tracking-[4px] uppercase mb-6 border border-[#7ecb60]/30 bg-[#7ecb60]/10 rounded-full px-4 py-1.5">
            {t.about.badge}
          </span>
          <h2 className="font-display text-white mb-8 leading-none" style={{ fontSize: "clamp(36px, 4.5vw, 64px)" }}>
            {t.about.title}
          </h2>

          <div className="space-y-5 text-white/65 font-light leading-relaxed mb-10">
            <p>{t.about.body1}</p>
            <p>{t.about.body2}</p>
            <p>{t.about.body3}</p>
          </div>

          {/* Badges/certifications */}
          <div className="grid grid-cols-2 gap-3 mb-10">
            {t.about.stats.map((s: string, i: number) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 hover:border-[#7ecb60]/40 transition-colors duration-300">
                <div className="w-2 h-2 rounded-full bg-[#7ecb60] flex-shrink-0" />
                <span className="text-white/75 text-xs font-medium tracking-wide">{s}</span>
              </div>
            ))}
          </div>

          {/* Leadership */}
          <div className="border-t border-white/10 pt-8">
            <p className="text-white/30 text-[10px] tracking-[3px] uppercase mb-5">Leadership</p>
            <div className="flex gap-6">
              {[
                { name: "Ismael G. Pugeda", title: "President" },
                { name: "Jeffrey J. Cooper", title: "Vice President" },
              ].map((person, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2d6a45] to-[#7ecb60] flex items-center justify-center font-display text-white text-sm">
                    {person.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{person.name}</p>
                    <p className="text-[#7ecb60] text-[10px] tracking-[1px] uppercase">{person.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10 lg:h-16">
          <path d="M0 60V30C480 60 960 0 1440 30V60H0Z" fill="#f5f0e8" />
        </svg>
      </div>
    </section>
  );
}
