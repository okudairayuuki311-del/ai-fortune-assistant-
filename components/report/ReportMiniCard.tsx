export function ReportMiniCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="break-inside-avoid rounded-lg border border-gold-200 bg-gold-50/60 px-3 py-2.5">
      <p className="text-[11px] font-semibold text-gold-700 uppercase tracking-wide mb-0.5">
        {label}
      </p>
      <p className="text-sm text-gray-800 break-words">{value}</p>
    </div>
  );
}
