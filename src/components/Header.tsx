"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Logo } from "@/components/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/today", label: "Today" },
  { href: "/ask", label: "Ask" },
  { href: "/learn", label: "Learn" },
  { href: "/tools", label: "Tools" },
  { href: "/shop", label: "Shop" },
  { href: "/spaces", label: "Spaces" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type HeaderProps = {
  isLoggedIn?: boolean;
};

export function Header({ isLoggedIn = false }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-mocha px-4 py-2 text-center text-sm text-on-primary">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>Welcome to ForrHer — your everyday space for women&apos;s wellness.</span>
          <Link
            href="/shop"
            className="inline-flex min-h-6 items-center underline underline-offset-4 hover:text-gold-light"
          >
            Join the shop waitlist
          </Link>
        </p>
      </div>
      <div className="border-b border-border/70 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-[4.75rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo className="relative z-10" />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`forrher-press inline-flex min-h-11 items-center rounded-full px-3 text-base transition-colors ${
                  active
                    ? "bg-olive text-on-primary"
                    : "text-muted hover:bg-cream-deep hover:text-text"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/learn"
            className="forrher-press hidden min-h-11 min-w-11 items-center justify-center rounded-full text-text hover:bg-cream-deep lg:inline-flex"
            aria-label="Search Learn articles"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4 4" />
            </svg>
          </Link>
          {isLoggedIn ? null : (
            <Link
              href="/account/signup"
              onClick={closeMenu}
              className="forrher-press hidden min-h-11 items-center justify-center rounded-full border border-mocha/40 bg-surface px-4 text-base whitespace-nowrap text-mocha hover:border-mocha xl:inline-flex"
            >
              Create account
            </Link>
          )}
          <Link
            href={isLoggedIn ? "/account" : "/account/login"}
            onClick={closeMenu}
            className="forrher-press inline-flex min-h-11 items-center justify-center rounded-full bg-mocha px-4 text-base whitespace-nowrap text-on-primary hover:bg-primary-hover"
          >
            {isLoggedIn ? "Account" : "Sign in"}
          </Link>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-5 bg-text transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-text transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-text transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>
      </div>

      {open ? (
        <nav
          id={menuId}
          className="border-t border-border bg-cream px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex min-h-11 items-center rounded-xl px-3 text-base ${
                      active
                        ? "bg-olive text-on-primary"
                        : "text-text hover:bg-cream-deep"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            {isLoggedIn ? null : (
              <li>
                <Link
                  href="/account/signup"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base text-text hover:bg-cream-deep"
                >
                  Create account
                </Link>
              </li>
            )}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
