export default function Bar({ label, current, total, color = "#FF6A00" }: { label: string; current: number; total: number; color?: string }) {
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
