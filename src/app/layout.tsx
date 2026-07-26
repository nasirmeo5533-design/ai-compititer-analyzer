import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Competitor Analyzer — Free SEO & Website Analysis Tool",
  description: "Analyze any competitor's website instantly. Get SEO scores, strengths, weaknesses, and actionable recommendations — 100% free, no API key required.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
