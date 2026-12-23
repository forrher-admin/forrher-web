import Link from "next/link";
import { Logo } from "@/components/Logo";

const footerLinks = [
  { href: "/today", label: "Today" },
  { href: "/ask", label: "Ask" },
  { href: "/learn", label: "Learn" },
  { href: "/tools", label: "Tools" },
  { href: "/shop", label: "Shop" },
  { href: "/spaces", label: "Spaces" },
  { href: "/account", label: "Account" },
  { href: "/privacy", label: "Privacy" },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto bg-olive text-on-primary">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <Logo tone="light" />
            <p className="mt-3 text-sm font-medium tracking-[0.18em] text-gold-light uppercase">
              Learn · Care · Thrive
            </p>
            <p className="mt-5 text-base text-on-primary/85">
              Calm, practical support for everyday women&apos;s health
              questions.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:grid-cols-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-base text-on-primary/85 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-on-primary/20 pt-6 text-sm text-on-primary/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            ForrHer shares general information and is not a substitute for
            professional medical advice.{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-gold-light"
            >
              Privacy
            </Link>
          </p>
          <p className="font-heading text-base text-on-primary">
            Make everyday easier.
          </p>
        </div>
      </div>
    </footer>
  );
}
