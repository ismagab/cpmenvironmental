"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

const PROJECTS = [
  {
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
    category: "Environmental Remediation",
    title: "Bay Area Soil Cleanup",
    location: "San Francisco, CA",
    year: "2023",
  },
  {
    img: "https://images.unsplash.com/photo-1590599145008-e4ec48675a30?w=800&q=80&auto=format&fit=crop",
    category: "Asbestos Abatement",
    title: "Historic Building Abatement",
    location: "Sacramento, CA",
    year: "2023",
  },
  {
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80&auto=format&fit=crop",
    category: "Construction Management",
    title: "BART Station Renovation",
    location: "Oakland, CA",
    year: "2022",
  },
  {
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80&auto=format&fit=crop",
    category: "Lead Abatement",
    title: "Public School Lead Removal",
    location: "San Jose, CA",
    year: "2022",
  },
  {
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80&auto=format&fit=crop",
    category: "Selective Demolition",
    title: "Downtown Commercial Demo",
    location: "San Francisco, CA",
    year: "2021",
  },
  {
    img: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80&auto=format&fit=crop",
    category: "Mold Remediation",
    title: "Airport Terminal Mold Cleanup",
    location: "Sacramento, CA",
    year: "2021",
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

interface ProjectsProps { t: any; }

export default function ProjectsCarousel({ t }: ProjectsProps) {
  const { ref: headRef, visible: headVisible } = useReveal();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-scroll without plugin
  useEffect(() => {
    if (!emblaApi || !isPlaying) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 3500);
    return () => clearInterval(interval);
  }, [emblaApi, isPlaying]);

  const scrollPrev = useCallback(() => {
    setIsPlaying(false);
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    setIsPlaying(false);
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section id="projects" className="py-24 lg:py-36 bg-[#f5f0e8] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(126,203,96,0.12) 0%, transparent 50%)" }}
      />

      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div
          ref={headRef}
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 transition-all duration-700 ${
            headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div>
            <span className="inline-block text-[#7ecb60] text-xs font-semibold tracking-[4px] uppercase mb-4 border border-[#7ecb60]/30 bg-[#7ecb60]/10 rounded-full px-4 py-1.5">
              {t.carousel.badge}
            </span>
            <h2
              className="font-display text-[#0e1f15] leading-none"
              style={{ fontSize: "clamp(36px, 5vw, 68px)" }}
            >
              {t.carousel.title}
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border-2 border-[#1a4a2e]/20 flex items-center justify-center text-[#1a4a2e] hover:bg-[#1a4a2e] hover:text-white hover:border-[#1a4a2e] transition-all duration-300 text-xl"
            >
              ←
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border-2 border-[#1a4a2e]/20 flex items-center justify-center text-[#1a4a2e] hover:bg-[#1a4a2e] hover:text-white hover:border-[#1a4a2e] transition-all duration-300 text-xl"
            >
              →
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {PROJECTS.map((proj, i) => (
              <div
                key={i}
                className="flex-none w-full md:w-1/2 lg:w-1/3 pr-5"
              >
                <div className="group relative rounded-2xl overflow-hidden cursor-default" style={{ height: "420px" }}>
                  <Image
                    src={proj.img}
                    alt={proj.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f15] via-[#0e1f15]/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-[#7ecb60] text-[#0e1f15] text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                    {proj.year}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-[#7ecb60] text-[10px] font-semibold tracking-[3px] uppercase mb-2">
                      {proj.category}
                    </p>
                    <h3 className="font-display text-white text-2xl tracking-wide mb-1">{proj.title}</h3>
                    <p className="text-white/50 text-xs tracking-[2px] flex items-center gap-1">
                      <span>📍</span> {proj.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setIsPlaying(false); emblaApi?.scrollTo(i); }}
              className={`rounded-full transition-all duration-300 ${
                selectedIndex === i
                  ? "w-8 h-2 bg-[#7ecb60]"
                  : "w-2 h-2 bg-[#1a4a2e]/30 hover:bg-[#1a4a2e]/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 lg:h-16"
        >
          <path d="M0 0V30C360 60 720 0 1080 30C1260 45 1380 15 1440 30V60H0Z" fill="#0e1f15" />
        </svg>
      </div>
    </section>
  );
}
