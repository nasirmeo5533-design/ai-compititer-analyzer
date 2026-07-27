export default function ScoreRing({ score, size = 180 }: { score: number; size?: number }) {
  const r = (size - 20) / 2;
  const c = 2 * Math.PI * r;
  const o = c - (score / 100) * c;
  const col = score >= 70 ? "#22C55E" : score >= 40 ? "#FF6A00" : "#EF4444";
  const lbl = score >= 70 ? "Good" : score >= 40 ? "Average" : "Poor";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1A1A1A" strokeWidth="8" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col}
          strokeWidth="8" strokeLinecap="round" strokeDasharray={c}
          strokeDashoffset={o} className="transition-all duration-[2000ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-bold text-white" style={{ fontSize: size * 0.25 }}>{score}</span>
        <span className="text-[#666]" style={{ fontSize: size * 0.07 }}>/ 100</span>
        <span className="mt-1 text-xs font-medium px-3 py-0.5 rounded-full" style={{ background: `${col}15`, color: col }}>{lbl}</span>
      </div>
    </div>
  );
}
