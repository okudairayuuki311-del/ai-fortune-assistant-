"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/language-switcher";
import { APP_NAME } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

const NAV_ITEMS = [
  { href: "/dashboard", key: "nav_dashboard" as const, icon: "🏠" },
  { href: "/methods", key: "nav_methods" as const, icon: "🔮" },
  { href: "/compatibility", key: "compatibilityReading" as const, icon: "💞" },
  { href: "/calendar", key: "fortuneCalendar" as const, icon: "📅" },
  { href: "/history", key: "nav_history" as const, icon: "📖" },
  { href: "/dictionary", key: "nav_dictionary" as const, icon: "📚" },
  { href: "/guide", key: "nav_guide" as const, icon: "🧭" },
  { href: "/templates", key: "nav_templates" as const, icon: "📝" },
  { href: "/settings", key: "nav_settings" as const, icon: "⚙️" },
];

export function SideNav() {
  const { locale, t } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  async function handleLanguageChange(next: Locale) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from("users_profile")
        .update({ ui_language: next, updated_at: new Date().toISOString() })
        .eq("user_id", user.id);
    }
    router.refresh();
  }

  const navLinks = (onNavigate?: () => void) => (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
            pathname?.startsWith(item.href)
              ? "nav-item-active"
              : "text-navy-100 hover:bg-white/5"
          }`}
        >
          <span className="text-base">{item.icon}</span>
          <span className="truncate">{t(item.key)}</span>
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-56 md:shrink-0 md:flex-col md:fixed md:inset-y-0 md:left-0 bg-gradient-to-b from-navy-900 to-navy-950 border-r border-white/10 px-3 py-5">
        <Link href="/dashboard" className="font-bold text-gold-300 truncate px-3 mb-3 tracking-wide">
          {APP_NAME[locale]}
        </Link>
        <div className="gold-divider mb-4 opacity-60" />
        <div className="flex-1 overflow-y-auto">{navLinks()}</div>
        <div className="border-t border-white/10 pt-3 mt-3 space-y-3 px-1">
          <LanguageSwitcher onChange={handleLanguageChange} />
          <button
            onClick={handleLogout}
            className="text-sm text-navy-300 hover:text-red-400 block"
          >
            {t("nav_logout")}
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden bg-navy-900 border-b border-white/10 sticky top-0 z-20">
        <div className="px-4 h-14 flex items-center justify-between gap-2">
          <Link href="/dashboard" className="font-bold text-gold-300 truncate min-w-0 flex-1">
            {APP_NAME[locale]}
          </Link>
          <button
            className="flex items-center gap-1.5 shrink-0 rounded-lg border border-gold-400/40 bg-gold-400/10 px-3 py-1.5 text-sm font-semibold text-gold-300"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <span className="text-base leading-none">☰</span>
            <span>{t("menuLabel")}</span>
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 px-3 py-3 space-y-3">
            {navLinks(() => setOpen(false))}
            <div className="border-t border-white/10 pt-3 space-y-3 px-1">
              <LanguageSwitcher onChange={handleLanguageChange} />
              <button
                onClick={handleLogout}
                className="text-sm text-navy-300 hover:text-red-400 block"
              >
                {t("nav_logout")}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
