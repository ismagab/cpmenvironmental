"use client";

import { useEffect, useRef, useState } from "react";

const ICONS = ["⏱️", "🏅", "🔧", "🦺", "💰", "🤝"];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

interface WhyUsProps { t: any; }

export default function WhyUs({ t }: WhyUsProps) {
  const { ref: headRef, visible: headVisible } = useReveal();

  return (
    <section className="py-24 lg:py-36 bg-[#0e1f15] relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(126,203,96,1) 1px, transparent 1px), linear-gradient(90deg, rgba(126,203,96,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#2d6a45]/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div
          ref={headRef}
          className={`text-center mb-20 transition-all duration-700 ${headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="inline-block text-[#7ecb60] text-xs font-semibold tracking-[4px] uppercase mb-4 border border-[#7ecb60]/30 bg-[#7ecb60]/10 rounded-full px-4 py-1.5">
            {t.whyus.badge}
          </span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: "clamp(36px, 5vw, 68px)" }}>
            {t.whyus.title}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#7ecb60] to-[#2d6a45] rounded-full mx-auto mt-8" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.whyus.items.map((item: any, i: number) => (
            <WhyCard key={i} item={item} index={i} icon={ICONS[i]} />
          ))}
        </div>

        {/* CTA band */}
        <div className={`mt-20 rounded-2xl relative overflow-hidden`}>
          <div className="bg-gradient-to-r from-[#1a4a2e] to-[#2d6a45] p-10 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 rounded-2xl border border-[#7ecb60]/20">
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #7ecb60 0%, transparent 60%)' }} />
            <div className="relative z-10 text-center lg:text-left">
              <h3 className="font-display text-white text-4xl lg:text-5xl tracking-wide mb-3">Ready to Start Your Project?</h3>
              <p className="text-white/60 font-light max-w-lg">Contact us today for a free consultation and project assessment. We serve all of Northern California.</p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <a href="#contact"
                className="bg-[#7ecb60] text-[#0e1f15] px-8 py-4 rounded-full font-semibold text-sm tracking-widest uppercase hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(126,203,96,0.4)] text-center">
                Get a Quote
              </a>
              <a href="tel:+14155525511"
                className="border border-white/30 text-white px-8 py-4 rounded-full font-medium text-sm tracking-widest uppercase hover:border-[#7ecb60] hover:text-[#7ecb60] transition-all duration-300 text-center backdrop-blur-sm">
                (415) 552-5511
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10 lg:h-16">
          <path d="M0 60V30C480 0 960 60 1440 30V60H0Z" fill="#f5f0e8" />
        </svg>
      </div>
    </section>
  );
}

function WhyCard({ item, index, icon }: { item: any; index: number; icon: string }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`card-shine relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#7ecb60]/40 hover:bg-white/8 transition-all duration-500 cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-all duration-300 ${hovered ? "bg-[#7ecb60] scale-110 shadow-[0_0_30px_rgba(126,203,96,0.4)]" : "bg-[#7ecb60]/10"}`}>
        {icon}
      </div>
      <h3 className="font-display text-white text-2xl tracking-wide mb-3">{item.title}</h3>
      <p className="text-white/50 text-sm leading-relaxed font-light">{item.desc}</p>

      {/* Bottom accent */}
      <div className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-gradient-to-r from-[#7ecb60] to-transparent transition-all duration-500 ${hovered ? "w-full" : "w-0"}`} />
    </div>
  );
}
