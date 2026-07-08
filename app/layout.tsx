import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/locale-context";
import { getServerLocale } from "@/lib/get-server-locale";

export const metadata: Metadata = {
  title: "AI Fortune Assistant",
  description: "AI占い鑑定文・SNS投稿文・返信文作成アシスタント",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();

  return (
    <html lang={locale}>
      <body>
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
