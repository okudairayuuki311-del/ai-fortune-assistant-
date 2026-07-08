import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkAndIncrementUsage } from "@/lib/profile";
import { compatibilityRequestSchema, compatibilityResultSchema } from "@/lib/validators";
import { getOpenAIClient, OPENAI_MODEL } from "@/lib/openai";
import {
  buildCompatibilitySystemPrompt,
  buildCompatibilityUserPrompt,
} from "@/lib/prompts/compatibility";
import { sanitizeGeneratedText } from "@/lib/safety";
import type { CompatibilityResult } from "@/types/compatibility";
import type { Json } from "@/types/database";

function sanitizeResult(result: CompatibilityResult, locale: Parameters<typeof sanitizeGeneratedText>[1]): CompatibilityResult {
  return {
    ...result,
    summary: sanitizeGeneratedText(result.summary, locale),
    strengths: result.strengths.map((point) => sanitizeGeneratedText(point, locale)),
    improvementAdvice: sanitizeGeneratedText(result.improvementAdvice, locale),
    closingMessage: sanitizeGeneratedText(result.closingMessage, locale),
    cautionPoints: result.cautionPoints.map((point) => sanitizeGeneratedText(point, locale)),
    scores: {
      overall: Math.round(result.scores.overall),
      values: Math.round(result.scores.values),
      love: Math.round(result.scores.love),
      marriage: Math.round(result.scores.marriage),
      communication: Math.round(result.scores.communication),
      moneySense: Math.round(result.scores.moneySense),
      future: Math.round(result.scores.future),
    },
  };
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = compatibilityRequestSchema.safeParse(body);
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
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: buildCompatibilitySystemPrompt(req.output_language) },
      { role: "user", content: buildCompatibilityUserPrompt(req) },
    ],
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  let rawParsed: unknown;
  try {
    rawParsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "generation_failed" }, { status: 502 });
  }

  const validated = compatibilityResultSchema.safeParse(rawParsed);
  if (!validated.success) {
    return NextResponse.json({ error: "generation_failed" }, { status: 502 });
  }

  const result = sanitizeResult(validated.data, req.output_language);

  const { data: saved, error: insertError } = await supabase
    .from("compatibility_readings")
    .insert({
      user_id: user.id,
      name: req.name,
      birth_date: req.birth_date || null,
      birth_time: req.birth_time || null,
      gender: req.gender || null,
      partner_name: req.partner_name,
      partner_birth_date: req.partner_birth_date || null,
      partner_birth_time: req.partner_birth_time || null,
      partner_gender: req.partner_gender || null,
      relationship_status: req.relationship_status || null,
      question: req.question,
      divination_method: req.divination_method,
      output_language: req.output_language,
      result_json: result as unknown as Json,
      overall_score: result.scores.overall,
    })
    .select("id")
    .single();

  if (insertError) {
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  return NextResponse.json({
    compatibility_id: saved.id,
    result,
    remaining: usage.remaining,
  });
}
