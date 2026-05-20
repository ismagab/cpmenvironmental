# CPM Environmental – Next.js Landing Page

Modern, responsive, multilingual landing page for cpmenvironmental.com.

## ✨ Features
- **Multilingual** – auto-detects browser language (English, Spanish, French)
- **Animated loading screen** with progress bar
- **Sticky navbar** with language switcher + mobile hamburger
- **Hero** with parallax background, animated stats
- **Services** section with hover cards and real Unsplash images
- **About** section with image collage
- **Projects carousel** with Embla (auto-scroll + dots)
- **Why Us** grid with animated cards
- **Contact** section with form + Google Maps embed
- **WhatsApp floating button** (+1 415-535-5864) with pulse animation
- **Scroll-reveal animations** on every section
- **Wave dividers** between sections
- **Footer** with service areas, links, legal info

## 🚀 Deploy to Vercel

### Option A – Vercel CLI (fastest)
```bash
npm install -g vercel
cd cpm-environmental
npm install
vercel --prod
```

### Option B – GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### Option C – Vercel Dashboard drag-and-drop
1. Run locally first: `npm install && npm run build`
2. Zip the entire folder
3. Go to https://vercel.com → drag-and-drop the zip

## 🏃 Run locally
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 📁 Project Structure
```
cpm-environmental/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   ├── page.tsx         # Main page (entry point)
│   └── globals.css      # Global styles + Tailwind
├── components/
│   ├── LoadingScreen.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── About.tsx
│   ├── ProjectsCarousel.tsx
│   ├── WhyUs.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── lib/
│   └── i18n.ts          # All translations (EN/ES/FR)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

## 🌍 Adding More Languages
Edit `lib/i18n.ts` — add a new key under `translations` and add it to the `detectLang()` function.

## 📞 Contact Info Configured
- Phone: (415) 552-5511
- Fax: (415) 543-6570
- WhatsApp: +1 (415) 535-5864
- Address: 1821 Union Street, San Francisco, CA 94123
