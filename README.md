# AI Competitor Analyzer

A free, instant SEO analysis tool. Paste any website URL and get a complete breakdown of meta tags, content structure, technical SEO, and actionable insights — no API key required.

**Live:** [ai-competitor-analyzer.vercel.app](https://ai-competitor-analyzer.vercel.app)

---

## Features

- **SEO Score** — Proprietary algorithm evaluates 20+ ranking factors (score out of 100)
- **Meta Tag Analysis** — Title, description, OG tags, canonical URLs with Google search preview
- **Content Audit** — Word count, heading hierarchy, image alt text, link distribution
- **Technical SEO** — HTTPS, viewport, charset, favicon, structured data, sitemap checks
- **Performance Metrics** — Script count, stylesheets, lazy loading analysis
- **Social Detection** — Facebook, Twitter/X, LinkedIn, Instagram presence
- **Smart Recommendations** — Strengths, weaknesses, opportunities prioritized by impact
- **Export Reports** — Copy or download analysis as text file
- **History** — Local storage of recent analyses (up to 20)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| HTML Parsing | Cheerio |
| Icons | Lucide React |
| Deploy | Vercel |

## Project Structure

```
src/
├── app/
│   ├── api/analyze/route.ts   # API endpoint (POST)
│   ├── globals.css             # Design tokens & components
│   ├── layout.tsx              # Root layout + metadata
│   └── page.tsx                # Entry point (Landing ↔ Analyzer)
├── components/
│   ├── Header.tsx              # Navigation bar
│   ├── Landing.tsx             # Landing page (hero, features, tools, about, CTA)
│   ├── Analyzer.tsx            # Analysis dashboard (search, results, history)
│   └── ui/
│       ├── AnalysisBlock.tsx   # Collapsible analysis items
│       ├── Bar.tsx             # Progress bar
│       ├── ScoreRing.tsx       # Circular score display
│       ├── Stat.tsx            # Stat card
│       └── TechCheck.tsx       # Pass/fail row
└── lib/
    └── analyzer.ts             # SEO analysis engine (Cheerio-based)
```

## Getting Started

```bash
git clone https://github.com/your-username/ai-competitor-analyzer.git
cd ai-competitor-analyzer
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
|---------|------------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## How It Works

1. User enters a URL in the search input
2. Frontend sends POST request to `/api/analyze` with the URL
3. Server fetches the HTML using `fetch()` with browser-like headers
4. Cheerio parses the HTML and extracts:
   - Meta tags (title, description, OG tags, canonical)
   - Headings (H1-H6)
   - Content metrics (word count, images, links)
   - Technical checks (viewport, charset, favicon, etc.)
   - Performance data (scripts, stylesheets, lazy loading)
   - Social media links
5. Analysis engine generates strengths, weaknesses, opportunities, recommendations
6. Score calculated from 20+ weighted factors (max 100)
7. Results displayed in tabbed dashboard (Overview, SEO, Technical, Content)

## Design System

- **Primary:** `#FF6A00` (Orange)
- **Background:** `#000000` (Black)
- **Card:** `#111111`
- **Border:** `#1A1A1A`
- **Text:** `#FFFFFF` / `#A0A0A0` / `#666666`
- **Font:** Inter (Google Fonts)
- **Border Radius:** 12-16px
- **Animations:** fadeUp, fadeIn, slideDown, pulseGlow

## Deployment

Push to `main` branch triggers automatic Vercel deployment.

Manual deploy:
```bash
vercel --prod
```

## License

Free to use. Built by [Abeer Nasir](https://www.linkedin.com/in/abeer-nasir-3052b628a/).
