export function PremiumCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`glass-card ${className ?? ""}`}>{children}</div>;
}