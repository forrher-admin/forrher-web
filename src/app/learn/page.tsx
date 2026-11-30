import Link from "next/link";
import { ProfessionalNote } from "@/components/ProfessionalNote";
import { PageShell } from "@/components/ui/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SoftPanel } from "@/components/ui/SoftPanel";
import {
  listPublishedArticles,
  listPublishedCategories,
} from "@/lib/articles";

export const instant = false;

export const metadata = {
  title: "Learn",
  description: "Clear women's health articles in plain language.",
};

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const category = params.category?.trim() ?? "";
  const [articles, categories] = await Promise.all([
    listPublishedArticles({ q, category }),
    listPublishedCategories(),
  ]);

  return (
    <PageShell narrow>
      <SectionHeading
        eyebrow="Learn"
        title="Calm reading in plain language"
        description="Short articles with general information — not personal medical advice."
      />

      <form
        action="/learn"
        method="get"
        className="mt-8 space-y-4"
        role="search"
        aria-label="Search Learn"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="learn-q" className="sr-only">
            Search articles
          </label>
          <input
            id="learn-q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search articles…"
            className="forrher-input"
          />
          {category ? <input type="hidden" name="category" value={category} /> : null}
          <button
            type="submit"
            className="forrher-press inline-flex min-h-11 items-center justify-center rounded-xl bg-mocha px-5 text-base text-on-primary hover:bg-primary-hover"
          >
            Search
          </button>
        </div>

        {categories.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Categories">
            <li>
              <Link
                href={q ? `/learn?q=${encodeURIComponent(q)}` : "/learn"}
                className={`forrher-press inline-flex min-h-11 items-center rounded-full border px-3.5 text-base ${
                  !category
                    ? "border-mocha bg-mocha text-on-primary"
                    : "border-border bg-surface text-text hover:border-gold hover:bg-cream"
                }`}
              >
                All
              </Link>
            </li>
            {categories.map((item) => {
              const href = q
                ? `/learn?q=${encodeURIComponent(q)}&category=${encodeURIComponent(item)}`
                : `/learn?category=${encodeURIComponent(item)}`;
              const active = category === item;
              return (
                <li key={item}>
                  <Link
                    href={href}
                    className={`forrher-press inline-flex min-h-11 items-center rounded-full border px-3.5 text-base ${
                      active
                        ? "border-mocha bg-mocha text-on-primary"
                        : "border-border bg-surface text-text hover:border-gold hover:bg-cream"
                    }`}
                  >
                    {item}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : null}
      </form>

      {articles.length === 0 ? (
        <SoftPanel className="mt-10">
          <p className="text-base text-muted">
            {q || category
              ? "No articles matched that search. Try another word or clear the category."
              : "Articles will appear here once the database is set up and content is published. If you are the site owner, run the Stage 2 SQL migration in Supabase."}
          </p>
        </SoftPanel>
      ) : (
        <ul className="mt-10 space-y-4">
          {articles.map((article) => (
            <li key={article.id}>
              <Link
                href={`/learn/${article.slug}`}
                className="forrher-press block rounded-2xl border border-border bg-cream/50 p-5 hover:border-gold hover:bg-cream"
              >
                <p className="text-sm font-medium text-gold">{article.category}</p>
                <h2 className="mt-1 font-heading text-2xl text-mocha">
                  {article.title}
                </h2>
                <p className="mt-2 text-base text-muted">{article.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12">
        <ProfessionalNote />
      </div>
    </PageShell>
  );
}
