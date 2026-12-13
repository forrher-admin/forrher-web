import Link from "next/link";

export function AskForrHerSearch() {
  return (
    <Link
      href="/ask"
      className="forrher-press block rounded-xl border border-border bg-surface px-4 py-3.5 hover:border-gold hover:bg-cream"
    >
      <p className="text-sm font-medium tracking-[0.12em] text-gold uppercase">
        Ask ForrHer · Coming soon
      </p>
      <p className="mt-1 text-base text-text">
        A private, thoughtful way to get answers to the questions women often
        feel uncomfortable asking.
      </p>
    </Link>
  );
}
