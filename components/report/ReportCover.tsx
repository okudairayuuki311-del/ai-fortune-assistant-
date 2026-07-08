const BRAND_TITLE = "Premium Fortune Report";

function StarRow() {
  return (
    <div className="flex items-center justify-center gap-3 text-gold-500 text-xs mb-4" aria-hidden>
      <span>✦</span>
      <span className="text-[10px]">✧</span>
      <span>✦</span>
      <span className="text-[10px]">✧</span>
      <span>✦</span>
    </div>
  );
}

export function ReportCover({
  title,
  customerName,
  partnerName,
  date,
  categoryLabel,
  methodLabel,
  fortuneTellerName,
  brandTitle = BRAND_TITLE,
  emoji = "🔮",
}: {
  title: string;
  customerName: string;
  partnerName?: string | null;
  date: string;
  categoryLabel?: string | null;
  methodLabel?: string | null;
  fortuneTellerName?: string | null;
  brandTitle?: string;
  emoji?: string;
}) {
  return (
    <div className="report-cover-page relative flex flex-col items-center justify-center text-center overflow-hidden">
      {/* corner moon accent */}
      <div
        aria-hidden
        className="absolute top-6 right-6 sm:top-10 sm:right-10 w-10 h-10 rounded-full bg-gold-100"
        style={{
          boxShadow: "-6px 4px 0 2px white",
        }}
      />

      <StarRow />

      <div className="w-16 h-16 rounded-full border-2 border-gold-500 flex items-center justify-center text-3xl mb-6">
        {emoji}
      </div>

      <p className="text-[11px] tracking-[0.35em] text-gold-600 uppercase mb-2 font-semibold">
        {brandTitle}
      </p>

      <div className="gold-divider max-w-[160px] mb-6 opacity-70" />

      <h1 className="text-2xl font-bold text-navy-800 mb-1 break-words max-w-sm">{title}</h1>
      {(categoryLabel || methodLabel) && (
        <p className="text-xs tracking-[0.2em] text-gray-500 uppercase mb-8 break-words max-w-xs">
          {[methodLabel, categoryLabel].filter(Boolean).join(" ・ ")}
        </p>
      )}

      <div className="w-full max-w-xs border-t border-gold-200 pt-6 space-y-2 text-sm text-gray-600">
        {partnerName ? (
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-medium text-gray-700 break-words">
            <span>{customerName}</span>
            <span className="text-gold-500">×</span>
            <span>{partnerName}</span>
          </p>
        ) : (
          <p className="break-words">{customerName}</p>
        )}
        <p>{date}</p>
        {fortuneTellerName && <p className="break-words">{fortuneTellerName}</p>}
      </div>

      <div className="gold-divider max-w-[220px] mt-10 opacity-50" />
    </div>
  );
}
