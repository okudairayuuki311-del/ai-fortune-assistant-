import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { LocaleProvider } from "@/lib/locale-context";
import { SideNav } from "@/components/side-nav";
import { CosmicBackground } from "@/components/ui/CosmicBackground";
import type { Locale } from "@/types/i18n";
import { LOCALES } from "@/types/i18n";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await ensureUserProfile(supabase, user);
  const uiLanguage: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  return (
    <LocaleProvider initialLocale={uiLanguage}>
      <div className="min-h-screen relative">
        <CosmicBackground />
        <SideNav />
        <main className="md:ml-56 max-w-5xl mx-auto px-4 py-6 relative">{children}</main>
      </div>
    </LocaleProvider>
  );
}
