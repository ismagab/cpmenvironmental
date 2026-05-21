"use client";

import { useEffect, useRef, useState } from "react";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

interface ContactProps { t: any; }

export default function Contact({ t }: ContactProps) {
  const { ref: headRef, visible: headVisible } = useReveal();
  const { ref: leftRef, visible: leftVisible } = useReveal();
  const { ref: rightRef, visible: rightVisible } = useReveal();

  const [formState, setFormState] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1800);
  };

  const f = t.contact.form;

  return (
    <section id="contact" className="py-24 lg:py-36 bg-[#f5f0e8] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 85% 30%, rgba(26,74,46,0.12) 0%, transparent 50%)' }} />

      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div
          ref={headRef}
          className={`text-center mb-20 transition-all duration-700 ${headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="inline-block text-[#7ecb60] text-xs font-semibold tracking-[4px] uppercase mb-4 border border-[#7ecb60]/30 bg-[#7ecb60]/10 rounded-full px-4 py-1.5">
            {t.contact.badge}
          </span>
          <h2 className="font-display text-[#0e1f15] leading-none mb-4" style={{ fontSize: "clamp(36px, 5vw, 68px)" }}>
            {t.contact.title}
          </h2>
          <p className="text-[#667a6e] text-lg font-light max-w-lg mx-auto">{t.contact.subtitle}</p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#7ecb60] to-[#2d6a45] rounded-full mx-auto mt-8" />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left: Info */}
          <div
            ref={leftRef}
            className={`lg:col-span-2 flex flex-col gap-6 transition-all duration-700 ${leftVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="bg-[#0e1f15] rounded-2xl p-8 text-white">
              <h3 className="font-display text-2xl tracking-wide text-[#7ecb60] mb-6">Contact Information</h3>
              <div className="space-y-5">
                {[
                  { icon: "📞", label: t.contact.phone, value: "(415) 552-5511", href: "tel:+14155525511" },
                  { icon: "📠", label: t.contact.fax,   value: "(415) 543-6570", href: undefined },
                  { icon: "📍", label: t.contact.address, value: "1821 Union Street\nSan Francisco, CA 94123", href: "https://maps.google.com/?q=1821+Union+Street+San+Francisco+CA+94123" },
                  { icon: "🕐", label: t.contact.hours, value: t.contact.hoursVal, href: undefined },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-[#7ecb60]/10 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-[#7ecb60]/20 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-white/40 text-[10px] font-semibold tracking-[2px] uppercase mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                          className="text-white text-sm leading-relaxed hover:text-[#7ecb60] transition-colors whitespace-pre-line">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm leading-relaxed whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp card */}
            <a
              href="https://wa.me/14155355864"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#25D366] text-white rounded-2xl p-6 hover:bg-[#1db954] transition-colors duration-300 shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.5)] hover:scale-[1.02] transition-all"
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <div>
                <p className="font-semibold text-lg tracking-wide">WhatsApp</p>
                <p className="text-white/80 text-sm">+1 (415) 535-5864</p>
              </div>
              <span className="ml-auto text-2xl">→</span>
            </a>

            {/* Map embed placeholder */}
            <div className="rounded-2xl overflow-hidden h-48 relative bg-[#0e1f15]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.6!2d-122.4269!3d37.7986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808580e4a95c8f15%3A0x1f1f1f1f1f1f1f1f!2s1821+Union+St%2C+San+Francisco%2C+CA+94123!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="CPM Environmental Location"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div
            ref={rightRef}
            className={`lg:col-span-3 transition-all duration-700 ${rightVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.08)] border border-[#0e1f15]/5">
              {status === "sent" ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-[#7ecb60]/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
                  <h3 className="font-display text-[#0e1f15] text-3xl mb-3">{f.sent}</h3>
                  <p className="text-[#667a6e] font-light">We'll get back to you within one business day.</p>
                  <button onClick={() => setStatus("idle")}
                    className="mt-8 border border-[#1a4a2e]/20 text-[#1a4a2e] px-6 py-2 rounded-full text-sm font-medium hover:bg-[#1a4a2e] hover:text-white transition-all duration-300">
                    Send another
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-[#0e1f15] text-3xl tracking-wide mb-8">Send Us a Message</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[2px] uppercase text-[#667a6e] mb-2">{f.name}</label>
                      <input name="name" value={formState.name} onChange={handleChange} placeholder="John Smith"
                        className="w-full border border-[#0e1f15]/15 rounded-xl px-4 py-3 text-sm text-[#0e1f15] placeholder:text-[#ccc] focus:outline-none focus:border-[#7ecb60] focus:ring-2 focus:ring-[#7ecb60]/10 transition-all bg-[#f9f9f7]" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[2px] uppercase text-[#667a6e] mb-2">{f.email}</label>
                      <input name="email" type="email" value={formState.email} onChange={handleChange} placeholder="john@company.com"
                        className="w-full border border-[#0e1f15]/15 rounded-xl px-4 py-3 text-sm text-[#0e1f15] placeholder:text-[#ccc] focus:outline-none focus:border-[#7ecb60] focus:ring-2 focus:ring-[#7ecb60]/10 transition-all bg-[#f9f9f7]" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[2px] uppercase text-[#667a6e] mb-2">{f.phone}</label>
                      <input name="phone" value={formState.phone} onChange={handleChange} placeholder="+1 (415) 000-0000"
                        className="w-full border border-[#0e1f15]/15 rounded-xl px-4 py-3 text-sm text-[#0e1f15] placeholder:text-[#ccc] focus:outline-none focus:border-[#7ecb60] focus:ring-2 focus:ring-[#7ecb60]/10 transition-all bg-[#f9f9f7]" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold tracking-[2px] uppercase text-[#667a6e] mb-2">{f.service}</label>
                      <select name="service" value={formState.service} onChange={handleChange}
                        className="w-full border border-[#0e1f15]/15 rounded-xl px-4 py-3 text-sm text-[#0e1f15] focus:outline-none focus:border-[#7ecb60] focus:ring-2 focus:ring-[#7ecb60]/10 transition-all bg-[#f9f9f7] appearance-none cursor-pointer">
                        <option value="">{f.placeholder_service}</option>
                        {f.services.map((s: string) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mb-7">
                    <label className="block text-[10px] font-semibold tracking-[2px] uppercase text-[#667a6e] mb-2">{f.message}</label>
                    <textarea name="message" value={formState.message} onChange={handleChange} rows={5}
                      placeholder="Describe your project, location, and timeline..."
                      className="w-full border border-[#0e1f15]/15 rounded-xl px-4 py-3 text-sm text-[#0e1f15] placeholder:text-[#ccc] focus:outline-none focus:border-[#7ecb60] focus:ring-2 focus:ring-[#7ecb60]/10 transition-all bg-[#f9f9f7] resize-none" />
                  </div>
                  <button onClick={handleSubmit} disabled={status === "sending"}
                    className="w-full bg-[#1a4a2e] text-white py-4 rounded-xl font-semibold text-sm tracking-[2px] uppercase hover:bg-[#7ecb60] hover:text-[#0e1f15] transition-all duration-300 shadow-[0_4px_20px_rgba(26,74,46,0.25)] hover:shadow-[0_4px_30px_rgba(126,203,96,0.4)] disabled:opacity-70 disabled:cursor-not-allowed">
                    {status === "sending" ? (
                      <span className="flex items-center justify-center gap-3">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40 20" />
                        </svg>
                        {f.sending}
                      </span>
                    ) : f.send}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
