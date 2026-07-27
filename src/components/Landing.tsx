"use client";

import {
  Search, Globe, BarChart3, Shield, TrendingUp, TrendingDown,
  Lightbulb, Link2, Image, FileText, Zap, Eye, ArrowRight,
  Brain, Cpu, Sparkles, Users, Award, Briefcase, Mail,
  ChevronRight, Hash, Layout, ScanSearch, Activity, Layers, Target,
  CheckCircle2, Clipboard, Rocket,
} from "lucide-react";
import Header from "./Header";

export default function Landing({ onStart }: { onStart: () => void }) {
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

  const features = [
    { icon: Target, title: "SEO Scoring", desc: "Proprietary algorithm evaluates 20+ factors to give you an instant score out of 100.", color: "#FF6A00" },
    { icon: FileText, title: "Meta Intelligence", desc: "Title, description, OG tags, canonical URLs — see what works and what's missing.", color: "#3B82F6" },
    { icon: BarChart3, title: "Content Analysis", desc: "Word count, heading hierarchy, image optimization, and link distribution mapped.", color: "#22C55E" },
    { icon: Shield, title: "Technical Audit", desc: "HTTPS, viewport, charset, structured data, sitemap — all checks in one scan.", color: "#A855F7" },
    { icon: TrendingUp, title: "Gap Analysis", desc: "Discover competitor weaknesses and untapped opportunities in their strategy.", color: "#EAB308" },
    { icon: Lightbulb, title: "Smart Recommendations", desc: "Actionable steps prioritized by impact — know exactly what to fix first.", color: "#F97316" },
  ];

  const steps = [
    { num: "01", icon: Clipboard, title: "Paste a URL", desc: "Enter any competitor's website URL into the search bar. No signup, no API key needed." },
    { num: "02", icon: ScanSearch, title: "Get Instant Analysis", desc: "Our engine scans 20+ SEO factors — meta tags, content, technical health, performance." },
    { num: "03", icon: Rocket, title: "Take Action", desc: "Get a prioritized report with strengths, weaknesses, and exact steps to outrank them." },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header onStart={onStart} />

      <main>
        {/* ─── Hero ─── */}
        <section className="pt-28 pb-20 px-4 sm:px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_-20%,rgba(255,106,0,0.08),transparent_60%)]" />
          <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,106,0,0.04),transparent_70%)] rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(59,130,246,0.03),transparent_70%)] rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left - Text */}
              <div className="anim-fade-up">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FF6A0008] border border-[#FF6A0018] rounded-full text-[11px] text-[#FF6A00] font-semibold mb-6 anim-fade-up delay-1">
                  <Sparkles size={11} />
                  Free SEO Analysis — No API Key Required
                </div>
                <h1 className="hero-title text-[2.5rem] sm:text-5xl lg:text-[3.25rem] font-black text-white leading-[1.12] tracking-tight mb-6 anim-fade-up delay-2">
                  Reverse-Engineer Your<br />
                  <span className="gradient-text">Competitor&apos;s SEO Strategy</span>
                </h1>
                <p className="text-base sm:text-lg text-[#A0A0A0] max-w-xl mb-10 leading-relaxed anim-fade-up delay-3">
                  Paste any website URL. Get a complete breakdown of their meta tags, content structure, technical SEO, and actionable insights to outrank them.
                </p>
                <div className="flex flex-col sm:flex-row items-start gap-3 anim-fade-up delay-4">
                  <button onClick={onStart} type="button" className="btn-primary px-8 py-3.5 text-[14px]">
                    <Search size={16} />
                    Analyze a Website
                  </button>
                  <a href="#how-it-works" className="btn-ghost px-8 py-3.5 text-[14px]">
                    See How It Works <ArrowRight size={14} />
                  </a>
                </div>
                <div className="flex items-center gap-5 mt-8 text-[11px] text-[#888] anim-fade-up delay-5">
                  <span className="flex items-center gap-1.5"><Shield size={11} /> 100% Free</span>
                  <span className="flex items-center gap-1.5"><Zap size={11} /> Instant Results</span>
                  <span className="flex items-center gap-1.5"><Eye size={11} /> No Signup</span>
                </div>
              </div>

              {/* Right - Score Mockup */}
              <div className="anim-slide-in delay-3 hidden md:block">
                <div className="score-mockup anim-float-slow">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="glow-dot" />
                    <span className="text-[11px] text-[#888] font-medium">Example Analysis Result</span>
                  </div>

                  <div className="flex items-center gap-2 mb-6 bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl px-4 py-2.5">
                    <Globe size={13} className="text-[#FF6A00] shrink-0" />
                    <span className="text-[13px] text-[#888] truncate">example.com</span>
                  </div>

                  <div className="flex items-center gap-6 mb-6">
                    <div className="relative w-20 h-20">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#1A1A1A" strokeWidth="6" />
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" strokeDasharray={201} strokeDashoffset={40} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-lg font-bold text-white">80</span>
                        <span className="text-[8px] text-[#888]">/100</span>
                      </div>
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={12} className="text-[#22C55E] shrink-0" aria-hidden="true" />
                        <span className="text-[12px] text-[#A0A0A0]">Meta tags optimized</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={12} className="text-[#22C55E] shrink-0" aria-hidden="true" />
                        <span className="text-[12px] text-[#A0A0A0]">HTTPS enabled</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={12} className="text-[#22C55E] shrink-0" aria-hidden="true" />
                        <span className="text-[12px] text-[#A0A0A0]">Good content length</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-3 text-center">
                      <div className="text-[15px] font-bold text-white">2,847</div>
                      <div className="text-[9px] text-[#888] uppercase tracking-wider">Words</div>
                    </div>
                    <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-3 text-center">
                      <div className="text-[15px] font-bold text-white">142</div>
                      <div className="text-[9px] text-[#888] uppercase tracking-wider">Links</div>
                    </div>
                    <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-3 text-center">
                      <div className="text-[15px] font-bold text-[#22C55E]">Pass</div>
                      <div className="text-[9px] text-[#888] uppercase tracking-wider">HTTPS</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="glow-line" role="separator" aria-hidden="true" />

        {/* ─── Stats Bar ─── */}
        <section className="py-14 px-4 sm:px-6 border-b border-[#1A1A1A]">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "20+", label: "Ranking Factors", icon: Target },
              { value: "6", label: "Analysis Categories", icon: Layers },
              { value: "<3s", label: "Analysis Time", icon: Zap },
              { value: "100%", label: "Free Forever", icon: Shield },
            ].map((s, i) => (
              <div key={i} className="text-center group">
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-[#FF6A0008] border border-[#FF6A0015] flex items-center justify-center group-hover:border-[#FF6A0030] transition-colors">
                  <s.icon size={16} className="text-[#FF6A00]" aria-hidden="true" />
                </div>
                <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">{s.value}</div>
                <div className="text-[11px] text-[#888] uppercase tracking-[0.1em]">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── How It Works ─── */}
        <section id="how-it-works" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="section-label mb-4 block">Process</span>
              <h2 className="section-title mb-4">How It Works</h2>
              <p className="section-desc">Three simple steps to uncover your competitor&apos;s entire SEO strategy.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <div key={s.num} className="step-card anim-fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="step-number">{s.num}</div>
                  <div className="w-12 h-12 rounded-xl bg-[#FF6A0008] border border-[#FF6A0015] flex items-center justify-center mb-5 mt-2">
                    <s.icon size={20} className="text-[#FF6A00]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-[13px] text-[#888] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="glow-line" role="separator" aria-hidden="true" />

        {/* ─── Features ─── */}
        <section id="features" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="section-label mb-4 block">Capabilities</span>
              <h2 className="section-title mb-4">Deep Analysis. Real Insights.</h2>
              <p className="section-desc">Every analysis covers six critical areas that directly impact search rankings.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {features.map((f, i) => (
                <div key={f.title} className="card-glass p-7 group anim-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110" style={{ background: `${f.color}0A`, border: `1px solid ${f.color}15` }}>
                    <f.icon size={20} style={{ color: f.color }} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-white mb-2 text-[15px]">{f.title}</h3>
                  <p className="text-[13px] text-[#888] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="glow-line" role="separator" aria-hidden="true" />

        {/* ─── Tools Grid ─── */}
        <section id="tools" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="section-label mb-4 block">Free Tools</span>
              <h2 className="section-title mb-4">Everything You Need</h2>
              <p className="section-desc">Each tool gives you a different lens to analyze and outrank your competition.</p>
            </div>
            {toolCategories.map((cat) => (
              <div key={cat.name} className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-[#FF6A0008] border border-[#FF6A0015] flex items-center justify-center">
                    <cat.icon size={14} className="text-[#FF6A00]" aria-hidden="true" />
                  </div>
                  <h3 className="text-[12px] font-bold text-[#FF6A00] uppercase tracking-[0.15em]">{cat.name}</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {cat.tools.map((tool) => (
                    <button key={tool.title} onClick={onStart} type="button" className="card-glass p-6 text-left group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#FF6A0008] border border-[#FF6A0010] flex items-center justify-center group-hover:scale-110 transition-transform">
                          <tool.icon size={16} className="text-[#FF6A00]" aria-hidden="true" />
                        </div>
                        <ChevronRight size={14} className="text-[#555] group-hover:text-[#FF6A00] transition-colors mt-2" aria-hidden="true" />
                      </div>
                      <h4 className="font-semibold text-white text-[14px] mb-2 group-hover:text-[#FF6A00] transition-colors">{tool.title}</h4>
                      <p className="text-[12px] text-[#888] leading-relaxed">{tool.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="glow-line" role="separator" aria-hidden="true" />

        {/* ─── About ─── */}
        <section id="about" className="py-24 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <span className="section-label mb-4 block">Creator</span>
              <h2 className="section-title mb-4">Built by Abeer Nasir</h2>
              <p className="section-desc">Generative AI Specialist & Digital Marketing Expert from Karachi, Pakistan.</p>
            </div>

            <div className="card-glass p-8 sm:p-10">
              <div className="flex flex-col lg:flex-row gap-10">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-5">My Journey</h3>
                  <div className="space-y-4 text-[14px] text-[#A0A0A0] leading-[1.7]">
                    <p>I started learning Generative AI in 2023 with a simple question: <span className="text-white font-medium">&quot;How can AI help businesses work better?&quot;</span></p>
                    <p>I didn&apos;t have a traditional background in AI, and I didn&apos;t follow a fixed roadmap. I learned by building projects, working with real clients, solving real problems, and staying curious.</p>
                    <p>Today, I help businesses use AI and digital marketing to improve their workflows, strengthen their online presence, and make better use of technology. I enjoy turning ideas into practical solutions that save time and support business growth.</p>
                  </div>

                  <div className="mt-8">
                    <h4 className="text-[11px] font-bold text-[#888] uppercase tracking-[0.12em] mb-4">Core Skills</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: Brain, label: "Generative AI", sub: "ChatGPT, Gemini, Claude" },
                        { icon: Cpu, label: "AI Agents", sub: "Automation & Workflows" },
                        { icon: Target, label: "Meta Ads", sub: "Campaign Optimization" },
                        { icon: Globe, label: "Shopify", sub: "E-commerce Setup" },
                      ].map(s => (
                        <div key={s.label} className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-4 flex items-center gap-3 hover:border-[#FF6A0025] transition-all group">
                          <div className="w-9 h-9 rounded-lg bg-[#FF6A0008] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <s.icon size={15} className="text-[#FF6A00]" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="text-[12px] font-medium text-white">{s.label}</div>
                            <div className="text-[10px] text-[#888]">{s.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-px bg-[#1A1A1A] hidden lg:block" aria-hidden="true" />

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
                          <f.icon size={14} className="text-[#FF6A00]" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-[13px] font-medium text-white">{f.label}</div>
                          <div className="text-[11px] text-[#888] leading-relaxed">{f.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 space-y-3">
                    <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-[#0A66C2]/10 border border-[#0A66C2]/20 rounded-xl text-[#0A66C2] text-[13px] font-medium hover:bg-[#0A66C2]/15 transition-colors w-full">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                      Connect on LinkedIn
                    </a>
                    <a href="mailto:nasirmeo5533@gmail.com"
                      className="flex items-center justify-center gap-2 px-4 py-3 btn-ghost text-[13px] w-full">
                      <Mail size={13} aria-hidden="true" /> nasirmeo5533@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-24 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="card-glass p-12 sm:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,106,0,0.06),transparent_70%)]" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#FF6A00] to-transparent opacity-30" aria-hidden="true" />
              <div className="relative">
                <h2 className="section-title mb-4">Ready to Outrank?</h2>
                <p className="text-[#888] mb-10 max-w-md mx-auto text-[15px]">Enter any competitor&apos;s URL and get a comprehensive SEO report in seconds.</p>
                <button onClick={onStart} type="button" className="btn-primary px-10 py-4 text-[15px]">
                  <Search size={17} /> Start Free Analysis
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="border-t border-[#1A1A1A] pt-16 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="footer-grid mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-[#FF6A00] rounded-lg flex items-center justify-center">
                  <BarChart3 size={15} className="text-black" aria-hidden="true" />
                </div>
                <span className="font-bold text-white text-[15px]">Analyzer</span>
              </div>
              <p className="text-[13px] text-[#888] leading-relaxed mb-6 max-w-xs">
                Free SEO analysis tool. Paste any URL and get instant insights on meta tags, content, technical SEO, and more.
              </p>
              <div className="flex items-center gap-3">
                <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-[#111] border border-[#1A1A1A] flex items-center justify-center text-[#888] hover:text-[#0A66C2] hover:border-[#0A66C2]/30 transition-colors"
                  aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://github.com/nasirmeo5533-design" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-[#111] border border-[#1A1A1A] flex items-center justify-center text-[#888] hover:text-white hover:border-[#555] transition-colors"
                  aria-label="GitHub">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>

            {/* Product */}
            <nav aria-label="Product links">
              <h4 className="text-[11px] font-bold text-[#888] uppercase tracking-[0.15em] mb-4">Product</h4>
              <div className="space-y-1">
                <a href="#features" className="footer-link">Features</a>
                <a href="#tools" className="footer-link">Free Tools</a>
                <a href="#how-it-works" className="footer-link">How It Works</a>
                <span className="footer-link text-[#444] cursor-default">Pricing <span className="nav-badge ml-1">Soon</span></span>
              </div>
            </nav>

            {/* Resources */}
            <nav aria-label="Resource links">
              <h4 className="text-[11px] font-bold text-[#888] uppercase tracking-[0.15em] mb-4">Resources</h4>
              <div className="space-y-1">
                <span className="footer-link text-[#444] cursor-default">Blog <span className="nav-badge ml-1">New</span></span>
                <a href="https://ahrefs.com/seo" target="_blank" rel="noopener noreferrer" className="footer-link">SEO Guide</a>
                <a href="https://github.com/nasirmeo5533-design/ai-compititer-analyzer" target="_blank" rel="noopener noreferrer" className="footer-link">Source Code</a>
              </div>
            </nav>

            {/* Company */}
            <nav aria-label="Company links">
              <h4 className="text-[11px] font-bold text-[#888] uppercase tracking-[0.15em] mb-4">Company</h4>
              <div className="space-y-1">
                <a href="#about" className="footer-link">About</a>
                <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
                <a href="mailto:nasirmeo5533@gmail.com" className="footer-link">Contact</a>
              </div>
            </nav>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[#1A1A1A] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-[12px] text-[#666]">
              &copy; 2026 Analyzer. Built by{' '}
              <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener noreferrer" className="text-[#FF6A00] hover:underline">Abeer Nasir</a>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-[#666]">
              <span className="flex items-center gap-1.5"><Shield size={10} aria-hidden="true" /> 100% Free</span>
              <span className="flex items-center gap-1.5"><Zap size={10} aria-hidden="true" /> No API Key</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={10} aria-hidden="true" /> Open Source</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
