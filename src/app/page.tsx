"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Globe,
  BarChart3,
  Shield,
  TrendingUp,
  TrendingDown,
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
  ChevronRight,
  Clock,
  Target,
  Eye,
  Smartphone,
  Monitor,
  ArrowRight,
  Download,
  History,
  Trash2,
  Bookmark,
  Info,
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

interface HistoryItem {
  url: string;
  score: number;
  timestamp: number;
}

function ScoreRing({ score, size = 160 }: { score: number; size?: number }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 70 ? "#22C55E" : score >= 40 ? "#F59E0B" : "#EF4444";
  const bgColor = score >= 70 ? "#DCFCE7" : score >= 40 ? "#FEF3C7" : "#FEE2E2";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-[2000ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-bold text-slate-800" style={{ fontSize: size * 0.22 }}>{score}</span>
        <span className="text-slate-400" style={{ fontSize: size * 0.08 }}>/ 100</span>
        <span
          className="mt-1 font-medium px-2 py-0.5 rounded-full text-xs"
          style={{ background: bgColor, color }}
        >
          {score >= 70 ? "Good" : score >= 40 ? "Average" : "Poor"}
        </span>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color = "text-blue-600" }: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 card-hover">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
          <Icon size={16} className={color} />
        </div>
        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-2xl font-bold text-slate-800">{value}</div>
      {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
    </div>
  );
}

function AnalysisSection({ title, items, icon: Icon, color, bgColor, borderColor }: {
  title: string;
  items: string[];
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
}) {
  const [open, setOpen] = useState(true);
  if (items.length === 0) return null;

  return (
    <div className={`bg-white border ${borderColor} rounded-xl overflow-hidden card-hover`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-lg ${bgColor} flex items-center justify-center`}>
            <Icon size={18} className={color} />
          </div>
          <div className="text-left">
            <span className="font-semibold text-slate-800">{title}</span>
            <span className={`ml-2 text-xs font-medium px-2 py-0.5 rounded-full ${bgColor} ${color}`}>
              {items.length}
            </span>
          </div>
        </div>
        {open ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-slate-600 py-1.5 border-b border-slate-50 last:border-0">
              <span className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${color.replace("text-", "bg-")}`} />
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TechnicalCheck({ label, value, description }: { label: string; value: boolean; description?: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0 group">
      <div className="flex items-center gap-3">
        <div className={`w-7 h-7 rounded-full flex items-center justify-center ${value ? "bg-emerald-50" : "bg-red-50"}`}>
          {value ? <CheckCircle2 size={14} className="text-emerald-500" /> : <XCircle size={14} className="text-red-400" />}
        </div>
        <div>
          <span className="text-sm font-medium text-slate-700">{label}</span>
          {description && <span className="text-xs text-slate-400 ml-2">({description})</span>}
        </div>
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${value ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
        {value ? "Pass" : "Fail"}
      </span>
    </div>
  );
}

function ProgressBar({ label, current, total, color = "bg-blue-500" }: {
  label: string;
  current: number;
  total: number;
  color?: string;
}) {
  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-slate-500">{label}</span>
        <span className="font-medium text-slate-700">{current} / {total}</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full progress-bar ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "seo" | "technical" | "content">("overview");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("analysis-history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const saveToHistory = (r: AnalysisResult) => {
    const item: HistoryItem = { url: r.url, score: r.score, timestamp: Date.now() };
    const updated = [item, ...history.filter((h) => h.url !== r.url)].slice(0, 20);
    setHistory(updated);
    localStorage.setItem("analysis-history", JSON.stringify(updated));
  };

  const handleAnalyze = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    setActiveTab("overview");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setResult(data);
      saveToHistory(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyReport = useCallback(() => {
    if (!result) return;
    const report = [
      "AI COMPETITOR ANALYSIS REPORT",
      "=".repeat(40),
      `URL: ${result.url}`,
      `Score: ${result.score}/100`,
      "",
      "STRENGTHS",
      ...result.analysis.strengths.map((s) => `  + ${s}`),
      "",
      "WEAKNESSES",
      ...result.analysis.weaknesses.map((w) => `  - ${w}`),
      "",
      "OPPORTUNITIES",
      ...result.analysis.opportunities.map((o) => `  * ${o}`),
      "",
      "RECOMMENDATIONS",
      ...result.analysis.recommendations.map((r) => `  > ${r}`),
    ].join("\n");
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [result]);

  const downloadReport = useCallback(() => {
    if (!result) return;
    const report = [
      "AI COMPETITOR ANALYSIS REPORT",
      "=".repeat(40),
      `URL: ${result.url}`,
      `Score: ${result.score}/100`,
      `Title: ${result.meta.title}`,
      `Description: ${result.meta.description}`,
      "",
      "--- STRENGTHS ---",
      ...result.analysis.strengths.map((s) => `+ ${s}`),
      "",
      "--- WEAKNESSES ---",
      ...result.analysis.weaknesses.map((w) => `- ${w}`),
      "",
      "--- OPPORTUNITIES ---",
      ...result.analysis.opportunities.map((o) => `* ${o}`),
      "",
      "--- RECOMMENDATIONS ---",
      ...result.analysis.recommendations.map((r) => `> ${r}`),
    ].join("\n");
    const blob = new Blob([report], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `analysis-${new URL(result.url).hostname}.txt`;
    a.click();
  }, [result]);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("analysis-history");
  };

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Eye },
    { id: "seo" as const, label: "SEO & Meta", icon: Target },
    { id: "technical" as const, label: "Technical", icon: Shield },
    { id: "content" as const, label: "Content", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <BarChart3 size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">Competitor Analyzer</h1>
              <p className="text-[11px] text-slate-400 -mt-0.5">Free SEO & Website Analysis Tool</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {result && (
              <>
                <button
                  onClick={downloadReport}
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-medium text-slate-600 transition-colors"
                >
                  <Download size={14} />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <button
                  onClick={copyReport}
                  className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-xs font-medium text-blue-600 transition-colors"
                >
                  {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                  <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Search Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                placeholder="Enter competitor website URL (e.g., amazon.com, shopify.com)"
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                disabled={loading}
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading || !url.trim()}
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm shadow-blue-200"
            >
              {loading ? (
                <>
                  <RotateCcw size={16} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search size={16} />
                  Analyze
                </>
              )}
            </button>
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Info size={12} /> No API key required</span>
            <span className="flex items-center gap-1"><Shield size={12} /> 100% free</span>
            <span className="flex items-center gap-1"><Zap size={12} /> Instant results</span>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 animate-fade-in-up">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <AlertTriangle size={16} className="text-red-500" />
            </div>
            <div>
              <span className="text-sm font-medium text-red-700">Analysis Failed</span>
              <p className="text-xs text-red-500 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
            <div className="relative mb-6">
              <div className="w-20 h-20 border-4 border-blue-100 rounded-full" />
              <div className="absolute inset-0 w-20 h-20 border-4 border-blue-600 rounded-full border-t-transparent animate-spin" />
            </div>
            <p className="text-lg font-semibold text-slate-700">Analyzing website...</p>
            <p className="text-sm text-slate-400 mt-1">Fetching meta tags, content, and technical data</p>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="animate-fade-in-up space-y-6">
            {/* Score + Info Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <ScoreRing score={result.score} />
                <div className="flex-1 text-center lg:text-left">
                  <h2 className="text-2xl font-bold text-slate-800 mb-1">{result.title}</h2>
                  <div className="flex items-center gap-2 justify-center lg:justify-start text-sm text-slate-500 mb-4">
                    <Link2 size={14} />
                    <a href={result.url} target="_blank" rel="noopener" className="hover:text-blue-600 transition-colors flex items-center gap-1 underline decoration-dotted underline-offset-2">
                      {result.url}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 font-medium border border-blue-100">
                      {result.content.wordCount.toLocaleString()} words
                    </span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-purple-50 text-purple-600 font-medium border border-purple-100">
                      {result.content.links} links
                    </span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 font-medium border border-emerald-100">
                      {result.content.images} images
                    </span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-amber-50 text-amber-600 font-medium border border-amber-100">
                      {result.technical.loadTime}ms
                    </span>
                    {result.technical.hasHttps && (
                      <span className="text-xs px-3 py-1.5 rounded-lg bg-green-50 text-green-600 font-medium border border-green-100">
                        HTTPS
                      </span>
                    )}
                  </div>
                </div>
                <div className="hidden lg:flex flex-col items-end gap-2">
                  <button
                    onClick={downloadReport}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <Download size={14} />
                    Download Report
                  </button>
                  <button
                    onClick={copyReport}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    {copied ? <CheckCircle2 size={14} className="text-green-500" /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy to Clipboard"}
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-sm flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex-1 justify-center ${
                    activeTab === tab.id
                      ? "tab-active"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  <tab.icon size={15} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-fade-in-up">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <StatCard icon={FileText} label="Words" value={result.content.wordCount.toLocaleString()} sub={`${result.content.paragraphs} paragraphs`} />
                  <StatCard icon={Link2} label="Links" value={result.content.links} sub={`${result.content.internalLinks} internal, ${result.content.externalLinks} external`} color="text-blue-600" />
                  <StatCard icon={Image} label="Images" value={result.content.images} sub={`${result.content.imagesWithoutAlt} missing alt`} color="text-purple-600" />
                  <StatCard icon={Zap} label="Scripts" value={result.performance.totalScripts} sub={`${result.performance.totalStylesheets} stylesheets`} color="text-amber-600" />
                </div>

                {/* Analysis Grid */}
                <div className="grid lg:grid-cols-2 gap-4">
                  <AnalysisSection
                    title="Strengths"
                    items={result.analysis.strengths}
                    icon={TrendingUp}
                    color="text-emerald-600"
                    bgColor="bg-emerald-50"
                    borderColor="border-emerald-200"
                  />
                  <AnalysisSection
                    title="Weaknesses"
                    items={result.analysis.weaknesses}
                    icon={TrendingDown}
                    color="text-red-500"
                    bgColor="bg-red-50"
                    borderColor="border-red-200"
                  />
                  <AnalysisSection
                    title="Opportunities"
                    items={result.analysis.opportunities}
                    icon={Lightbulb}
                    color="text-amber-600"
                    bgColor="bg-amber-50"
                    borderColor="border-amber-200"
                  />
                  <AnalysisSection
                    title="Recommendations"
                    items={result.analysis.recommendations}
                    icon={Target}
                    color="text-blue-600"
                    bgColor="bg-blue-50"
                    borderColor="border-blue-200"
                  />
                </div>

                {/* Social */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Share2 size={14} />
                    Social Media Presence
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { name: "Facebook", present: result.social.hasFacebook, icon: "f" },
                      { name: "Twitter/X", present: result.social.hasTwitter, icon: "𝕏" },
                      { name: "LinkedIn", present: result.social.hasLinkedIn, icon: "in" },
                      { name: "Instagram", present: result.social.hasInstagram, icon: "📷" },
                    ].map((s) => (
                      <div
                        key={s.name}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium ${
                          s.present
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-50 text-slate-400 border-slate-200"
                        }`}
                      >
                        {s.present ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        {s.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "seo" && (
              <div className="space-y-6 animate-fade-in-up">
                {/* Meta Preview */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Globe size={16} className="text-blue-600" />
                      Google Search Preview
                    </h3>
                  </div>
                  <div className="p-5">
                    <div className="max-w-xl">
                      <p className="text-sm text-slate-500 mb-1">{result.url}</p>
                      <h4 className="text-lg text-blue-700 hover:underline cursor-pointer font-medium mb-1">
                        {result.meta.title || "No title set"}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {result.meta.description || "No meta description set"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Meta Details */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Target size={16} className="text-blue-600" />
                      Meta Tags Analysis
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {[
                      { label: "Title", value: result.meta.title, length: result.meta.title.length, ideal: "30-60 chars" },
                      { label: "Description", value: result.meta.description, length: result.meta.description.length, ideal: "120-160 chars" },
                      { label: "Keywords", value: result.meta.keywords, length: result.meta.keywords?.length || 0, ideal: "Relevant keywords" },
                      { label: "OG Title", value: result.meta.ogTitle, length: result.meta.ogTitle?.length || 0, ideal: "Social sharing title" },
                      { label: "OG Description", value: result.meta.ogDescription, length: result.meta.ogDescription?.length || 0, ideal: "Social sharing desc" },
                      { label: "Canonical URL", value: result.meta.canonical, length: result.meta.canonical?.length || 0, ideal: "Prevent duplicates" },
                    ].map((item) => (
                      <div key={item.label} className="px-5 py-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-slate-500 uppercase">{item.label}</span>
                          <span className="text-xs text-slate-400">{item.length} chars · {item.ideal}</span>
                        </div>
                        <p className={`text-sm ${item.value ? "text-slate-700" : "text-red-400 italic"}`}>
                          {item.value || "Not set"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Headings */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <FileText size={16} className="text-blue-600" />
                      Heading Structure
                    </h3>
                  </div>
                  <div className="p-5 space-y-4">
                    {result.headings.h1.length > 0 && (
                      <div>
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">H1 ({result.headings.h1.length})</span>
                        <div className="mt-2 space-y-1">
                          {result.headings.h1.map((h, i) => (
                            <div key={i} className="text-sm text-slate-700 pl-3 border-l-2 border-blue-200">{h}</div>
                          ))}
                        </div>
                      </div>
                    )}
                    {result.headings.h2.length > 0 && (
                      <div>
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded">H2 ({result.headings.h2.length})</span>
                        <div className="mt-2 space-y-1">
                          {result.headings.h2.slice(0, 8).map((h, i) => (
                            <div key={i} className="text-sm text-slate-600 pl-3 border-l-2 border-slate-200">{h}</div>
                          ))}
                          {result.headings.h2.length > 8 && (
                            <div className="text-xs text-slate-400 pl-3">+{result.headings.h2.length - 8} more</div>
                          )}
                        </div>
                      </div>
                    )}
                    {result.headings.h1.length === 0 && result.headings.h2.length === 0 && (
                      <p className="text-sm text-slate-400 italic">No headings found on this page</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "technical" && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Shield size={16} className="text-blue-600" />
                      Technical SEO Checks
                    </h3>
                  </div>
                  <div className="p-5">
                    <div className="grid md:grid-cols-2 gap-x-8">
                      <TechnicalCheck label="HTTPS" value={result.technical.hasHttps} description="Secure connection" />
                      <TechnicalCheck label="Viewport" value={result.technical.hasViewport} description="Mobile responsive" />
                      <TechnicalCheck label="Charset" value={result.technical.hasCharset} description="Character encoding" />
                      <TechnicalCheck label="Favicon" value={result.technical.hasFavicon} description="Browser tab icon" />
                      <TechnicalCheck label="Structured Data" value={result.technical.hasStructuredData} description="Schema markup" />
                      <TechnicalCheck label="Sitemap" value={result.technical.hasSitemap} description="XML sitemap" />
                    </div>
                  </div>
                </div>

                {/* Performance */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Zap size={16} className="text-blue-600" />
                      Performance Metrics
                    </h3>
                  </div>
                  <div className="p-5 space-y-4">
                    <ProgressBar label="External Scripts" current={result.performance.totalScripts} total={15} color="bg-amber-500" />
                    <ProgressBar label="Stylesheets" current={result.performance.totalStylesheets} total={10} color="bg-purple-500" />
                    <ProgressBar label="Images" current={result.performance.totalImages} total={20} color="bg-blue-500" />
                    <ProgressBar label="Lazy Loaded Images" current={result.performance.lazyLoadedImages} total={result.performance.totalImages} color="bg-emerald-500" />
                  </div>
                </div>

                {/* Score Breakdown */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <BarChart3 size={16} className="text-blue-600" />
                      Score Breakdown
                    </h3>
                  </div>
                  <div className="p-5 space-y-4">
                    <ProgressBar label="Meta Tags" current={result.meta.title ? 5 : 0 + (result.meta.description ? 5 : 0) + (result.meta.ogTitle ? 5 : 0) + (result.meta.canonical ? 5 : 0)} total={25} color="bg-blue-500" />
                    <ProgressBar label="Headings" current={result.headings.h1.length === 1 ? 10 : 0 + (result.headings.h2.length > 0 ? 5 : 0)} total={15} color="bg-indigo-500" />
                    <ProgressBar label="Content" current={result.content.wordCount >= 300 ? 10 : result.content.wordCount >= 100 ? 5 : 0} total={25} color="bg-cyan-500" />
                    <ProgressBar
                      label="Technical SEO"
                      current={
                        (result.technical.hasViewport ? 5 : 0) +
                        (result.technical.hasCharset ? 5 : 0) +
                        (result.technical.hasFavicon ? 5 : 0) +
                        (result.technical.hasStructuredData ? 5 : 0) +
                        (result.technical.hasHttps ? 5 : 0)
                      }
                      total={25}
                      color="bg-emerald-500"
                    />
                    <ProgressBar
                      label="Performance"
                      current={
                        (result.performance.totalScripts <= 10 ? 5 : 0) +
                        (result.performance.lazyLoadedImages > 0 ? 5 : 0)
                      }
                      total={10}
                      color="bg-amber-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "content" && (
              <div className="space-y-6 animate-fade-in-up">
                {/* Content Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  <StatCard icon={FileText} label="Total Words" value={result.content.wordCount.toLocaleString()} color="text-blue-600" />
                  <StatCard icon={FileText} label="Paragraphs" value={result.content.paragraphs} color="text-indigo-600" />
                  <StatCard icon={Image} label="Images" value={result.content.images} sub={`${result.content.imagesWithoutAlt} missing alt`} color="text-purple-600" />
                  <StatCard icon={Link2} label="Total Links" value={result.content.links} color="text-blue-600" />
                  <StatCard icon={Link2} label="Internal Links" value={result.content.internalLinks} color="text-emerald-600" />
                  <StatCard icon={Link2} label="External Links" value={result.content.externalLinks} color="text-amber-600" />
                </div>

                {/* Link Analysis */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Link2 size={16} className="text-blue-600" />
                      Link Analysis
                    </h3>
                  </div>
                  <div className="p-5 space-y-4">
                    <ProgressBar label="Internal Links" current={result.content.internalLinks} total={result.content.links || 1} color="bg-emerald-500" />
                    <ProgressBar label="External Links" current={result.content.externalLinks} total={result.content.links || 1} color="bg-blue-500" />
                    <ProgressBar label="Links with Content" current={result.content.links - result.content.imagesWithoutAlt} total={result.content.links || 1} color="bg-indigo-500" />
                  </div>
                </div>

                {/* Content Quality */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
                  <div className="px-5 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Eye size={16} className="text-blue-600" />
                      Content Quality Indicators
                    </h3>
                  </div>
                  <div className="p-5 space-y-3">
                    {[
                      { label: "Word Count", ok: result.content.wordCount >= 300, msg: result.content.wordCount >= 300 ? "Good content length" : "Aim for 300+ words" },
                      { label: "Image Usage", ok: result.content.images > 0 && result.content.imagesWithoutAlt === 0, msg: result.content.images > 0 ? (result.content.imagesWithoutAlt === 0 ? "All images have alt text" : `${result.content.imagesWithoutAlt} images missing alt text`) : "No images found" },
                      { label: "Internal Linking", ok: result.content.internalLinks > 0, msg: result.content.internalLinks > 0 ? `${result.content.internalLinks} internal links found` : "No internal links found" },
                      { label: "External Linking", ok: result.content.externalLinks > 0, msg: result.content.externalLinks > 0 ? `${result.content.externalLinks} external links found` : "No external links" },
                      { label: "Heading Structure", ok: result.headings.h1.length === 1 && result.headings.h2.length > 0, msg: result.headings.h1.length === 1 ? "Good heading hierarchy" : `${result.headings.h1.length} H1 tags found (ideal: 1)` },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.ok ? "bg-emerald-50" : "bg-amber-50"}`}>
                          {item.ok ? <CheckCircle2 size={12} className="text-emerald-500" /> : <AlertTriangle size={12} className="text-amber-500" />}
                        </div>
                        <div className="flex-1">
                          <span className="text-sm font-medium text-slate-700">{item.label}</span>
                          <span className="text-xs text-slate-400 ml-2">{item.msg}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Landing Info */}
        {!result && !loading && !error && (
          <div className="py-12 animate-fade-in-up">
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-ring">
                <BarChart3 size={36} className="text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-3">Analyze Any Competitor</h2>
              <p className="text-slate-500 max-w-lg mx-auto">
                Enter a competitor&apos;s URL to get a comprehensive analysis of their SEO,
                content, and technical setup — completely free, no signup required.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10">
              {[
                { icon: Search, title: "SEO Analysis", desc: "Meta tags, headings, keywords, canonical URLs", color: "bg-blue-50 text-blue-600" },
                { icon: BarChart3, title: "Content Audit", desc: "Word count, images, links, content quality", color: "bg-indigo-50 text-indigo-600" },
                { icon: Shield, title: "Technical SEO", desc: "HTTPS, viewport, schema, performance", color: "bg-emerald-50 text-emerald-600" },
              ].map((f) => (
                <div key={f.title} className="bg-white border border-slate-200 rounded-xl p-6 text-left card-hover">
                  <div className={`w-10 h-10 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                    <f.icon size={20} />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-1">{f.title}</h3>
                  <p className="text-sm text-slate-500">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* How it works */}
            <div className="max-w-3xl mx-auto">
              <h3 className="text-lg font-semibold text-slate-800 text-center mb-6">How It Works</h3>
              <div className="flex flex-col md:flex-row items-center gap-4">
                {[
                  { step: "1", title: "Enter URL", desc: "Paste competitor website" },
                  { step: "2", title: "Analyze", desc: "AI scans the website" },
                  { step: "3", title: "Get Insights", desc: "View detailed report" },
                ].map((s, i) => (
                  <div key={s.step} className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shrink-0">{s.step}</div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{s.title}</h4>
                      <p className="text-sm text-slate-500">{s.desc}</p>
                    </div>
                    {i < 2 && <ArrowRight size={16} className="text-slate-300 hidden md:block shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* History */}
        {history.length > 0 && !result && !loading && (
          <div className="mt-8 max-w-4xl mx-auto animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <History size={18} className="text-blue-600" />
                Recent Analyses
              </h3>
              <button onClick={clearHistory} className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors">
                <Trash2 size={12} />
                Clear
              </button>
            </div>
            <div className="space-y-2">
              {history.slice(0, 5).map((item, i) => (
                <button
                  key={i}
                  onClick={() => { setUrl(item.url); }}
                  className="w-full bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:border-blue-200 hover:bg-blue-50/30 transition-all text-left card-hover"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                    item.score >= 70 ? "bg-emerald-50 text-emerald-600" :
                    item.score >= 40 ? "bg-amber-50 text-amber-600" :
                    "bg-red-50 text-red-500"
                  }`}>
                    {item.score}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">{item.url}</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock size={10} />
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-slate-300 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <BarChart3 size={16} className="text-blue-600" />
            <span>Built by <a href="https://www.linkedin.com/in/abeernasir-3052b628a" target="_blank" className="text-blue-600 hover:underline">Abeer Nasir</a></span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>Next.js + Cheerio</span>
            <span>·</span>
            <span>100% Free & Open Source</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
