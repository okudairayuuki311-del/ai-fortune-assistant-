export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="glass-card !p-4">
      <p className="text-xs text-navy-300 mb-1">{label}</p>
      <p className="text-2xl font-semibold text-gold-300">{value}</p>
      {hint && <p className="text-xs text-navy-300 mt-1">{hint}</p>}
    </div>
  );
}