import Link from "next/link";
import type { LpContent } from "@/lib/lp-content";
import type { Locale } from "@/types/i18n";
import { LpLanguageSwitcher } from "@/components/lp/lp-language-switcher";

export function LpHero({ content, locale }: { content: LpContent; locale: Locale }) {
  return (
    <section className="bg-purple-gradient text-white">
      <div className="max-w-3xl mx-auto px-4 pt-4">
        <div className="flex justify-end">
          <LpLanguageSwitcher current={locale} />
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 pb-16 pt-6 text-center">
        <p className="text-sm font-medium text-primary-100 mb-3">{content.appName}</p>
        <h1 className="text-2xl md:text-4xl font-bold leading-snug mb-4">
          {content.headline}
        </h1>
        <p className="text-primary-50 md:text-lg mb-8">{content.subheadline}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/login?mode=signup"
            className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-primary-700 shadow-sm hover:opacity-90"
          >
            {content.ctaPrimary}
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center justify-center rounded-xl border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            {content.ctaDemo}
          </Link>
        </div>
        <a
          href={content.contactHref}
          className="inline-block mt-4 text-sm text-primary-50 underline hover:text-white"
        >
          {content.ctaContact}
        </a>
      </div>
    </section>
  );
}
