import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import type { Article } from "@/lib/types";

export function isUnfinishedPlaceholderArticle(article: {
  source_label?: string | null;
  body_markdown?: string | null;
  summary?: string | null;
  title?: string | null;
}) {
  const haystack = [
    article.source_label,
    article.body_markdown,
    article.summary,
    article.title,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return (
    haystack.includes("placeholder") ||
    haystack.includes("replace with forrher-approved content")
  );
}

function onlyReviewedArticles(articles: Article[]) {
  return articles.filter((article) => !isUnfinishedPlaceholderArticle(article));
}

export async function listPublishedArticles(options?: {
  q?: string;
  category?: string;
}) {
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from("articles")
      .select("*")
      .eq("published", true)
      .order("updated_at", { ascending: false });

    const category = options?.category?.trim();
    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
      console.error("listPublishedArticles", error.message);
      return [] as Article[];
    }

    const articles = onlyReviewedArticles((data ?? []) as Article[]);
    const q = options?.q?.trim().toLowerCase();
    if (!q) return articles;

    return articles.filter((article) => {
      const haystack =
        `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return haystack.includes(q);
    });
  } catch (error) {
    console.error("listPublishedArticles", error);
    return [] as Article[];
  }
}

export async function listPublishedCategories() {
  const articles = await listPublishedArticles();
  return [...new Set(articles.map((article) => article.category))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export async function getPublishedArticleBySlug(slug: string) {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error) {
      console.error("getPublishedArticleBySlug", error.message);
      return null;
    }

    const article = data as Article | null;
    if (!article || isUnfinishedPlaceholderArticle(article)) return null;
    return article;
  } catch (error) {
    console.error("getPublishedArticleBySlug", error);
    return null;
  }
}

export async function listRelatedArticles(slugs: string[]) {
  if (!slugs.length) return [] as Article[];

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("articles")
      .select("id, slug, title, summary, category, published, source_label, body_markdown")
      .eq("published", true)
      .in("slug", slugs);

    if (error) {
      console.error("listRelatedArticles", error.message);
      return [] as Article[];
    }

    return onlyReviewedArticles((data ?? []) as Article[]);
  } catch (error) {
    console.error("listRelatedArticles", error);
    return [] as Article[];
  }
}

export async function listAllArticlesForAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("listAllArticlesForAdmin", error.message);
    return [] as Article[];
  }

  return (data ?? []) as Article[];
}

export async function getArticleById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getArticleById", error.message);
    return null;
  }

  return data as Article | null;
}
