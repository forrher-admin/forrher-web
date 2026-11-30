import type { CatalogItem } from "@/lib/ask/catalog";
import type { AskDestination } from "@/lib/ask/types";

type GeminiMatch = {
  id: string;
  reason: string;
};

function extractJsonArray(text: string): GeminiMatch[] {
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start === -1 || end === -1 || end <= start) return [];

  try {
    const parsed = JSON.parse(text.slice(start, end + 1)) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((row) => {
        if (!row || typeof row !== "object") return null;
        const record = row as Record<string, unknown>;
        const id = typeof record.id === "string" ? record.id : "";
        const reason =
          typeof record.reason === "string"
            ? record.reason
            : "Related ForrHer content.";
        if (!id) return null;
        return { id, reason };
      })
      .filter((row): row is GeminiMatch => Boolean(row));
  } catch {
    return [];
  }
}

export async function matchWithGemini(
  query: string,
  catalog: CatalogItem[],
): Promise<AskDestination[] | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const catalogLines = catalog
    .map(
      (item) =>
        `- id=${item.id} | type=${item.type} | title=${item.title} | summary=${item.summary}`,
    )
    .join("\n");

  const prompt = `You help women find ForrHer content. ForrHer is non-diagnostic.
Match the user's words ONLY to items in the catalog. Never invent medical advice, dosages, diagnoses, or new pages.
Return ONLY a JSON array (max 6 objects) like: [{"id":"today:cramps","reason":"short calm reason"}]
Use exact catalog ids. Prefer Today for immediate day needs, Tools for checklists/plans, Learn for reading, Shop for products.

User query: ${query}

Catalog:
${catalogLines}`;

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!response.ok) {
      console.error("[ask gemini]", response.status, await response.text());
      return null;
    }

    const payload = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text =
      payload.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("\n") ?? "";

    const matches = extractJsonArray(text);
    if (!matches.length) return null;

    const byId = new Map(catalog.map((item) => [item.id, item]));
    const destinations: AskDestination[] = [];

    for (const match of matches) {
      const item = byId.get(match.id);
      if (!item) continue;
      if (destinations.some((d) => d.id === item.id)) continue;
      destinations.push({
        id: item.id,
        type: item.type,
        title: item.title,
        href: item.href,
        reason: match.reason.slice(0, 160),
      });
      if (destinations.length >= 6) break;
    }

    return destinations.length > 0 ? destinations : null;
  } catch (error) {
    console.error("[ask gemini]", error);
    return null;
  }
}
