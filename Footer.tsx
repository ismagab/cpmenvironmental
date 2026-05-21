"use client";

interface FooterProps { t: any; }

export default function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  const services = [
    "Asbestos Abatement", "Lead Abatement", "Environmental Remediation",
    "Mold Remediation", "Selective Demolition", "Construction Management",
  ];

  return (
    <footer className="bg-[#080f0a] text-white relative overflow-hidden">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#7ecb60]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 flex-shrink-0">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect width="40" height="40" rx="9" fill="url(#footerLogoGrad)" />
                  <circle cx="20" cy="20" r="11" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                  <text x="20" y="23.5" textAnchor="middle" fill="white" fontSize="7" fontFamily="Bebas Neue, sans-serif" letterSpacing="0.5">CPM</text>
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2d6a45" />
                      <stop offset="1" stopColor="#7ecb60" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <p className="font-display text-white text-lg tracking-[3px]">CPM ENVIRONMENTAL</p>
                <p className="text-[#7ecb60] text-[8px] tracking-[2px] uppercase">Est. 1993</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-light mb-6">{t.footer.tagline}</p>
            <p className="text-white/25 text-[10px] tracking-[1px]">{t.footer.legal}</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-[#7ecb60] text-lg tracking-[2px] mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-white/45 text-sm hover:text-[#7ecb60] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-[#7ecb60]/40 group-hover:bg-[#7ecb60] transition-colors" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-display text-[#7ecb60] text-lg tracking-[2px] mb-5">Service Areas</h4>
            <ul className="space-y-3 text-white/45 text-sm">
              {["San Francisco", "Sacramento", "Central Valley", "Oakland", "San Jose", "Bay Area"].map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#7ecb60]/40" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-[#7ecb60] text-lg tracking-[2px] mb-5">Contact</h4>
            <div className="space-y-4 text-white/45 text-sm">
              <p className="leading-relaxed">1821 Union Street<br />San Francisco, CA 94123</p>
              <a href="tel:+14155525511" className="block hover:text-[#7ecb60] transition-colors">(415) 552-5511</a>
              <a href="https://wa.me/14155355864" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#25D366] hover:text-[#7ecb60] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp: +1 (415) 535-5864
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs tracking-[1px]">
            © {year} Cooper Pugeda Management, Inc. DBA CPM Environmental. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <a key={item} href="#" className="text-white/25 text-xs hover:text-[#7ecb60] transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
