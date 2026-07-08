function generateStarLayers(count: number, seed: number) {
  let value = seed;
  const next = () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
  return Array.from({ length: count }, () => {
    const x = (next() * 100).toFixed(2);
    const y = (next() * 100).toFixed(2);
    const size = next() > 0.85 ? 2 : 1;
    const opacity = (0.3 + next() * 0.5).toFixed(2);
    return `radial-gradient(rgba(255,255,255,${opacity}), transparent 70%) ${x}% ${y}%/${size}px ${size}px no-repeat`;
  }).join(", ");
}

const STAR_BACKGROUND = generateStarLayers(70, 42);

export function CosmicBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-premium-dark" />

      {/* soft "moon" glow */}
      <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-gold-300/10 blur-[110px]" />

      {/* purple glow blob */}
      <div className="absolute bottom-[-15%] left-[-10%] h-[360px] w-[360px] rounded-full bg-primary-500/15 blur-[100px]" />

      {/* stars */}
      <div className="absolute inset-0" style={{ background: STAR_BACKGROUND }} />
    </div>
  );
}
