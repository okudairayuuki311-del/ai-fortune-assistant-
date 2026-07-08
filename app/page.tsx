import { redirect } from "next/navigation";
import { getServerLocale } from "@/lib/get-server-locale";

export default async function RootPage() {
  const locale = await getServerLocale();
  redirect(`/${locale}`);
}
