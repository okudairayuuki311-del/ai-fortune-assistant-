export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-navy-50 tracking-wide">{title}</h2>
      {subtitle && <p className="text-sm text-navy-300 mt-0.5">{subtitle}</p>}
      <div className="gold-divider mt-2" />
    </div>
  );
}