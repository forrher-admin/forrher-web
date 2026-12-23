import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** "dark" for light backgrounds, "light" for the olive footer */
  tone?: "dark" | "light";
};

/** Founder monogram mark, used as a small brand accent. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/mark.png"
      alt=""
      width={577}
      height={361}
      className={className}
      style={{ width: "auto", height: "1.5rem" }}
      aria-hidden="true"
    />
  );
}

export function Logo({ className = "", tone = "dark" }: LogoProps) {
  const plate =
    tone === "light" ? "rounded-2xl bg-cream px-3 py-2 shadow-sm" : "";
  const height = tone === "light" ? "5.25rem" : "3.75rem";

  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 shrink-0 items-center transition-opacity hover:opacity-80 ${plate} ${className}`}
      aria-label="ForrHer home"
    >
      <Image
        src="/brand/logo.png"
        alt=""
        width={577}
        height={412}
        className="w-auto"
        style={{ width: "auto", height }}
        priority
      />
    </Link>
  );
}
