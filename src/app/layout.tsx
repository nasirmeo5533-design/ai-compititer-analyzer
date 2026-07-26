import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Competitor Analyzer — Free SEO & Website Analysis Tool",
  description: "Analyze any competitor's website instantly. Get SEO scores, strengths, weaknesses, and actionable recommendations — 100% free, no API key required.",
  keywords: ["SEO tool", "competitor analysis", "website analyzer", "free SEO", "meta tags checker"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
