import { cookies, headers } from "next/headers";
import type { Locale } from "@/types/i18n";
import { LOCALES } from "@/types/i18n";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("ui_lang")?.value;
  if (cookieLocale && LOCALES.includes(cookieLocale as Locale)) {
    return cookieLocale as Locale;
  }

  const headerList = await headers();
  const acceptLanguage = headerList.get("accept-language") ?? "";
  const preferred = acceptLanguage.split(",")[0]?.split("-")[0];
  if (preferred && LOCALES.includes(preferred as Locale)) {
    return preferred as Locale;
  }

  return "ja";
}
