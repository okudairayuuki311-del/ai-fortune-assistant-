import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkAndIncrementUsage } from "@/lib/profile";
import { readingRequestSchema, readingResultSchema } from "@/lib/validators";
import { getOpenAIClient, OPENAI_MODEL } from "@/lib/openai";
import { buildSystemPrompt, buildReadingUserPrompt } from "@/lib/prompts/reading";
import { sanitizeGeneratedText } from "@/lib/safety";
import { formatReadingText } from "@/lib/reading-format";
import type { ReadingResult } from "@/types/reading";
import type { Locale } from "@/types/i18n";
import type { Json } from "@/types/database";

function sanitizeResult(result: ReadingResult, locale: Locale): ReadingResult {
  return {
    ...result,
    summary: sanitizeGeneratedText(result.summary, locale),
    personality: sanitizeGeneratedText(result.personality, locale),
    currentLuck: sanitizeGeneratedText(result.currentLuck, locale),
    categoryReading: sanitizeGeneratedText(result.categoryReading, locale),
    advice: sanitizeGeneratedText(result.advice, locale),
    closingMessage: sanitizeGeneratedText(result.closingMessage, locale),
    todayKeyword: sanitizeGeneratedText(result.todayKeyword, locale),
    next3DaysFocus: sanitizeGeneratedText(result.next3DaysFocus, locale),
    yearlyLuck: result.yearlyLuck.map((point) => ({
      ...point,
      score: Math.round(point.score),
      message: sanitizeGeneratedText(point.message, locale),
    })),
    cautionPoints: result.cautionPoints.map((point) => sanitizeGeneratedText(point, locale)),
    scores: {
      overall: Math.round(result.scores.overall),
      love: Math.round(result.scores.love),
      work: Math.round(result.scores.work),
      money: Math.round(result.scores.money),
      relationship: Math.round(result.scores.relationship),
      health: Math.round(result.scores.health),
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
  const parsed = readingRequestSchema.safeParse(body);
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
      { role: "system", content: buildSystemPrompt(req.output_language) },
      { role: "user", content: buildReadingUserPrompt(req) },
    ],
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  let rawParsed: unknown;
  try {
    rawParsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "generation_failed" }, { status: 502 });
  }

  const validated = readingResultSchema.safeParse(rawParsed);
  if (!validated.success) {
    return NextResponse.json({ error: "generation_failed" }, { status: 502 });
  }

  const result = sanitizeResult(validated.data, req.output_language);
  const readingText = formatReadingText(result, req.output_language);
  const reportTitle = `${req.customer_name} 様の鑑定書`;

  const { data: saved, error: insertError } = await supabase
    .from("readings")
    .insert({
      user_id: user.id,
      customer_name: req.customer_name,
      birth_date: req.birth_date || null,
      gender: req.gender || null,
      category: req.category,
      question: req.question,
      tone: req.tone,
      output_language: req.output_language,
      partner_birth_date: req.partner_birth_date || null,
      partner_gender: req.partner_gender || null,
      relationship_status: req.relationship_status || null,
      contact_frequency: req.contact_frequency || null,
      current_problem: req.current_problem || null,
      desired_future: req.desired_future || null,
      reading_text: readingText,
      divination_method: req.divination_method,
      reading_type: req.category,
      result_json: result as unknown as Json,
      overall_score: result.scores.overall,
      report_title: reportTitle,
    })
    .select("id")
    .single();

  if (insertError) {
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  return NextResponse.json({
    reading_id: saved.id,
    reading: result,
    reading_text: readingText,
    remaining: usage.remaining,
  });
}