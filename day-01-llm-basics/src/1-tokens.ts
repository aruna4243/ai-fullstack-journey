// CONCEPT 1: TOKENS
// The model never sees letters or words - it sees tokens (pieces of text).
// countTokens is free and generates nothing.

import { ai, MODEL, line, pause } from "./config.js";

const samples: Record<string, string> = {
  "English sentence": "The inspection report for the elevator is ready for review.",
  "Tamil sentence": "ஆய்வு அறிக்கை மதிப்பாய்வுக்கு தயாராக உள்ளது.",
  "JavaScript code": "const total = items.reduce((sum, i) => sum + i.price, 0);",
  "Numbers / IDs": "INV-2026-000483, PO 7781923, 45,000.75 AED",
};

line("TOKENS");

for (const [label, text] of Object.entries(samples)) {
  const result = await ai.models.countTokens({ model: MODEL, contents: text });
  const words = text.split(/\s+/).length;
  const tokens = result.totalTokens ?? 0;

  console.log(`\n${label}`);
  console.log(`  text:            ${text}`);
  console.log(`  characters:      ${text.length}`);
  console.log(`  words:           ${words}`);
  console.log(`  tokens:          ${tokens}`);
  console.log(`  tokens per word: ${(tokens / words).toFixed(2)}`);
  await pause(1500);
}

console.log(
  "\nWhat to notice: same meaning, very different token counts. Text that needs more tokens per word costs more and fills the context window faster."
);
