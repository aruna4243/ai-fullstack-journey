// CONCEPT 3: TEMPERATURE
// For each next token the model has a probability for every possible token.
// Temperature controls how it picks:
//   low (0)   -> almost always the most likely token -> consistent, predictable
//   high (2)  -> less likely tokens get picked more often -> varied, creative
// Gemini accepts temperature from 0 to 2.
//
// Part A simulates the maths so you can SEE the probabilities change.
// Part B runs the SAME prompt on the real model at different temperatures.

import { ai, MODEL, line, pause } from "./config.js";

// ---------- Part A: simulate next-token sampling ----------

// Text so far: "Get your car washed this ..." - raw scores for the next word
const nextWordScores: Record<string, number> = {
  weekend: 4.0,
  week: 3.2,
  Friday: 2.5,
  morning: 2.0,
  galaxy: 0.2, // unlikely, odd choice
};

function softmax(scores: number[], temperature: number): number[] {
  const scaled = scores.map((s) => s / temperature);
  const max = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

function sample(words: string[], probs: number[]): string {
  let r = Math.random();
  for (let i = 0; i < words.length; i++) {
    r -= probs[i];
    if (r <= 0) return words[i];
  }
  return words[words.length - 1];
}

line("TEMPERATURE - Part A (simulation)");

const words = Object.keys(nextWordScores);
const scores = Object.values(nextWordScores);

for (const t of [0.2, 1.0, 2.0]) {
  const probs = softmax(scores, t);
  console.log(`\nTemperature ${t}`);
  words.forEach((w, i) =>
    console.log(`  ${w.padEnd(8)} ${(probs[i] * 100).toFixed(1).padStart(5)}%  ${"█".repeat(Math.round(probs[i] * 40))}`)
  );
  const picks = Array.from({ length: 10 }, () => sample(words, probs));
  console.log(`  10 samples: ${picks.join(", ")}`);
}

// ---------- Part B: the real model at different temperatures ----------

line("TEMPERATURE - Part B (real API)");

const prompt =
  "Give ONE short, catchy name for a new car wash offer. Reply with the name only.";

for (const temperature of [0, 1.5]) {
  console.log(`\nTemperature ${temperature}:`);
  for (let i = 1; i <= 3; i++) {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: { temperature, maxOutputTokens: 30 },
    });
    console.log(`  run ${i}: ${(response.text ?? "").trim()}`);
    await pause();
  }
}

console.log(
  "\nWhat to notice: at 0 the answers are (nearly) identical; at 1.5 they vary.\n" +
    "Use low temperature for extraction, classification and code; higher for brainstorming and marketing text.\n" +
    "Note: Claude's latest models no longer accept temperature - there you steer consistency with the prompt."
);
