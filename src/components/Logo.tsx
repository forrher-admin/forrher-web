import Link from "next/link";

type LogoProps = {
  className?: string;
  /** "dark" for light backgrounds, "light" for the olive footer */
  tone?: "dark" | "light";
  showTagline?: boolean;
};

/** Interim leaf mark — replace with the final ForrHer logo when supplied. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M20 22C20 14 20 9 20 3c-4 3-6 7-6 11 0 4 2.6 7 6 8Z" />
      <path d="M18.6 21C13 21 8.5 17.6 7 11c5-.2 9.3 2.7 11.6 10Z" opacity="0.85" />
      <path d="M21.4 21C27 21 31.5 17.6 33 11c-5-.2-9.3 2.7-11.6 10Z" opacity="0.85" />
    </svg>
  );
}

export function Logo({
  className = "",
  tone = "dark",
  showTagline = true,
}: LogoProps) {
  const color = tone === "light" ? "text-on-primary" : "text-mocha";
  const tagColor = tone === "light" ? "text-gold-light" : "text-gold";

  return (
    <Link
      href="/"
      className={`inline-flex flex-col items-start leading-none transition-opacity hover:opacity-80 ${color} ${className}`}
      aria-label="ForrHer home"
    >
      <span className="flex flex-col items-center">
        <LogoMark
          className={`mb-0.5 h-4 w-6 ${tone === "light" ? "text-gold-light" : "text-olive"}`}
        />
        <span className="font-heading text-[1.9rem] leading-none tracking-[-0.03em]">
          ForrHer
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[0.6rem] whitespace-nowrap font-medium tracking-[0.3em] uppercase ${tagColor}`}
          >
            Learn · Care · Thrive
          </span>
        ) : null}
      </span>
    </Link>
  );
}
