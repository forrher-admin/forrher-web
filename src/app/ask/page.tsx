import Link from "next/link";
import { AskForrHerSearch } from "@/components/AskForrHerSearch";
import { ProfessionalNote } from "@/components/ProfessionalNote";
import { PageShell } from "@/components/ui/PageShell";
import { SoftPanel } from "@/components/ui/SoftPanel";
import { runAsk } from "@/lib/ask/run-ask";

export const instant = false;

export const metadata = {
  title: "Ask ForrHer",
  description: "AI-assisted search across ForrHer Today, Learn, Tools, and Shop.",
};

const typeLabels = {
  today: "Today",
  learn: "Learn",
  tool: "Tool",
  shop: "Shop",
} as const;

export default async function AskPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const result = query ? await runAsk(query) : null;

  return (
    <PageShell narrow>
      <p className="text-sm font-medium tracking-[0.14em] text-gold uppercase">
        Ask ForrHer
      </p>
      <h1 className="mt-2 font-heading text-3xl text-mocha sm:text-4xl">
        Find what would help today
      </h1>
      <p className="mt-3 text-base text-muted">
        Type in your own words. We match you to ForrHer Today, Learn, Tools, and
        Shop — never a diagnosis.
      </p>

      <div className="mt-8">
        <AskForrHerSearch initialQuery={query} />
      </div>

      {result ? (
        <div className="mt-10 space-y-6">
          <p className="text-sm text-muted">
            Showing matches for “{result.query}”
            {result.source === "gemini" ? " · AI-assisted" : " · guided match"}
          </p>

          <ul className="space-y-3">
            {result.destinations.map((destination) => (
              <li key={destination.id}>
                <Link
                  href={destination.href}
                  className="forrher-press block rounded-2xl border border-border bg-cream/50 p-5 hover:border-gold hover:bg-cream"
                >
                  <p className="text-sm font-medium text-gold">
                    {typeLabels[destination.type]}
                  </p>
                  <h2 className="mt-1 font-heading text-2xl text-mocha">
                    {destination.title}
                  </h2>
                  <p className="mt-2 text-base text-muted">
                    {destination.reason}
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <SoftPanel>
            <p className="text-base text-muted">{result.disclaimer}</p>
          </SoftPanel>
        </div>
      ) : (
        <p className="mt-8 text-base text-muted">
          Try something like “cramps at work” or “what to pack for travel”.
        </p>
      )}

      <div className="mt-12">
        <ProfessionalNote />
      </div>
    </PageShell>
  );
}
