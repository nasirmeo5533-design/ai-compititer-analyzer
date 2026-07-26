"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Search, Globe, BarChart3, Shield, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle2, XCircle, Lightbulb, Link2, Image,
  FileText, Zap, Copy, RotateCcw, ExternalLink, ChevronDown, ChevronUp,
  Clock, Target, Eye, ArrowRight, Download, History, Trash2, Info,
  Menu, X, Brain, Cpu, Sparkles, Users, Award, Briefcase, Mail,
  ChevronRight, Hash, Layout, ScanSearch, Activity, Layers,
} from "lucide-react";

/* ─── Types ─── */
interface AnalysisResult {
  url: string; title: string; score: number;
  meta: { title: string; description: string; keywords: string; ogTitle: string; ogDescription: string; ogImage: string; canonical: string; robots: string; };
  headings: { h1: string[]; h2: string[]; h3: string[]; };
  content: { wordCount: number; paragraphs: number; images: number; imagesWithoutAlt: number; links: number; internalLinks: number; externalLinks: number; };
  technical: { hasViewport: boolean; hasCharset: boolean; hasFavicon: boolean; hasStructuredData: boolean; hasSitemap: boolean; hasHttps: boolean; loadTime: number; };
  performance: { totalScripts: number; totalStylesheets: number; totalImages: number; lazyLoadedImages: number; };
  social: { hasFacebook: boolean; hasTwitter: boolean; hasLinkedIn: boolean; hasInstagram: boolean; };
  analysis: { strengths: string[]; weaknesses: string[]; opportunities: string[]; recommendations: string[]; };
}
interface HistoryItem { url: string; score: number; timestamp: number; }

/* ─── Reusable ─── */
function ScoreRing({ score, size = 180 }: { score: number; size?: number }) {
  const r = (size - 20) / 2, c = 2 * Math.PI * r, o = c - (score / 100) * c;
  const col = score >= 70 ? "#22C55E" : score >= 40 ? "#FF6A00" : "#EF4444";
  const lbl = score >= 70 ? "Good" : score >= 40 ? "Average" : "Poor";
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1A1A1A" strokeWidth="8" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={o} className="transition-all duration-[2000ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-bold text-white" style={{ fontSize: size * 0.25 }}>{score}</span>
        <span className="text-[#666]" style={{ fontSize: size * 0.07 }}>/ 100</span>
        <span className="mt-1 text-xs font-medium px-3 py-0.5 rounded-full" style={{ background: `${col}15`, color: col }}>{lbl}</span>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string | number; sub?: string }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={13} className="text-[#FF6A00]" />
        <span className="text-[10px] text-[#666] font-medium uppercase tracking-[0.12em]">{label}</span>
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {sub && <div className="text-[11px] text-[#666] mt-1">{sub}</div>}
    </div>
  );
}

function AnalysisBlock({ title, items, icon: Icon, color }: { title: string; items: string[]; icon: React.ElementType; color: string }) {
  const [open, setOpen] = useState(true);
  if (!items.length) return null;
  return (
    <div className="card overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 hover:bg-[#1A1A1A]/50 transition-colors">
        <div className="flex items-center gap-3">
          <Icon size={15} style={{ color }} />
          <span className="font-semibold text-white text-sm">{title}</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${color}12`, color }}>{items.length}</span>
        </div>
        {open ? <ChevronUp size={15} className="text-[#666]" /> : <ChevronDown size={15} className="text-[#666]" />}
      </button>
      {open && <div className="px-4 pb-4 space-y-0">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3 text-sm text-[#A0A0A0] py-2.5 border-b border-[#1A1A1A]/60 last:border-0">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
            {item}
          </div>
        ))}
      </div>}
    </div>
  );
}

function TechCheck({ label, value, desc }: { label: string; value: boolean; desc?: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#1A1A1A]/60 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${value ? "bg-[#22C55E12]" : "bg-[#EF444412]"}`}>
          {value ? <CheckCircle2 size={11} className="text-[#22C55E]" /> : <XCircle size={11} className="text-[#EF4444]" />}
        </div>
        <span className="text-sm font-medium text-white">{label}</span>
        {desc && <span className="text-[10px] text-[#666]">({desc})</span>}
      </div>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${value ? "bg-[#22C55E12] text-[#22C55E]" : "bg-[#EF444412] text-[#EF4444]"}`}>{value ? "PASS" : "FAIL"}</span>
    </div>
  );
}

function Bar({ label, current, total, color = "#FF6A00" }: { label: string; current: number; total: number; color?: string }) {
  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span className="text-[#666]">{label}</span>
        <span className="font-medium text-[#A0A0A0]">{current} / {total}</span>
      </div>
      <div className="h-1.5 bg-[#1A1A1A] rounded-full overflow-hidden">
        <div className="h-full rounded-full progress-bar" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

/* ─── Landing Page ─── */
function Landing({ onStart }: { onStart: () => void }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const nav = [
    { label: "Features", href: "#features" },
    { label: "Tools", href: "#tools" },
    { label: "About", href: "#about" },
  ];

  const toolCategories = [
    {
      name: "SEO Overview",
      icon: ScanSearch,
      tools: [
        { title: "SEO Score Checker", desc: "Instant overall score out of 100 based on 20+ ranking factors including meta tags, content quality, and technical health.", icon: Target },
        { title: "Meta Tag Analyzer", desc: "Audit title, description, OG tags, and canonical URLs. See exactly how they appear in Google search results.", icon: FileText },
        { title: "Heading Structure", desc: "Analyze H1-H6 hierarchy, detect missing or duplicate headings, and check content organization.", icon: Layout },
      ],
    },
    {
      name: "Content Analysis",
      icon: Layers,
      tools: [
        { title: "Content Auditor", desc: "Word count, paragraph density, heading hierarchy, and overall content quality scoring.", icon: Hash },
        { title: "Image Analyzer", desc: "Total images, missing alt tags, lazy loading status, and accessibility compliance check.", icon: Image },
        { title: "Link Analyzer", desc: "Internal vs external link ratio, broken link detection, and anchor text distribution.", icon: Link2 },
      ],
    },
    {
      name: "Technical SEO",
      icon: Cpu,
      tools: [
        { title: "Technical Auditor", desc: "HTTPS, viewport, charset, favicon, sitemap, and structured data validation in one scan.", icon: Shield },
        { title: "Performance Metrics", desc: "Scripts count, stylesheets, lazy loading analysis, and page load time estimation.", icon: Activity },
        { title: "Social Detector", desc: "Check if competitor has Facebook, Twitter/X, LinkedIn, and Instagram presence linked.", icon: Users },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* ─── Header ─── */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/90 backdrop-blur-xl border-b border-[#1A1A1A]" : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#FF6A00] rounded-lg flex items-center justify-center">
              <BarChart3 size={15} className="text-black" />
            </div>
            <span className="font-bold text-white text-[15px] tracking-tight">Analyzer</span>
          </a>
          <nav className="hidden md:flex items-center gap-7">
            {nav.map(n => (
              <a key={n.label} href={n.href} className="text-[13px] text-[#A0A0A0] hover:text-white transition-colors duration-200">{n.label}</a>
            ))}
            <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener" className="text-[13px] text-[#A0A0A0] hover:text-white transition-colors duration-200 flex items-center gap-1">
              LinkedIn <ExternalLink size={9} />
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={onStart} className="hidden sm:flex btn-primary px-5 py-2 text-[13px]">Start Analyzing</button>
            <button onClick={() => setMenu(!menu)} className="md:hidden text-white p-1">
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="md:hidden border-t border-[#1A1A1A] bg-black/95 backdrop-blur-xl anim-slide-down">
            <div className="px-4 py-4 space-y-1">
              {nav.map(n => (
                <a key={n.label} href={n.href} onClick={() => setMenu(false)} className="block text-sm text-[#A0A0A0] hover:text-white py-2.5 px-3 rounded-lg hover:bg-[#111] transition-colors">{n.label}</a>
              ))}
              <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener" className="block text-sm text-[#A0A0A0] hover:text-white py-2.5 px-3 rounded-lg hover:bg-[#111] transition-colors">LinkedIn</a>
              <button onClick={() => { onStart(); setMenu(false); }} className="w-full btn-primary px-5 py-3 text-sm mt-2 justify-center">Start Analyzing</button>
            </div>
          </div>
        )}
      </header>

      {/* ─── Hero ─── */}
      <section className="pt-32 pb-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,rgba(255,106,0,0.06),transparent_60%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,106,0,0.03),transparent_70%)] rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative anim-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FF6A0008] border border-[#FF6A0018] rounded-full text-[11px] text-[#FF6A00] font-medium mb-8 anim-fade-up delay-1">
            <Sparkles size={11} />
            Free SEO Analysis — No API Key Required
          </div>
          <h1 className="hero-title text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-white leading-[1.15] tracking-tight mb-6 anim-fade-up delay-2">
            Reverse-Engineer Your<br />
            <span className="gradient-text">Competitor&apos;s SEO Strategy</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A0A0A0] max-w-2xl mx-auto mb-10 leading-relaxed anim-fade-up delay-3">
            Paste any website URL. Get a complete breakdown of their meta tags, content structure, technical SEO, and actionable insights to outrank them.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 anim-fade-up delay-4">
            <button onClick={onStart} className="btn-primary px-8 py-3.5 text-[14px] anim-pulse">
              <Search size={16} />
              Analyze a Website
            </button>
            <a href="#features" className="btn-ghost px-8 py-3.5 text-[14px]">
              See Features <ArrowRight size={14} />
            </a>
          </div>
          <div className="flex items-center justify-center gap-5 mt-10 text-[11px] text-[#555] anim-fade-up delay-5">
            <span className="flex items-center gap-1.5"><Shield size={11} /> 100% Free</span>
            <span className="flex items-center gap-1.5"><Zap size={11} /> Instant Results</span>
            <span className="flex items-center gap-1.5"><Eye size={11} /> No Signup</span>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* ─── Stats Bar ─── */}
      <section className="py-12 px-4 sm:px-6 border-b border-[#1A1A1A]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "20+", label: "Ranking Factors" },
            { value: "6", label: "Analysis Categories" },
            { value: "<3s", label: "Analysis Time" },
            { value: "100%", label: "Free Forever" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">{s.value}</div>
              <div className="text-[11px] text-[#666] uppercase tracking-[0.1em]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-label mb-4 block">Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Deep Analysis. Real Insights.</h2>
            <p className="text-[#666] max-w-lg mx-auto text-[15px]">Every analysis covers six critical areas that directly impact search rankings.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Target, title: "SEO Scoring", desc: "Proprietary algorithm evaluates 20+ factors to give you an instant score out of 100.", color: "#FF6A00" },
              { icon: FileText, title: "Meta Intelligence", desc: "Title, description, OG tags, canonical URLs — see what works and what's missing.", color: "#3B82F6" },
              { icon: BarChart3, title: "Content Analysis", desc: "Word count, heading hierarchy, image optimization, and link distribution mapped.", color: "#22C55E" },
              { icon: Shield, title: "Technical Audit", desc: "HTTPS, viewport, charset, structured data, sitemap — all checks in one scan.", color: "#A855F7" },
              { icon: TrendingUp, title: "Gap Analysis", desc: "Discover competitor weaknesses and untapped opportunities in their strategy.", color: "#EAB308" },
              { icon: Lightbulb, title: "Smart Recommendations", desc: "Actionable steps prioritized by impact — know exactly what to fix first.", color: "#F97316" },
            ].map((f, i) => (
              <div key={f.title} className="card p-6 group anim-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${f.color}0A` }}>
                  <f.icon size={18} style={{ color: f.color }} />
                </div>
                <h3 className="font-semibold text-white mb-2 text-[15px]">{f.title}</h3>
                <p className="text-[13px] text-[#666] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* ─── Tools (Ahrefs-style grid) ─── */}
      <section id="tools" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-label mb-4 block">Free Tools</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-[#666] max-w-lg mx-auto text-[15px]">Each tool gives you a different lens to analyze and outrank your competition.</p>
          </div>
          {toolCategories.map((cat) => (
            <div key={cat.name} className="mb-14">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                <cat.icon size={14} className="text-[#FF6A00]" />
                <h3 className="text-[11px] font-bold text-[#FF6A00] uppercase tracking-[0.15em]">{cat.name}</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                {cat.tools.map((tool) => (
                  <button key={tool.title} onClick={onStart} className="card p-5 text-left group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FF6A0008] flex items-center justify-center">
                        <tool.icon size={15} className="text-[#FF6A00]" />
                      </div>
                      <ChevronRight size={14} className="text-[#333] group-hover:text-[#FF6A00] transition-colors mt-1" />
                    </div>
                    <h4 className="font-semibold text-white text-[14px] mb-1.5 group-hover:text-[#FF6A00] transition-colors">{tool.title}</h4>
                    <p className="text-[12px] text-[#666] leading-relaxed">{tool.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="glow-line" />

      {/* ─── About Abeer ─── */}
      <section id="about" className="py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-label mb-4 block">Creator</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Built by Abeer Nasir</h2>
            <p className="text-[#666] max-w-lg mx-auto text-[15px]">Generative AI Specialist & Digital Marketing Expert from Karachi, Pakistan.</p>
          </div>

          <div className="card p-8 sm:p-10">
            <div className="flex flex-col lg:flex-row gap-10">
              {/* Left - Story */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-5">My Journey</h3>
                <div className="space-y-4 text-[14px] text-[#A0A0A0] leading-[1.7]">
                  <p>I started learning Generative AI in 2023 with a simple question: <span className="text-white font-medium">&quot;How can AI help businesses work better?&quot;</span></p>
                  <p>I didn&apos;t have a traditional background in AI, and I didn&apos;t follow a fixed roadmap. I learned by building projects, working with real clients, solving real problems, and staying curious.</p>
                  <p>Today, I help businesses use AI and digital marketing to improve their workflows, strengthen their online presence, and make better use of technology. I enjoy turning ideas into practical solutions that save time and support business growth.</p>
                </div>

                <div className="mt-8">
                  <h4 className="text-[11px] font-bold text-[#666] uppercase tracking-[0.12em] mb-3">Core Skills</h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { icon: Brain, label: "Generative AI", sub: "ChatGPT, Gemini, Claude" },
                      { icon: Cpu, label: "AI Agents", sub: "Automation & Workflows" },
                      { icon: Target, label: "Meta Ads", sub: "Campaign Optimization" },
                      { icon: Globe, label: "Shopify", sub: "E-commerce Setup" },
                    ].map(s => (
                      <div key={s.label} className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-3.5 flex items-center gap-3 hover:border-[#FF6A0020] transition-colors">
                        <s.icon size={15} className="text-[#FF6A00] shrink-0" />
                        <div>
                          <div className="text-[12px] font-medium text-white">{s.label}</div>
                          <div className="text-[10px] text-[#666]">{s.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-px bg-[#1A1A1A] hidden lg:block" />

              {/* Right - Quick Facts */}
              <div className="lg:w-72 shrink-0">
                <h3 className="text-lg font-bold text-white mb-5">Quick Facts</h3>
                <div className="space-y-5">
                  {[
                    { icon: Award, label: "30+ Sales Generated", desc: "With PKR 1,000 ad budget via Meta Ads" },
                    { icon: Users, label: "E-commerce Brands", desc: "Perfume & beauty industry specialist" },
                    { icon: Briefcase, label: "3+ Years Freelancing", desc: "Self-employed since March 2023" },
                    { icon: FileText, label: "Free Ebooks Published", desc: "Generative AI & Digital Marketing guides" },
                  ].map(f => (
                    <div key={f.label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FF6A0008] flex items-center justify-center shrink-0 mt-0.5">
                        <f.icon size={14} className="text-[#FF6A00]" />
                      </div>
                      <div>
                        <div className="text-[13px] font-medium text-white">{f.label}</div>
                        <div className="text-[11px] text-[#666] leading-relaxed">{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-2.5">
                  <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener"
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-[#0A66C2]/10 border border-[#0A66C2]/20 rounded-xl text-[#0A66C2] text-[13px] font-medium hover:bg-[#0A66C2]/15 transition-colors w-full">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    Connect on LinkedIn
                  </a>
                  <a href="mailto:nasirmeo5533@gmail.com"
                    className="flex items-center justify-center gap-2 px-4 py-3 btn-ghost text-[13px] w-full justify-center">
                    <Mail size={13} /> nasirmeo5533@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,106,0,0.05),transparent_70%)]" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Outrank?</h2>
              <p className="text-[#666] mb-8 max-w-md mx-auto text-[15px]">Enter any competitor&apos;s URL and get a comprehensive SEO report in seconds.</p>
              <button onClick={onStart} className="btn-primary px-10 py-4 text-[15px] anim-pulse">
                <Search size={17} /> Start Free Analysis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-[#1A1A1A] py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-[#FF6A00] rounded-md flex items-center justify-center">
              <BarChart3 size={11} className="text-black" />
            </div>
            <span className="text-[13px] font-semibold text-white">Analyzer</span>
          </div>
          <div className="text-[12px] text-[#555]">
            Built by <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" className="text-[#FF6A00] hover:underline">Abeer Nasir</a> · Next.js + Cheerio
          </div>
          <div className="text-[11px] text-[#333]">100% Free & Open Source</div>
        </div>
      </footer>
    </div>
  );
}

/* ─── Analyzer Dashboard ─── */
function Analyzer({ onBack }: { onBack: () => void }) {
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
    setLoading(true); setError(""); setResult(null); setTab("overview");
    try {
      const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: url.trim() }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(data); saveHistory(data);
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong"); }
    finally { setLoading(false); }
  };

  const copyReport = useCallback(() => {
    if (!result) return;
    const r = ["COMPETITOR ANALYSIS REPORT", "=".repeat(35), `URL: ${result.url}`, `Score: ${result.score}/100`, "",
      "STRENGTHS", ...result.analysis.strengths.map(s => `+ ${s}`), "",
      "WEAKNESSES", ...result.analysis.weaknesses.map(w => `- ${w}`), "",
      "OPPORTUNITIES", ...result.analysis.opportunities.map(o => `* ${o}`), "",
      "RECOMMENDATIONS", ...result.analysis.recommendations.map(r => `> ${r}`)].join("\n");
    navigator.clipboard.writeText(r); setCopied(true); setTimeout(() => setCopied(false), 2000);
  }, [result]);

  const downloadReport = useCallback(() => {
    if (!result) return;
    const r = ["COMPETITOR ANALYSIS REPORT", "=".repeat(35), `URL: ${result.url}`, `Score: ${result.score}/100`,
      `Title: ${result.meta.title}`, `Description: ${result.meta.description}`, "",
      "STRENGTHS", ...result.analysis.strengths.map(s => `+ ${s}`), "",
      "WEAKNESSES", ...result.analysis.weaknesses.map(w => `- ${w}`), "",
      "OPPORTUNITIES", ...result.analysis.opportunities.map(o => `* ${o}`), "",
      "RECOMMENDATIONS", ...result.analysis.recommendations.map(r => `> ${r}`)].join("\n");
    const b = new Blob([r], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(b);
    a.download = `analysis-${new URL(result.url).hostname}.txt`; a.click();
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
                <button onClick={downloadReport} className="btn-ghost px-3 py-1.5 text-[11px] gap-1.5"><Download size={12} /> <span className="hidden sm:inline">Export</span></button>
                <button onClick={copyReport} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6A0010] border border-[#FF6A0020] rounded-lg text-[11px] font-medium text-[#FF6A00] hover:bg-[#FF6A0015] transition-colors">
                  {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />} <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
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
                <input ref={inputRef} type="text" value={url} onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && analyze()}
                  placeholder="Enter competitor URL (e.g., amazon.com)"
                  className="w-full pl-10 pr-4 py-3 bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl text-white text-[13px] placeholder-[#444] focus:outline-none focus:border-[#FF6A00] transition-colors"
                  disabled={loading} />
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
              <h3 className="text-[13px] font-semibold text-white flex items-center gap-2"><History size={13} className="text-[#FF6A00]" /> Recent</h3>
              <button onClick={() => { setHistory([]); localStorage.removeItem("analysis-history"); }} className="text-[10px] text-[#444] hover:text-[#EF4444] flex items-center gap-1 transition-colors"><Trash2 size={9} /> Clear</button>
            </div>
            <div className="space-y-2">
              {history.slice(0, 5).map((h, i) => (
                <button key={i} onClick={() => setUrl(h.url)} className="w-full card p-4 flex items-center gap-4 text-left">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-[15px] ${h.score >= 70 ? "bg-[#22C55E10] text-[#22C55E]" : h.score >= 40 ? "bg-[#FF6A0010] text-[#FF6A00]" : "bg-[#EF444410] text-[#EF4444]"}`}>{h.score}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-white truncate">{h.url}</p>
                    <p className="text-[10px] text-[#666] flex items-center gap-1"><Clock size={9} /> {new Date(h.timestamp).toLocaleDateString()}</p>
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

/* ─── Main ─── */
export default function Home() {
  const [view, setView] = useState<"landing" | "analyzer">("landing");
  return view === "landing" ? <Landing onStart={() => setView("analyzer")} /> : <Analyzer onBack={() => setView("landing")} />;
}
