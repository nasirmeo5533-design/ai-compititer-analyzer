import { CheckCircle2, XCircle } from "lucide-react";

export default function TechCheck({ label, value, desc }: { label: string; value: boolean; desc?: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#1A1A1A]/60 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${value ? "bg-[#22C55E12]" : "bg-[#EF444412]"}`}>
          {value ? <CheckCircle2 size={11} className="text-[#22C55E]" /> : <XCircle size={11} className="text-[#EF4444]" />}
        </div>
        <span className="text-sm font-medium text-white">{label}</span>
        {desc && <span className="text-[10px] text-[#666]">({desc})</span>}
      </div>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${value ? "bg-[#22C55E12] text-[#22C55E]" : "bg-[#EF444412] text-[#EF4444]"}`}>
        {value ? "PASS" : "FAIL"}
      </span>
    </div>
  );
}
