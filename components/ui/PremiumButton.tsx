interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
}

export function PremiumButton({
  variant = "solid",
  className,
  children,
  ...rest
}: PremiumButtonProps) {
  const base =
    variant === "solid"
      ? "premium-btn"
      : "inline-flex items-center justify-center rounded-xl border border-gold-400/60 px-5 py-3 text-gold-300 font-semibold transition hover:bg-gold-400/10 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <button className={`${base} ${className ?? ""}`} {...rest}>
      {children}
    </button>
  );
}