"use client";

import {
  Search, Globe, BarChart3, Shield, TrendingUp, TrendingDown,
  Lightbulb, Link2, Image, FileText, Zap, Eye, ArrowRight,
  Brain, Cpu, Sparkles, Users, Award, Briefcase, Mail,
  ChevronRight, Hash, Layout, ScanSearch, Activity, Layers, Target,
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

  return (
    <div className="min-h-screen bg-black">
      <Header onStart={onStart} />

      {/* Hero */}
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

      {/* Stats Bar */}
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

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-label mb-4 block">Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Deep Analysis. Real Insights.</h2>
            <p className="text-[#666] max-w-lg mx-auto text-[15px]">Every analysis covers six critical areas that directly impact search rankings.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {features.map((f, i) => (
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

      {/* Tools Grid */}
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

      {/* About */}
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

      {/* CTA */}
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

      {/* Footer */}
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
