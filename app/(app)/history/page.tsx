import { createClient } from "@/lib/supabase/server";
import { HistoryTabs } from "@/components/history-tabs";

export default async function HistoryPage() {
  const supabase = await createClient();

  const { data: readings } = await supabase
    .from("readings")
    .select("id, customer_name, category, output_language, created_at")
    .order("created_at", { ascending: false });

  const { data: compatibilityReadings } = await supabase
    .from("compatibility_readings")
    .select("id, name, partner_name, relationship_status, overall_score, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-2xl mx-auto">
      <HistoryTabs
        readingItems={readings ?? []}
        compatibilityItems={compatibilityReadings ?? []}
      />
    </div>
  );
}
