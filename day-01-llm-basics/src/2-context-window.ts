// CONCEPT 2: CONTEXT WINDOW
// The model has NO memory between calls. To "remember", you send the whole
// conversation every time. So input tokens grow every turn, and you pay for
// old messages again and again. The context window is the max tokens per request.

import type { Content } from "@google/genai";
import { ai, MODEL, usageOf, costOf, line, pause } from "./config.js";

const userTurns = [
  "My name is Raja. I run a car wash called SN Autowave.",
  "Suggest 3 offers to bring back customers who haven't visited in 2 months.",
  "Make the second offer shorter, as an SMS under 160 characters.",
  "What is my name and what is my business called?", // tests "memory"
];

// Tiny budget so you can SEE trimming happen. Real models allow ~1M tokens.
const DEMO_BUDGET_TOKENS = 600;

// Gemini uses role "user" and role "model" (not "assistant")
const history: Content[] = [];
let totalCost = 0;

// Drop the oldest user+model pair until the history fits the budget
async function trimToBudget(messages: Content[]) {
  while (messages.length > 2) {
    const { totalTokens = 0 } = await ai.models.countTokens({ model: MODEL, contents: messages });
    if (totalTokens <= DEMO_BUDGET_TOKENS) return;
    console.log(`  ✂ ${totalTokens} tokens > budget ${DEMO_BUDGET_TOKENS}, dropping oldest turn`);
    messages.splice(0, 2);
  }
}

line("CONTEXT WINDOW");

for (const [i, text] of userTurns.entries()) {
  history.push({ role: "user", parts: [{ text }] });
  await trimToBudget(history);

  const response = await ai.models.generateContent({
    model: MODEL,
    contents: history,
    config: { maxOutputTokens: 300 }, // output limit - also counts in the window
  });

  const reply = response.text ?? "";
  history.push({ role: "model", parts: [{ text: reply }] });

  const usage = usageOf(response);
  const cost = costOf(usage);
  totalCost += cost;

  console.log(`\nTurn ${i + 1}: ${text}`);
  console.log(`  reply: ${reply.slice(0, 120).replace(/\n/g, " ")}...`);
  console.log(
    `  input tokens: ${usage.input} | output tokens: ${usage.output} | paid-tier cost: $${cost.toFixed(6)}`
  );
  await pause();
}

console.log(`\nTotal paid-tier cost for this conversation: $${totalCost.toFixed(6)} (you pay $0 on free tier)`);
console.log(
  "What to notice: input tokens grow every turn. If turn 1 got trimmed, the model can't answer the last question - it never 'forgets', it just wasn't sent the message."
);
