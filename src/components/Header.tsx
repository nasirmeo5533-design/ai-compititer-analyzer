"use client";

import { useState, useEffect } from "react";
import { BarChart3, Menu, X, ExternalLink, Search, ChevronRight } from "lucide-react";

export default function Header({ onStart }: { onStart: () => void }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (menu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  const nav = [
    { label: "Features", href: "#features" },
    { label: "Tools", href: "#tools" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#about" },
    { label: "Pricing", href: "#pricing", badge: "Soon" },
    { label: "Blog", href: "#blog", badge: "New" },
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-2xl border-b border-[#1A1A1A]/80 shadow-lg shadow-black/20" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-[#FF6A00] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <BarChart3 size={15} className="text-black" />
            </div>
            <span className="font-bold text-white text-[15px] tracking-tight">Analyzer</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {nav.map(n => (
              <a key={n.label} href={n.href} className="nav-link px-3 py-2 flex items-center">
                {n.label}
                {n.badge && <span className="nav-badge">{n.badge}</span>}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="flex items-center gap-3">
            <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener noreferrer" className="hidden lg:flex items-center gap-1.5 text-[12px] text-[#888] hover:text-[#A0A0A0] transition-colors">
              LinkedIn <ExternalLink size={9} />
            </a>
            <button onClick={onStart} type="button" className="hidden sm:flex btn-primary px-5 py-2 text-[13px]">
              <Search size={13} /> Start Analyzing
            </button>
            <button
              onClick={() => setMenu(!menu)}
              type="button"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-[#111] transition-colors"
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {menu && (
        <>
          <div className="menu-overlay lg:hidden" onClick={() => setMenu(false)} aria-hidden="true" />
          <div className="menu-panel lg:hidden" role="dialog" aria-label="Mobile navigation">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-[#FF6A00] rounded-lg flex items-center justify-center">
                  <BarChart3 size={13} className="text-black" />
                </div>
                <span className="font-bold text-white text-[14px]">Analyzer</span>
              </div>
              <button onClick={() => setMenu(false)} type="button" aria-label="Close menu" className="text-[#888] hover:text-white p-1 transition-colors">
                <X size={20} />
              </button>
            </div>

            <nav aria-label="Mobile navigation">
              <div className="space-y-1">
                {nav.map(n => (
                  <a key={n.label} href={n.href} onClick={() => setMenu(false)}
                    className="flex items-center justify-between text-[14px] text-[#A0A0A0] hover:text-white py-3 px-3 rounded-xl hover:bg-[#111] transition-colors">
                    <span className="flex items-center gap-2">
                      {n.label}
                      {n.badge && <span className="nav-badge">{n.badge}</span>}
                    </span>
                    <ChevronRight size={14} className="text-[#555]" />
                  </a>
                ))}
              </div>
            </nav>

            <div className="border-t border-[#1A1A1A] mt-6 pt-6 space-y-3">
              <button onClick={() => { onStart(); setMenu(false); }} type="button" className="w-full btn-primary py-3 text-[14px] justify-center">
                <Search size={14} /> Start Analyzing
              </button>
              <a href="https://www.linkedin.com/in/abeer-nasir-3052b628a/" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full btn-ghost py-3 text-[13px]">
                LinkedIn <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
