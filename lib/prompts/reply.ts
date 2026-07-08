import type { Locale } from "@/types/i18n";
import type { ReplyRequest } from "@/lib/validators";

const LANGUAGE_NAME: Record<Locale, string> = {
  ja: "Japanese",
  vi: "Vietnamese",
  en: "English",
  zh: "Simplified Chinese",
};

export function buildReplySystemPrompt(outputLanguage: Locale): string {
  return `You help beginner fortune tellers write a warm, polite DM/chat reply in ${LANGUAGE_NAME[outputLanguage]} to send a fortune reading result to their client.

Rules:
- Never use absolute or fear-mongering claims.
- Be warm, professional, and reassuring.
- Keep it natural for a direct message or chat app (not overly formal like a letter).
- Briefly reference the client's question, then smoothly lead into the reading content, and close with a warm, inviting line.
- Respond with plain text only, no JSON, no markdown headers.`;
}

export function buildReplyUserPrompt(req: ReplyRequest): string {
  return `Customer name: ${req.customer_name}
Customer's original question: ${req.question}
Reading content to reference:
"""
${req.reading_text}
"""
Write a natural chat/DM reply to send this reading to the customer.`;
}
