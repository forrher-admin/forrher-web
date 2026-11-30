import { listPublishedArticles } from "@/lib/articles";
import { situations } from "@/lib/situations";
import { listTools } from "@/content/tools/definitions";
import { shopProducts } from "@/content/shop/products";
import type { AskDestination } from "@/lib/ask/types";

export type CatalogItem = {
  id: string;
  type: AskDestination["type"];
  title: string;
  summary: string;
  href: string;
};

export async function buildAskCatalog(): Promise<CatalogItem[]> {
  const articles = await listPublishedArticles();
  const tools = listTools();

  const todayItems: CatalogItem[] = situations.map((situation) => ({
    id: `today:${situation.slug}`,
    type: "today",
    title: `Today: ${situation.label}`,
    summary: `Guided support for when today feels like “${situation.label}”.`,
    href: `/today?situation=${situation.slug}`,
  }));

  const learnItems: CatalogItem[] = articles.map((article) => ({
    id: `learn:${article.slug}`,
    type: "learn",
    title: article.title,
    summary: `${article.category}. ${article.summary}`,
    href: `/learn/${article.slug}`,
  }));

  const toolItems: CatalogItem[] = tools.map((tool) => ({
    id: `tool:${tool.slug}`,
    type: "tool",
    title: tool.title,
    summary: tool.summary,
    href: `/tools/${tool.slug}`,
  }));

  const shopItems: CatalogItem[] = shopProducts.map((product) => ({
    id: `shop:${product.slug}`,
    type: "shop",
    title: product.name,
    summary: product.summary,
    href: `/shop/${product.slug}`,
  }));

  return [...todayItems, ...learnItems, ...toolItems, ...shopItems];
}
