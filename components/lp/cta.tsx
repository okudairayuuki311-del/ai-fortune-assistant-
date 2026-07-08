import Link from "next/link";
import type { LpContent } from "@/lib/lp-content";

export function LpCta({ content }: { content: LpContent }) {
  return (
    <section className="max-w-3xl mx-auto px-4 pb-16 text-center">
      <div className="card bg-primary-50 border-primary-100">
        <p className="text-primary-800 font-medium mb-4">{content.appName}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
          <Link href="/login?mode=signup" className="btn-primary">
            {content.ctaPrimary}
          </Link>
          <Link href="/demo" className="btn-secondary">
            {content.ctaDemo}
          </Link>
        </div>
        <a href={content.contactHref} className="text-sm text-primary-700 underline">
          {content.ctaContact}
        </a>
      </div>
    </section>
  );
}
