import "dotenv/config";
import { GoogleGenAI, type GenerateContentResponse } from "@google/genai";

// Reads GEMINI_API_KEY from .env
export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Free-tier model. If you get a "model not found" error, copy the exact
// current model ID from Google AI Studio and paste it here.
export const MODEL = "gemini-3.1-flash-lite";

// Your key is on the FREE tier, so you pay $0.
// These are the PAID-tier prices (USD per 1 million tokens) so you can learn
// what the same calls would cost in production. Check the Gemini pricing page.
export const PRICING = { input: 0.25, output: 1.5 };

export type Usage = { input: number; output: number; thinking: number };

// Read token counts from a response's usageMetadata
export function usageOf(res: GenerateContentResponse): Usage {
  const u = res.usageMetadata ?? {};
  return {
    input: u.promptTokenCount ?? 0,
    output: u.candidatesTokenCount ?? 0,
    thinking: u.thoughtsTokenCount ?? 0, // "thinking" tokens are billed as output
  };
}

export function costOf(u: Usage): number {
  return (
    (u.input / 1_000_000) * PRICING.input +
    ((u.output + u.thinking) / 1_000_000) * PRICING.output
  );
}

// The free tier allows only a few requests per minute - pause between calls
export const pause = (ms = 4000) => new Promise((r) => setTimeout(r, ms));

export function line(title: string) {
  console.log(`\n${"=".repeat(10)} ${title} ${"=".repeat(10)}`);
}
