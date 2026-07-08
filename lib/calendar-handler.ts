import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkAndIncrementUsage } from "@/lib/profile";
import { calendarRequestSchema, calendarResultSchema } from "@/lib/validators";
import { getOpenAIClient, OPENAI_MODEL } from "@/lib/openai";
import { buildCalendarSystemPrompt, buildCalendarUserPrompt } from "@/lib/prompts/calendar";
import { sanitizeGeneratedText } from "@/lib/safety";
import type { CalendarFortuneResult, FortuneType } from "@/types/calendar";
import type { Json } from "@/types/database";
import type { Locale } from "@/types/i18n";

function sanitizeResult(result: CalendarFortuneResult, locale: Locale): CalendarFortuneResult {
  return {
    ...result,
    overallMessage: sanitizeGeneratedText(result.overallMessage, locale),
    advice: sanitizeGeneratedText(result.advice, locale),
    closingMessage: sanitizeGeneratedText(result.closingMessage, locale),
    cautionPoints: result.cautionPoints.map((point) => sanitizeGeneratedText(point, locale)),
    scores: {
      overall: Math.round(result.scores.overall),
      love: Math.round(result.scores.love),
      work: Math.round(result.scores.work),
      money: Math.round(result.scores.money),
      relationship: Math.round(result.scores.relationship),
      health: Math.round(result.scores.health),
    },
    dailyMessages: result.dailyMessages.map((point) => ({
      ...point,
      score: Math.round(point.score),
      label: sanitizeGeneratedText(point.label, locale),
      message: sanitizeGeneratedText(point.message, locale),
    })),
    monthlyBreakdown: result.monthlyBreakdown.map((point) => ({
      ...point,
      score: Math.round(point.score),
      message: sanitizeGeneratedText(point.message, locale),
    })),
  };
}

export async function handleCalendarRequest(request: Request, fortuneType: FortuneType) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = calendarRequestSchema.safeParse(body);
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
      { role: "system", content: buildCalendarSystemPrompt(req.output_language, fortuneType) },
      { role: "user", content: buildCalendarUserPrompt(req, fortuneType) },
    ],
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  let rawParsed: unknown;
  try {
    rawParsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "generation_failed" }, { status: 502 });
  }

  const validated = calendarResultSchema.safeParse(rawParsed);
  if (!validated.success) {
    return NextResponse.json({ error: "generation_failed" }, { status: 502 });
  }

  const result = sanitizeResult(validated.data, req.output_language);

  const { data: saved, error: insertError } = await supabase
    .from("fortune_calendar_results")
    .insert({
      user_id: user.id,
      birth_date: req.birth_date || null,
      gender: req.gender || null,
      divination_method: req.divination_method,
      fortune_type: fortuneType,
      target_date: fortuneType === "daily" ? req.target_date || null : null,
      target_month: fortuneType === "monthly" ? req.target_month || null : null,
      target_year: fortuneType !== "daily" ? req.target_year || null : null,
      output_language: req.output_language,
      result_json: result as unknown as Json,
    })
    .select("id")
    .single();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({
    calendar_result_id: saved.id,
    result,
    remaining: usage.remaining,
  });
}
