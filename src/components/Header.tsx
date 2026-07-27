"use client";

import { useState, useEffect } from "react";
import { BarChart3, Menu, X, ExternalLink } from "lucide-react";

export default function Header({ onStart }: { onStart: () => void }) {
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

  return (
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
  );
}
