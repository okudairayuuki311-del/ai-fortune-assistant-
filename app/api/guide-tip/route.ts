import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getGuideByCategory } from "@/lib/guide";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  const language = request.nextUrl.searchParams.get("language");

  if (!category || !language) {
    return NextResponse.json({ error: "category and language are required" }, { status: 400 });
  }

  const supabase = await createClient();
  const guide = await getGuideByCategory(supabase, language, category);

  return NextResponse.json({ guide });
}
