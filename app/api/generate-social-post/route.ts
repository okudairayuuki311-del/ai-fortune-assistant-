import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkAndIncrementUsage } from "@/lib/profile";
import { socialPostRequestSchema } from "@/lib/validators";
import { getOpenAIClient, OPENAI_MODEL } from "@/lib/openai";
import { buildSocialPostSystemPrompt, buildSocialPostUserPrompt } from "@/lib/prompts/social-post";
import { sanitizeGeneratedText } from "@/lib/safety";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = socialPostRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const req = parsed.data;

  const usage = await checkAndIncrementUsage(supabase, user);
  if (!usage.allowed) {
    return NextResponse.json({ error: "limit_reached" }, { status: 429 });
  }

  const openai = getOpenAIClient();
  const completion = await openai.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      { role: "system", content: buildSocialPostSystemPrompt(req.output_language) },
      { role: "user", content: buildSocialPostUserPrompt(req) },
    ],
  });

  const text = sanitizeGeneratedText(
    completion.choices[0]?.message?.content ?? "",
    req.output_language
  );

  if (req.reading_id) {
    await supabase
      .from("readings")
      .update({ social_post_text: text })
      .eq("id", req.reading_id)
      .eq("user_id", user.id);
  }

  return NextResponse.json({ social_post_text: text, remaining: usage.remaining });
}
