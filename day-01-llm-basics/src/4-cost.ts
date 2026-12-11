// CONCEPT 4: COST PER TOKEN
// You pay for input tokens + output tokens, priced per million tokens.
// Output costs more than input (6x here). "Thinking" tokens count as output.
// Your free-tier key pays $0, but this shows what production would cost.

import { ai, MODEL, PRICING, usageOf, costOf, line } from "./config.js";

line("COST PER TOKEN");

const response = await ai.models.generateContent({
  model: MODEL,
  contents:
    "Write a friendly 2-line WhatsApp reminder for a customer whose car service is due next week.",
  config: { maxOutputTokens: 200 },
});

const u = usageOf(response);
const inputCost = (u.input / 1_000_000) * PRICING.input;
const outputCost = ((u.output + u.thinking) / 1_000_000) * PRICING.output;

console.log(`\nReply:\n${response.text}\n`);
console.log(`Input tokens:    ${u.input} x $${PRICING.input}/1M = $${inputCost.toFixed(8)}`);
console.log(`Output tokens:   ${u.output} (+ ${u.thinking} thinking) x $${PRICING.output}/1M = $${outputCost.toFixed(8)}`);
console.log(`Paid-tier cost of this call: $${costOf(u).toFixed(8)}  (free tier: $0)`);

// Business estimate: sending this message to many customers
const messagesPerDay = 200;
const monthly = costOf(u) * messagesPerDay * 30;
console.log(`\nEstimate: ${messagesPerDay} messages/day x 30 days = $${monthly.toFixed(4)} per month on the paid tier`);

// Why output-heavy tasks cost more
const summary = { input: 10_000, output: 200, thinking: 0 }; // read a lot, write a little
const essay = { input: 200, output: 10_000, thinking: 0 }; // read a little, write a lot
console.log(`\nSame total tokens, different cost:`);
console.log(`  Summarise a long doc (10K in, 200 out): $${costOf(summary).toFixed(6)}`);
console.log(`  Write a long essay   (200 in, 10K out): $${costOf(essay).toFixed(6)}`);
