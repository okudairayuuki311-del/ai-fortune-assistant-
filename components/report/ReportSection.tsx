export function ReportSection({
  title,
  intro,
  children,
}: {
  title?: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="report-section">
      {title && (
        <div className="break-inside-avoid break-after-avoid-page mb-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-gold-700 border-b-2 border-gold-400 pb-2">
            <span className="text-gold-500 text-base">✦</span>
            {title}
          </h2>
          {intro && <p className="text-xs text-gray-500 italic mt-2">{intro}</p>}
        </div>
      )}
      <div className="space-y-6">{children}</div>
    </section>
  );
}
