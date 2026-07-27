export default function Stat({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string | number; sub?: string }) {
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
