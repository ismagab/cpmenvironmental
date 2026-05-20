"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SERVICE_IMAGES = [
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590599145008-e4ec48675a30?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80&auto=format&fit=crop",
];

const SERVICE_ICONS = ["🛡️","⚗️","🌿","💧","🏗️","📋"];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

interface ServicesProps { t: any; }

export default function Services({ t }: ServicesProps) {
  const { ref: headRef, visible: headVisible } = useReveal();

  return (
    <section id="services" className="py-24 lg:py-36 bg-[#f5f0e8] relative">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(126,203,96,0.08) 0%, transparent 60%), radial-gradient(circle at 10% 80%, rgba(26,74,46,0.06) 0%, transparent 50%)' }} />

      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div ref={headRef} className={`text-center mb-20 transition-all duration-700 ${headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="inline-block text-[#7ecb60] text-xs font-semibold tracking-[4px] uppercase mb-4 border border-[#7ecb60]/30 bg-[#7ecb60]/8 rounded-full px-4 py-1.5">
            {t.services.badge}
          </span>
          <h2 className="font-display text-[#0e1f15] mb-6 leading-none" style={{ fontSize: "clamp(36px, 5vw, 68px)" }}>
            {t.services.title}
          </h2>
          <p className="text-[#667a6e] text-lg max-w-2xl mx-auto leading-relaxed font-light">
            {t.services.subtitle}
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#7ecb60] to-[#2d6a45] rounded-full mx-auto mt-8" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((item: any, i: number) => (
            <ServiceCard key={i} item={item} index={i} imgSrc={SERVICE_IMAGES[i]} icon={SERVICE_ICONS[i]} />
          ))}
        </div>
      </div>

      {/* Wave to next section */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10 lg:h-16">
          <path d="M0 60V30C360 0 720 60 1080 30C1260 15 1380 45 1440 30V60H0Z" fill="#0e1f15" />
        </svg>
      </div>
    </section>
  );
}

function ServiceCard({ item, index, imgSrc, icon }: { item: any; index: number; imgSrc: string; icon: string }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`card-shine group relative rounded-2xl overflow-hidden cursor-default transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image src={imgSrc} alt={item.title} fill className={`object-cover transition-transform duration-700 ${hovered ? "scale-110" : "scale-100"}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f15] via-[#0e1f15]/30 to-transparent" />
        <div className="absolute top-4 left-4 w-10 h-10 bg-[#7ecb60] rounded-xl flex items-center justify-center text-lg shadow-lg">
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white p-6 border-b-2 border-transparent group-hover:border-[#7ecb60] transition-colors duration-300">
        <h3 className="font-display text-[#0e1f15] text-2xl tracking-wide mb-3">{item.title}</h3>
        <p className="text-[#667a6e] text-sm leading-relaxed font-light">{item.desc}</p>
        <div className="mt-5 flex items-center gap-2 text-[#7ecb60] text-xs font-semibold tracking-widest uppercase group-hover:gap-3 transition-all duration-300">
          <span>Learn More</span>
          <span className="text-base leading-none">→</span>
        </div>
      </div>
    </div>
  );
}
