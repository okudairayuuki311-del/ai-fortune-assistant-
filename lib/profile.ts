import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { getServerLocale } from "@/lib/get-server-locale";

type Client = SupabaseClient<Database>;
type Profile = Database["public"]["Tables"]["users_profile"]["Row"];

function currentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export async function ensureUserProfile(supabase: Client, user: User): Promise<Profile> {
  const userId = user.id;

  const { data: existing } = await supabase
    .from("users_profile")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) return existing;

  // Fall back to the locale the user was actually browsing in (via the
  // ui_lang cookie set by the language switcher, or Accept-Language) rather
  // than a hardcoded default, so a fresh signup keeps the language they chose.
  const detectedLocale = await getServerLocale();

  // Fields entered at signup (display name, birth date, gender) are stored as
  // Supabase Auth user_metadata so they survive email confirmation and can be
  // applied here the first time the profile row is actually created.
  const metadata = user.user_metadata ?? {};

  const { data: created, error } = await supabase
    .from("users_profile")
    .insert({
      user_id: userId,
      ui_language: detectedLocale ?? "vi",
      output_language: detectedLocale ?? "vi",
      display_name: typeof metadata.display_name === "string" ? metadata.display_name : null,
      birth_date: typeof metadata.birth_date === "string" ? metadata.birth_date : null,
      gender: typeof metadata.gender === "string" ? metadata.gender : null,
      usage_month: currentMonthKey(),
    })
    .select("*")
    .single();

  if (error) {
    // Another concurrent request (e.g. layout + page rendering in parallel)
    // may have already inserted the profile between our SELECT and INSERT.
    if (error.code === "23505") {
      const { data: existingAfterRace } = await supabase
        .from("users_profile")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle();
      if (existingAfterRace) return existingAfterRace;
    }
    throw new Error(error.message);
  }

  if (!created) {
    throw new Error("Failed to create user profile");
  }

  return created;
}

export async function checkAndIncrementUsage(
  supabase: Client,
  user: User
): Promise<{ allowed: boolean; remaining: number }> {
  const profile = await ensureUserProfile(supabase, user);
  const monthKey = currentMonthKey();

  let count = profile.monthly_generation_count;
  if (profile.usage_month !== monthKey) {
    count = 0;
  }

  if (count >= profile.monthly_generation_limit) {
    return { allowed: false, remaining: 0 };
  }

  const nextCount = count + 1;

  await supabase
    .from("users_profile")
    .update({
      monthly_generation_count: nextCount,
      usage_month: monthKey,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  return { allowed: true, remaining: profile.monthly_generation_limit - nextCount };
}
