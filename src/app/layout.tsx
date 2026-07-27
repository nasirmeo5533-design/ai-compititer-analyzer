import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Competitor Analyzer — Free SEO & Website Analysis Tool",
  description: "Analyze any competitor's website instantly. Get SEO scores, strengths, weaknesses, and actionable recommendations — 100% free, no API key required.",
  keywords: ["SEO tool", "competitor analysis", "website analyzer", "free SEO", "meta tags checker", "AI analysis"],
  openGraph: {
    title: "AI Competitor Analyzer — Free SEO & Website Analysis Tool",
    description: "Analyze any competitor's website instantly. Get SEO scores, strengths, weaknesses, and actionable recommendations — 100% free, no API key required.",
    type: "website",
    url: "https://ai-compititer-analyzer.vercel.app",
    siteName: "AI Competitor Analyzer",
    images: [
      {
        url: "https://ai-compititer-analyzer.vercel.app/og.png",
        width: 1200,
        height: 630,
        alt: "AI Competitor Analyzer — Free SEO Analysis Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Competitor Analyzer — Free SEO & Website Analysis Tool",
    description: "Analyze any competitor's website instantly. Get SEO scores, strengths, weaknesses, and actionable recommendations — 100% free.",
    images: ["https://ai-compititer-analyzer.vercel.app/og.png"],
  },
  metadataBase: new URL("https://ai-compititer-analyzer.vercel.app"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  other: {
    "theme-color": "#000000",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AI Competitor Analyzer",
  url: "https://ai-compititer-analyzer.vercel.app",
  description: "Free SEO analysis tool. Analyze any competitor's website for meta tags, content, technical SEO, and more.",
  applicationCategory: "SEO Tool",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  creator: {
    "@type": "Person",
    name: "Abeer Nasir",
    url: "https://www.linkedin.com/in/abeer-nasir-3052b628a/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <noscript>
          <div style={{padding:"2rem",textAlign:"center",color:"#fff",background:"#000"}}>
            JavaScript is required to use this application. Please enable JavaScript in your browser.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
