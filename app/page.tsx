"use client";

import { useEffect, useState } from "react";
import { translations, detectLang, type Lang } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LoadingScreen from "@/components/LoadingScreen";

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLang(detectLang());
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  const t = translations[lang];

  if (loading) return <LoadingScreen />;

  return (
    <main className="relative">
      <Navbar t={t} lang={lang} setLang={setLang} />
      <Hero t={t} />
      <Services t={t} />
      <About t={t} />
      <ProjectsCarousel t={t} />
      <WhyUs t={t} />
      <Contact t={t} />
      <Footer t={t} />
      <WhatsAppButton label={t.whatsapp} />
    </main>
  );
}
