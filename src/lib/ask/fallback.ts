import type { CatalogItem } from "@/lib/ask/catalog";
import type { AskDestination } from "@/lib/ask/types";
import { routeQueryToSituation } from "@/lib/today/route-query";

function scoreItem(query: string, item: CatalogItem) {
  const haystack = `${item.title} ${item.summary}`.toLowerCase();
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);

  let score = 0;
  for (const token of tokens) {
    if (haystack.includes(token)) score += token.length;
  }
  return score;
}

export function fallbackAskDestinations(
  query: string,
  catalog: CatalogItem[],
): AskDestination[] {
  const destinations: AskDestination[] = [];
  const situation = routeQueryToSituation(query);

  if (situation) {
    const today = catalog.find((item) => item.id === `today:${situation}`);
    if (today) {
      destinations.push({
        id: today.id,
        type: today.type,
        title: today.title,
        href: today.href,
        reason: "Matched words related to this Today situation.",
      });
    }
  }

  const scored = catalog
    .map((item) => ({ item, score: scoreItem(query, item) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  for (const entry of scored) {
    if (destinations.some((d) => d.id === entry.item.id)) continue;
    destinations.push({
      id: entry.item.id,
      type: entry.item.type,
      title: entry.item.title,
      href: entry.item.href,
      reason: "Matched words in ForrHer content.",
    });
    if (destinations.length >= 6) break;
  }

  if (destinations.length === 0) {
    destinations.push(
      {
        id: "today:something-feels-different",
        type: "today",
        title: "Today: Something feels different",
        href: "/today?situation=something-feels-different",
        reason: "A calm starting point when you are not sure what you need.",
      },
      {
        id: "tools:hub",
        type: "tool",
        title: "Browse ForrHer Tools",
        href: "/tools",
        reason: "Practical checklists and plans you can finish on your phone.",
      },
      {
        id: "learn:hub",
        type: "learn",
        title: "Browse Learn",
        href: "/learn",
        reason: "Short articles in plain language.",
      },
    );
  }

  return destinations.slice(0, 6);
}
