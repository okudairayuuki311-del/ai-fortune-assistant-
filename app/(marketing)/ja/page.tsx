import { LpHero } from "@/components/lp/hero";
import { LpFeatures } from "@/components/lp/features";
import { LpCta } from "@/components/lp/cta";
import { LP_CONTENT } from "@/lib/lp-content";

export default function JaLandingPage() {
  const content = LP_CONTENT.ja;
  return (
    <div>
      <LpHero content={content} locale="ja" />
      <LpFeatures content={content} />
      <LpCta content={content} />
    </div>
  );
}
