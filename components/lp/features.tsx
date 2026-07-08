import type { LpContent } from "@/lib/lp-content";

export function LpFeatures({ content }: { content: LpContent }) {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <div className="grid sm:grid-cols-2 gap-4">
        {content.features.map((feature) => (
          <div key={feature} className="card flex items-start gap-3">
            <span className="text-primary-500 mt-0.5">🔮</span>
            <p className="text-sm text-gray-700">{feature}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
