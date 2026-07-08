"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";

export function HistoryDeleteButton({
  id,
  table = "readings",
}: {
  id: string;
  table?: "readings" | "compatibility_readings";
}) {
  const router = useRouter();
  const { t } = useLocale();

  async function handleDelete() {
    if (!confirm(t("confirmDelete"))) return;
    const supabase = createClient();
    await supabase.from(table).delete().eq("id", id);
    router.push("/history");
    router.refresh();
  }

  return (
    <button onClick={handleDelete} className="text-sm text-red-500 hover:text-red-700">
      {t("delete")}
    </button>
  );
}
