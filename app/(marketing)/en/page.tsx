import { LpHero } from "@/components/lp/hero";
import { LpFeatures } from "@/components/lp/features";
import { LpCta } from "@/components/lp/cta";
import { LP_CONTENT } from "@/lib/lp-content";

export default function EnLandingPage() {
  const content = LP_CONTENT.en;
  return (
    <div>
      <LpHero content={content} locale="en" />
      <LpFeatures content={content} />
      <LpCta content={content} />
    </div>
  );
}
