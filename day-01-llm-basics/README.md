# Day 1 – How LLMs work: tokens, context window, temperature, cost

Hands-on scripts for the four basic ideas behind every LLM app, using the **free Gemini API** from Node.js + TypeScript.

| Script | Concept | What you'll see |
|---|---|---|
| `npm run tokens` | Tokens | How many tokens English, Tamil, code and IDs use |
| `npm run context` | Context window | Input tokens growing every turn; old turns trimmed when over budget |
| `npm run temperature` | Temperature | Simulated sampling, then the real model at temperature 0 vs 1.5 |
| `npm run cost` | Cost per token | What each call would cost on the paid tier, and a monthly estimate |

## Setup

```bash
npm install
cp .env.example .env      # then paste your Gemini key into .env
npm run tokens
```

Get a free key at aistudio.google.com → API Keys. The free tier allows only a few requests per minute, so the scripts pause between calls. Run them one at a time.

> Free-tier prompts may be used by Google to improve its models. Never send company or client data.

## What I learned (fill this in)

- **Tokens:**
- **Context window:**
- **Temperature:**
- **Cost:**
- **What surprised me:**

## Exercises

1. Add a sample in your own language to `1-tokens.ts`. Is it more tokens per word than English?
2. In `2-context-window.ts`, raise `DEMO_BUDGET_TOKENS` to 5000. Does the model now answer the last question correctly?
3. In `3-temperature.ts`, add temperature 2.0 to Part B. Do the names get stranger?
4. In `4-cost.ts`, change `messagesPerDay` to 5,000. What would the monthly bill be?
