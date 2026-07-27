"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

export default function AnalysisBlock({ title, items, icon: Icon, color }: { title: string; items: string[]; icon: React.ElementType; color: string }) {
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
      {open && (
        <div className="px-4 pb-4 space-y-0">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-[#A0A0A0] py-2.5 border-b border-[#1A1A1A]/60 last:border-0">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
