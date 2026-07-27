"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Search, Globe, BarChart3, Shield, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle2, XCircle, Lightbulb, Link2, Image,
  FileText, Zap, Copy, RotateCcw, ExternalLink, ChevronDown, ChevronUp,
  Clock, Target, Eye, ArrowRight, Download, History, Trash2, Info,
} from "lucide-react";
import ScoreRing from "./ui/ScoreRing";
import Stat from "./ui/Stat";
import AnalysisBlock from "./ui/AnalysisBlock";
import TechCheck from "./ui/TechCheck";
import Bar from "./ui/Bar";

interface AnalysisResult {
  url: string;
  title: string;
  score: number;
  meta: { title: string; description: string; keywords: string; ogTitle: string; ogDescription: string; ogImage: string; canonical: string; robots: string };
  headings: { h1: string[]; h2: string[]; h3: string[] };
  content: { wordCount: number; paragraphs: number; images: number; imagesWithoutAlt: number; links: number; internalLinks: number; externalLinks: number };
  technical: { hasViewport: boolean; hasCharset: boolean; hasFavicon: boolean; hasStructuredData: boolean; hasSitemap: boolean; hasHttps: boolean; loadTime: number };
  performance: { totalScripts: number; totalStylesheets: number; totalImages: number; lazyLoadedImages: number };
  social: { hasFacebook: boolean; hasTwitter: boolean; hasLinkedIn: boolean; hasInstagram: boolean };
  analysis: { strengths: string[]; weaknesses: string[]; opportunities: string[]; recommendations: string[] };
}

interface HistoryItem {
  url: string;
  score: number;
  timestamp: number;
}

export default function Analyzer({ onBack }: { onBack: () => void }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [tab, setTab] = useState<"overview" | "seo" | "technical" | "content">("overview");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const s = localStorage.getItem("analysis-history");
    if (s) setHistory(JSON.parse(s));
    inputRef.current?.focus();
  }, []);

  const saveHistory = (r: AnalysisResult) => {
    const item: HistoryItem = { url: r.url, score: r.score, timestamp: Date.now() };
    const up = [item, ...history.filter(h => h.url !== r.url)].slice(0, 20);
    setHistory(up);
    localStorage.setItem("analysis-history", JSON.stringify(up));
  };

  const analyze = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    setTab("overview");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(data);
      saveHistory(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyReport = useCallback(() => {
    if (!result) return;
    const r = [
      "COMPETITOR ANALYSIS REPORT", "=".repeat(35),
      `URL: ${result.url}`, `Score: ${result.score}/100`, "",
      "STRENGTHS", ...result.analysis.strengths.map(s => `+ ${s}`), "",
      "WEAKNESSES", ...result.analysis.weaknesses.map(w => `- ${w}`), "",
      "OPPORTUNITIES", ...result.analysis.opportunities.map(o => `* ${o}`), "",
      "RECOMMENDATIONS", ...result.analysis.recommendations.map(r => `> ${r}`),
    ].join("\n");
    navigator.clipboard.writeText(r);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [result]);

  const downloadReport = useCallback(() => {
    if (!result) return;
    const r = [
      "COMPETITOR ANALYSIS REPORT", "=".repeat(35),
      `URL: ${result.url}`, `Score: ${result.score}/100`,
      `Title: ${result.meta.title}`, `Description: ${result.meta.description}`, "",
      "STRENGTHS", ...result.analysis.strengths.map(s => `+ ${s}`), "",
      "WEAKNESSES", ...result.analysis.weaknesses.map(w => `- ${w}`), "",
      "OPPORTUNITIES", ...result.analysis.opportunities.map(o => `* ${o}`), "",
      "RECOMMENDATIONS", ...result.analysis.recommendations.map(r => `> ${r}`),
    ].join("\n");
    const b = new Blob([r], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `analysis-${new URL(result.url).hostname}.txt`;
    a.click();
  }, [result]);

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Eye },
    { id: "seo" as const, label: "SEO & Meta", icon: Target },
    { id: "technical" as const, label: "Technical", icon: Shield },
    { id: "content" as const, label: "Content", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-[#FF6A00] rounded-lg flex items-center justify-center">
              <BarChart3 size={13} className="text-black" />
            </div>
            <span className="font-bold text-white text-[14px]">Analyzer</span>
          </button>
          <div className="flex items-center gap-2">
            {result && (
              <>
                <button onClick={downloadReport} className="btn-ghost px-3 py-1.5 text-[11px] gap-1.5">
                  <Download size={12} /> <span className="hidden sm:inline">Export</span>
                </button>
                <button onClick={copyReport} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6A0010] border border-[#FF6A0020] rounded-lg text-[11px] font-medium text-[#FF6A00] hover:bg-[#FF6A0015] transition-colors">
                  {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                  <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="pt-18 pb-10 px-4 sm:px-6">
        {/* Search */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="card p-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Globe size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                <input
                  ref={inputRef} type="text" value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && analyze()}
                  placeholder="Enter competitor URL (e.g., amazon.com)"
                  className="w-full pl-10 pr-4 py-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl text-white text-[13px] placeholder-[#444] focus:outline-none focus:border-[#FF6A00] transition-colors"
                  disabled={loading}
                />
              </div>
              <button onClick={analyze} disabled={loading || !url.trim()} className="btn-primary px-6 py-3 text-[13px]">
                {loading ? <><RotateCcw size={14} className="animate-spin" /> Analyzing...</> : <><Search size={14} /> Analyze</>}
              </button>
            </div>
            <div className="flex items-center gap-4 mt-2.5 text-[10px] text-[#444]">
              <span className="flex items-center gap-1"><Info size={9} /> No API key</span>
              <span className="flex items-center gap-1"><Shield size={9} /> Free</span>
              <span className="flex items-center gap-1"><Zap size={9} /> Instant</span>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="max-w-3xl mx-auto mb-6 p-4 bg-[#EF444408] border border-[#EF444418] rounded-xl flex items-center gap-3 anim-fade-up">
            <AlertTriangle size={15} className="text-[#EF4444] shrink-0" />
            <span className="text-[13px] text-[#EF4444]">{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 anim-fade-in">
            <div className="relative mb-6">
              <div className="w-14 h-14 border-4 border-[#1A1A1A] rounded-full" />
              <div className="absolute inset-0 w-14 h-14 border-4 border-[#FF6A00] rounded-full border-t-transparent animate-spin" />
            </div>
            <p className="text-[15px] font-semibold text-white">Analyzing website...</p>
            <p className="text-[12px] text-[#666] mt-1">Scanning meta tags, content & technical data</p>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="max-w-7xl mx-auto anim-fade-up space-y-6">
            {/* Score Card */}
            <div className="card p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <ScoreRing score={result.score} />
                <div className="flex-1 text-center lg:text-left">
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">{result.title}</h2>
                  <div className="flex items-center gap-2 justify-center lg:justify-start text-[13px] text-[#666] mb-4">
                    <Link2 size={13} />
                    <a href={result.url} target="_blank" rel="noopener" className="hover:text-[#FF6A00] transition-colors flex items-center gap-1 underline decoration-dotted underline-offset-2">
                      {result.url} <ExternalLink size={11} />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {[
                      { l: `${result.content.wordCount.toLocaleString()} words`, c: "#3B82F6" },
                      { l: `${result.content.links} links`, c: "#A855F7" },
                      { l: `${result.content.images} images`, c: "#22C55E" },
                      { l: `${result.technical.loadTime}ms`, c: "#EAB308" },
                      ...(result.technical.hasHttps ? [{ l: "HTTPS", c: "#22C55E" }] : []),
                    ].map(b => (
                      <span key={b.l} className="text-[11px] px-2.5 py-1 rounded-lg font-medium border" style={{ color: b.c, background: `${b.c}08`, borderColor: `${b.c}18` }}>{b.l}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="card p-1.5 flex gap-1">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-medium transition-all flex-1 justify-center ${tab === t.id ? "tab-active" : "text-[#666] hover:bg-[#1A1A1A] hover:text-[#A0A0A0]"}`}>
                  <t.icon size={13} /><span className="hidden sm:inline">{t.label}</span>
                </button>
              ))}
            </div>

            {/* Tab: Overview */}
            {tab === "overview" && (
              <div className="space-y-5 anim-fade-up">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <Stat icon={FileText} label="Words" value={result.content.wordCount.toLocaleString()} sub={`${result.content.paragraphs} paragraphs`} />
                  <Stat icon={Link2} label="Links" value={result.content.links} sub={`${result.content.internalLinks} int. ${result.content.externalLinks} ext.`} />
                  <Stat icon={Image} label="Images" value={result.content.images} sub={`${result.content.imagesWithoutAlt} missing alt`} />
                  <Stat icon={Zap} label="Scripts" value={result.performance.totalScripts} sub={`${result.performance.totalStylesheets} stylesheets`} />
                </div>
                <div className="grid lg:grid-cols-2 gap-4">
                  <AnalysisBlock title="Strengths" items={result.analysis.strengths} icon={TrendingUp} color="#22C55E" />
                  <AnalysisBlock title="Weaknesses" items={result.analysis.weaknesses} icon={TrendingDown} color="#EF4444" />
                  <AnalysisBlock title="Opportunities" items={result.analysis.opportunities} icon={Lightbulb} color="#EAB308" />
                  <AnalysisBlock title="Recommendations" items={result.analysis.recommendations} icon={Target} color="#FF6A00" />
                </div>
                <div className="card p-5">
                  <h3 className="text-[11px] font-bold text-[#666] uppercase tracking-[0.12em] mb-4">Social Presence</h3>
                  <div className="flex flex-wrap gap-2">
                    {[{ n: "Facebook", ok: result.social.hasFacebook }, { n: "Twitter/X", ok: result.social.hasTwitter }, { n: "LinkedIn", ok: result.social.hasLinkedIn }, { n: "Instagram", ok: result.social.hasInstagram }].map(s => (
                      <span key={s.n} className={`text-[11px] px-3 py-1.5 rounded-lg border font-medium ${s.ok ? "bg-[#22C55E08] text-[#22C55E] border-[#22C55E18]" : "bg-[#111] text-[#444] border-[#1A1A1A]"}`}>
                        {s.ok ? "✓" : "✗"} {s.n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: SEO */}
            {tab === "seo" && (
              <div className="space-y-5 anim-fade-up">
                <div className="card overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#1A1A1A]">
                    <h3 className="font-semibold text-white text-[13px]">Google Search Preview</h3>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] text-[#666] mb-1">{result.url}</p>
                    <h4 className="text-[17px] text-[#8AB4F8] font-medium mb-1 hover:underline cursor-pointer">{result.meta.title || "No title"}</h4>
                    <p className="text-[13px] text-[#A0A0A0]">{result.meta.description || "No description"}</p>
                  </div>
                </div>
                <div className="card">
                  <div className="px-5 py-4 border-b border-[#1A1A1A]">
                    <h3 className="font-semibold text-white text-[13px]">Meta Tags</h3>
                  </div>
                  <div className="divide-y divide-[#1A1A1A]/60">
                    {[
                      { l: "Title", v: result.meta.title, n: result.meta.title.length, i: "30-60" },
                      { l: "Description", v: result.meta.description, n: result.meta.description.length, i: "120-160" },
                      { l: "Keywords", v: result.meta.keywords, n: result.meta.keywords?.length || 0, i: "Relevant" },
                      { l: "OG Title", v: result.meta.ogTitle, n: result.meta.ogTitle?.length || 0, i: "Social" },
                      { l: "Canonical", v: result.meta.canonical, n: result.meta.canonical?.length || 0, i: "Required" },
                    ].map(m => (
                      <div key={m.l} className="px-5 py-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.1em]">{m.l}</span>
                          <span className="text-[10px] text-[#444]">{m.n} chars · {m.i}</span>
                        </div>
                        <p className={`text-[13px] ${m.v ? "text-[#A0A0A0]" : "text-[#EF4444] italic"}`}>{m.v || "Not set"}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card p-5">
                  <h3 className="font-semibold text-white text-[13px] mb-4">Headings</h3>
                  <div className="space-y-2.5">
                    {result.headings.h1.map((h, i) => <div key={i} className="text-[13px] text-white pl-3 border-l-2 border-[#FF6A00]">{h}</div>)}
                    {result.headings.h2.slice(0, 6).map((h, i) => <div key={i} className="text-[13px] text-[#A0A0A0] pl-3 border-l-2 border-[#333]">{h}</div>)}
                    {!result.headings.h1.length && !result.headings.h2.length && <p className="text-[13px] text-[#444] italic">No headings found</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Technical */}
            {tab === "technical" && (
              <div className="space-y-5 anim-fade-up">
                <div className="card p-5">
                  <h3 className="font-semibold text-white text-[13px] mb-4">Technical SEO</h3>
                  <div className="grid md:grid-cols-2 gap-x-8">
                    <TechCheck label="HTTPS" value={result.technical.hasHttps} desc="Secure" />
                    <TechCheck label="Viewport" value={result.technical.hasViewport} desc="Mobile" />
                    <TechCheck label="Charset" value={result.technical.hasCharset} desc="Encoding" />
                    <TechCheck label="Favicon" value={result.technical.hasFavicon} desc="Icon" />
                    <TechCheck label="Structured Data" value={result.technical.hasStructuredData} desc="Schema" />
                    <TechCheck label="Sitemap" value={result.technical.hasSitemap} desc="XML" />
                  </div>
                </div>
                <div className="card p-5">
                  <h3 className="font-semibold text-white text-[13px] mb-4">Performance</h3>
                  <div className="space-y-4">
                    <Bar label="Scripts" current={result.performance.totalScripts} total={15} color="#FF6A00" />
                    <Bar label="Stylesheets" current={result.performance.totalStylesheets} total={10} color="#A855F7" />
                    <Bar label="Images" current={result.performance.totalImages} total={20} color="#3B82F6" />
                    <Bar label="Lazy Loaded" current={result.performance.lazyLoadedImages} total={result.performance.totalImages} color="#22C55E" />
                  </div>
                </div>
                <div className="card p-5">
                  <h3 className="font-semibold text-white text-[13px] mb-4">Score Breakdown</h3>
                  <div className="space-y-4">
                    <Bar label="Meta Tags" current={((result.meta.title ? 5 : 0) + (result.meta.description ? 5 : 0) + (result.meta.ogTitle ? 5 : 0) + (result.meta.canonical ? 5 : 0))} total={25} color="#FF6A00" />
                    <Bar label="Headings" current={(result.headings.h1.length === 1 ? 10 : 0) + (result.headings.h2.length > 0 ? 5 : 0)} total={15} color="#3B82F6" />
                    <Bar label="Content" current={result.content.wordCount >= 300 ? 10 : result.content.wordCount >= 100 ? 5 : 0} total={25} color="#22C55E" />
                    <Bar label="Technical" current={(result.technical.hasViewport ? 5 : 0) + (result.technical.hasCharset ? 5 : 0) + (result.technical.hasFavicon ? 5 : 0) + (result.technical.hasStructuredData ? 5 : 0) + (result.technical.hasHttps ? 5 : 0)} total={25} color="#A855F7" />
                    <Bar label="Performance" current={(result.performance.totalScripts <= 10 ? 5 : 0) + (result.performance.lazyLoadedImages > 0 ? 5 : 0)} total={10} color="#EAB308" />
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Content */}
            {tab === "content" && (
              <div className="space-y-5 anim-fade-up">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  <Stat icon={FileText} label="Words" value={result.content.wordCount.toLocaleString()} />
                  <Stat icon={FileText} label="Paragraphs" value={result.content.paragraphs} />
                  <Stat icon={Image} label="Images" value={result.content.images} sub={`${result.content.imagesWithoutAlt} missing alt`} />
                  <Stat icon={Link2} label="Total Links" value={result.content.links} />
                  <Stat icon={Link2} label="Internal" value={result.content.internalLinks} />
                  <Stat icon={Link2} label="External" value={result.content.externalLinks} />
                </div>
                <div className="card p-5">
                  <h3 className="font-semibold text-white text-[13px] mb-4">Link Distribution</h3>
                  <div className="space-y-4">
                    <Bar label="Internal Links" current={result.content.internalLinks} total={result.content.links || 1} color="#22C55E" />
                    <Bar label="External Links" current={result.content.externalLinks} total={result.content.links || 1} color="#3B82F6" />
                  </div>
                </div>
                <div className="card p-5">
                  <h3 className="font-semibold text-white text-[13px] mb-4">Quality Indicators</h3>
                  <div className="space-y-0">
                    {[
                      { l: "Word Count", ok: result.content.wordCount >= 300, m: result.content.wordCount >= 300 ? "Good length" : "Aim for 300+ words" },
                      { l: "Images", ok: result.content.images > 0 && result.content.imagesWithoutAlt === 0, m: result.content.images > 0 ? (result.content.imagesWithoutAlt === 0 ? "All have alt text" : `${result.content.imagesWithoutAlt} missing alt`) : "No images" },
                      { l: "Internal Links", ok: result.content.internalLinks > 0, m: result.content.internalLinks > 0 ? `${result.content.internalLinks} found` : "None found" },
                      { l: "External Links", ok: result.content.externalLinks > 0, m: result.content.externalLinks > 0 ? `${result.content.externalLinks} found` : "None found" },
                      { l: "Headings", ok: result.headings.h1.length === 1 && result.headings.h2.length > 0, m: result.headings.h1.length === 1 ? "Good hierarchy" : `${result.headings.h1.length} H1 tags (ideal: 1)` },
                    ].map(q => (
                      <div key={q.l} className="flex items-center gap-3 py-2.5 border-b border-[#1A1A1A]/60 last:border-0">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${q.ok ? "bg-[#22C55E10]" : "bg-[#EAB30810]"}`}>
                          {q.ok ? <CheckCircle2 size={10} className="text-[#22C55E]" /> : <AlertTriangle size={10} className="text-[#EAB308]" />}
                        </div>
                        <span className="text-[13px] text-white flex-1">{q.l}</span>
                        <span className="text-[11px] text-[#666]">{q.m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* History */}
        {history.length > 0 && !result && !loading && (
          <div className="max-w-3xl mx-auto mt-8 anim-fade-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[13px] font-semibold text-white flex items-center gap-2">
                <History size={13} className="text-[#FF6A00]" /> Recent
              </h3>
              <button onClick={() => { setHistory([]); localStorage.removeItem("analysis-history"); }}
                className="text-[10px] text-[#444] hover:text-[#EF4444] flex items-center gap-1 transition-colors">
                <Trash2 size={9} /> Clear
              </button>
            </div>
            <div className="space-y-2">
              {history.slice(0, 5).map((h, i) => (
                <button key={i} onClick={() => setUrl(h.url)} className="w-full card p-4 flex items-center gap-4 text-left">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-[15px] ${h.score >= 70 ? "bg-[#22C55E10] text-[#22C55E]" : h.score >= 40 ? "bg-[#FF6A0010] text-[#FF6A00]" : "bg-[#EF444410] text-[#EF4444]"}`}>
                    {h.score}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-white truncate">{h.url}</p>
                    <p className="text-[10px] text-[#666] flex items-center gap-1">
                      <Clock size={9} /> {new Date(h.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <ArrowRight size={13} className="text-[#333] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
