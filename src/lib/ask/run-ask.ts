import { buildAskCatalog } from "@/lib/ask/catalog";
import { fallbackAskDestinations } from "@/lib/ask/fallback";
import { matchWithGemini } from "@/lib/ask/gemini";
import type { AskResult } from "@/lib/ask/types";

const DISCLAIMER =
  "Ask ForrHer is AI-assisted search over ForrHer content. It is not a diagnosis or medical advice. When something feels urgent or unusual for you, speak with a qualified health professional.";

export async function runAsk(queryInput: string): Promise<AskResult> {
  const query = queryInput.trim().slice(0, 240);
  const catalog = await buildAskCatalog();

  if (!query) {
    return {
      query: "",
      destinations: fallbackAskDestinations("help", catalog),
      source: "fallback",
      disclaimer: DISCLAIMER,
    };
  }

  const gemini = await matchWithGemini(query, catalog);
  if (gemini?.length) {
    return {
      query,
      destinations: gemini,
      source: "gemini",
      disclaimer: DISCLAIMER,
    };
  }

  return {
    query,
    destinations: fallbackAskDestinations(query, catalog),
    source: "fallback",
    disclaimer: DISCLAIMER,
  };
}
