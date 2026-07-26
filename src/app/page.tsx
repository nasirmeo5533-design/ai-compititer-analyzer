"use client";

import { useState } from "react";
import {
  Search,
  Globe,
  BarChart3,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Link2,
  Image,
  FileText,
  Zap,
  Share2,
  Copy,
  RotateCcw,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface AnalysisResult {
  url: string;
  title: string;
  score: number;
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    canonical: string;
    robots: string;
  };
  headings: { h1: string[]; h2: string[]; h3: string[] };
  content: {
    wordCount: number;
    paragraphs: number;
    images: number;
    imagesWithoutAlt: number;
    links: number;
    internalLinks: number;
    externalLinks: number;
  };
  technical: {
    hasViewport: boolean;
    hasCharset: boolean;
    hasFavicon: boolean;
    hasStructuredData: boolean;
    hasSitemap: boolean;
    hasHttps: boolean;
    loadTime: number;
  };
  performance: {
    totalScripts: number;
    totalStylesheets: number;
    totalImages: number;
    lazyLoadedImages: number;
  };
  social: {
    hasFacebook: boolean;
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    hasInstagram: boolean;
  };
  analysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    recommendations: string[];
  };
}

function ScoreCircle({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 70 ? "#22C55E" : score >= 40 ? "#EAB308" : "#EF4444";

  return (
    <div className="relative w-32 h-32">
      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#1E293B" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color }}>{score}</span>
        <span className="text-xs text-gray-400">/100</span>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color = "text-orange-400" }: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 hover:border-orange-500/30 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={16} className={color} />
        <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
      </div>
      <span className="text-xl font-bold text-white">{value}</span>
    </div>
  );
}

function AnalysisSection({ title, items, icon: Icon, color, bgColor }: {
  title: string;
  items: string[];
  icon: React.ElementType;
  color: string;
  bgColor: string;
}) {
  const [open, setOpen] = useState(true);
  if (items.length === 0) return null;

  return (
    <div className="bg-[#1E293B] border border-[#334155] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 hover:bg-[#334155]/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg ${bgColor} flex items-center justify-center`}>
            <Icon size={16} className={color} />
          </div>
          <span className="font-semibold text-white">{title}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${bgColor} ${color}`}>{items.length}</span>
        </div>
        {open ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
              <span className={`mt-1 w-1.5 h-1.5 rounded-full ${color.replace("text-", "bg-")} shrink-0`} />
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TechnicalItem({ label, value }: { label: string; value: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[#334155] last:border-0">
      <span className="text-sm text-gray-400">{label}</span>
      {value ? (
        <CheckCircle2 size={16} className="text-green-400" />
      ) : (
        <XCircle size={16} className="text-red-400" />
      )}
    </div>
  );
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyReport = () => {
    if (!result) return;
    const report = `
AI Competitor Analysis Report
=============================
URL: ${result.url}
Score: ${result.score}/100

STRENGTHS:
${result.analysis.strengths.map((s) => `✅ ${s}`).join("\n")}

WEAKNESSES:
${result.analysis.weaknesses.map((w) => `❌ ${w}`).join("\n")}

OPPORTUNITIES:
${result.analysis.opportunities.map((o) => `💡 ${o}`).join("\n")}

RECOMMENDATIONS:
${result.analysis.recommendations.map((r) => `🎯 ${r}`).join("\n")}
    `.trim();

    navigator.clipboard.writeText(report);
    alert("Report copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Header */}
      <header className="border-b border-[#334155] bg-[#0F172A]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
              <Search size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Competitor Analyzer</h1>
              <p className="text-xs text-gray-400">Free SEO & Website Analysis</p>
            </div>
          </div>
          {result && (
            <button
              onClick={copyReport}
              className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-[#334155] rounded-lg text-sm text-gray-300 hover:border-orange-500/50 transition-colors"
            >
              <Copy size={14} />
              Copy Report
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Input Section */}
        <div className="mb-8">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                placeholder="Enter competitor website URL (e.g., amazon.com)"
                className="w-full pl-11 pr-4 py-3.5 bg-[#1E293B] border border-[#334155] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                disabled={loading}
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading || !url.trim()}
              className="px-6 py-3.5 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <RotateCcw size={18} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search size={18} />
                  Analyze
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3">
            <AlertTriangle size={18} className="text-red-400" />
            <span className="text-red-300">{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mb-4" />
            <p className="text-gray-400">Fetching website data...</p>
            <p className="text-sm text-gray-500 mt-1">This may take a few seconds</p>
          </div>
        )}

        {/* Results Dashboard */}
        {result && (
          <div className="space-y-6 animate-fade-in">
            {/* Score + URL */}
            <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <ScoreCircle score={result.score} />
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-xl font-bold text-white mb-1">{result.title}</h2>
                  <div className="flex items-center gap-2 justify-center md:justify-start text-sm text-gray-400">
                    <Link2 size={14} />
                    <a href={result.url} target="_blank" rel="noopener" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                      {result.url}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3 justify-center md:justify-start">
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {result.content.wordCount} words
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {result.content.links} links
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                      {result.technical.loadTime}ms load
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard icon={FileText} label="Words" value={result.content.wordCount.toLocaleString()} />
              <StatCard icon={Link2} label="Links" value={result.content.links} color="text-blue-400" />
              <StatCard icon={Image} label="Images" value={result.content.images} color="text-purple-400" />
              <StatCard icon={Zap} label="Scripts" value={result.performance.totalScripts} color="text-yellow-400" />
            </div>

            {/* Meta Preview */}
            <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Globe size={14} />
                Meta Tags Preview
              </h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-500">Title: </span>
                  <span className="text-blue-400">{result.meta.title || "Not set"}</span>
                </div>
                <div>
                  <span className="text-gray-500">Description: </span>
                  <span className="text-gray-300">{result.meta.description || "Not set"}</span>
                </div>
                {result.meta.keywords && (
                  <div>
                    <span className="text-gray-500">Keywords: </span>
                    <span className="text-gray-300">{result.meta.keywords}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Analysis Sections */}
            <div className="grid md:grid-cols-2 gap-4">
              <AnalysisSection
                title="Strengths"
                items={result.analysis.strengths}
                icon={CheckCircle2}
                color="text-green-400"
                bgColor="bg-green-500/10"
              />
              <AnalysisSection
                title="Weaknesses"
                items={result.analysis.weaknesses}
                icon={XCircle}
                color="text-red-400"
                bgColor="bg-red-500/10"
              />
              <AnalysisSection
                title="Opportunities"
                items={result.analysis.opportunities}
                icon={Lightbulb}
                color="text-yellow-400"
                bgColor="bg-yellow-500/10"
              />
              <AnalysisSection
                title="Recommendations"
                items={result.analysis.recommendations}
                icon={TrendingUp}
                color="text-orange-400"
                bgColor="bg-orange-500/10"
              />
            </div>

            {/* Technical */}
            <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Shield size={14} />
                Technical SEO
              </h3>
              <div className="grid md:grid-cols-2 gap-x-8">
                <TechnicalItem label="HTTPS" value={result.technical.hasHttps} />
                <TechnicalItem label="Viewport Meta" value={result.technical.hasViewport} />
                <TechnicalItem label="Charset" value={result.technical.hasCharset} />
                <TechnicalItem label="Favicon" value={result.technical.hasFavicon} />
                <TechnicalItem label="Structured Data" value={result.technical.hasStructuredData} />
                <TechnicalItem label="Sitemap Link" value={result.technical.hasSitemap} />
              </div>
            </div>

            {/* Headings */}
            {result.headings.h1.length > 0 && (
              <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Heading Structure
                </h3>
                <div className="space-y-2">
                  {result.headings.h1.map((h, i) => (
                    <div key={i} className="text-sm">
                      <span className="text-orange-400 font-mono text-xs">H1</span>
                      <span className="ml-2 text-white">{h}</span>
                    </div>
                  ))}
                  {result.headings.h2.slice(0, 5).map((h, i) => (
                    <div key={i} className="text-sm">
                      <span className="text-blue-400 font-mono text-xs">H2</span>
                      <span className="ml-2 text-gray-300">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Social */}
            <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Share2 size={14} />
                Social Media Presence
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "Facebook", present: result.social.hasFacebook },
                  { name: "Twitter/X", present: result.social.hasTwitter },
                  { name: "LinkedIn", present: result.social.hasLinkedIn },
                  { name: "Instagram", present: result.social.hasInstagram },
                ].map((s) => (
                  <span
                    key={s.name}
                    className={`text-sm px-3 py-1.5 rounded-lg border ${
                      s.present
                        ? "bg-green-500/10 text-green-400 border-green-500/20"
                        : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                    }`}
                  >
                    {s.present ? "✓" : "✗"} {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Landing Info */}
        {!result && !loading && !error && (
          <div className="py-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
              <BarChart3 size={36} className="text-orange-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Analyze Any Competitor</h2>
            <p className="text-gray-400 max-w-md mx-auto mb-8">
              Enter a competitor&apos;s URL above to get a detailed analysis of their SEO,
              content, and technical setup — completely free.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                { icon: Search, title: "SEO Analysis", desc: "Meta tags, headings, keywords" },
                { icon: BarChart3, title: "Content Audit", desc: "Words, images, links" },
                { icon: Shield, title: "Technical SEO", desc: "HTTPS, viewport, schema" },
              ].map((f) => (
                <div key={f.title} className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 text-left">
                  <f.icon size={20} className="text-orange-400 mb-3" />
                  <h3 className="font-semibold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#334155] mt-12 py-6 text-center text-sm text-gray-500">
        Built by Abeer Nasir · Powered by Next.js & Cheerio · 100% Free
      </footer>
    </div>
  );
}
