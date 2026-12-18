import Link from "next/link";
import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-8 w-8 text-mocha"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const features = [
  {
    href: "/today",
    title: "Today",
    description: "A gentle step-by-step for the day you are having.",
    icon: (
      <Icon>
        <circle cx="16" cy="16" r="5" />
        <path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.1 2.1M22.4 22.4l2.1 2.1M7.5 24.5l2.1-2.1M22.4 9.6l2.1-2.1" />
      </Icon>
    ),
  },
  {
    href: "/ask",
    title: "Ask ForrHer",
    description: "Private answers to questions. Coming soon.",
    icon: (
      <Icon>
        <path d="M6 7h20a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14l-6 5v-5H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
        <path d="M11 13h10M11 17h6" />
      </Icon>
    ),
  },
  {
    href: "/learn",
    title: "Learn",
    description: "Clear guides in plain language.",
    icon: (
      <Icon>
        <path d="M16 8c-3-2-7-2.500-11-2v18c4-.5 8 0 11 2 3-2 7-2.500 11-2V6c-4-.5-8 0-11 2Z" />
        <path d="M16 8v18" />
      </Icon>
    ),
  },
  {
    href: "/tools",
    title: "Tools",
    description: "Checklists and planners for real days.",
    icon: (
      <Icon>
        <rect x="5" y="10" width="22" height="15" rx="2" />
        <path d="M12 10V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M5 17h22" />
      </Icon>
    ),
  },
  {
    href: "/shop",
    title: "Shop",
    description: "Thoughtful essentials. Coming soon.",
    icon: (
      <Icon>
        <path d="M7 11h18l-1.200 15H8.200L7 11Z" />
        <path d="M12 14V9a4 4 0 0 1 8 0v5" />
      </Icon>
    ),
  },
  {
    href: "/spaces",
    title: "Spaces",
    description: "Places to gather, rest and feel supported.",
    icon: (
      <Icon>
        <circle cx="16" cy="11" r="3.500" />
        <circle cx="7" cy="13" r="2.500" />
        <circle cx="25" cy="13" r="2.500" />
        <path d="M9.500 25c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500M2.500 24c0-3 2-5 4.500-5M29.500 24c0-3-2-5-4.500-5" />
      </Icon>
    ),
  },
] as const;

export function FeatureCards() {
  return (
    <ul className="grid grid-cols-2 gap-2 rounded-[1.5rem] border border-border bg-cream p-3 shadow-[0_18px_40px_rgba(58,20,32,0.08)] sm:grid-cols-3 lg:grid-cols-6 lg:gap-0 lg:p-4">
      {features.map((feature) => (
        <li
          key={feature.href}
          className="lg:border-l lg:border-border lg:first:border-l-0"
        >
          <Link
            href={feature.href}
            className="forrher-press flex h-full flex-col items-center rounded-2xl px-3 py-4 text-center hover:bg-surface"
          >
            {feature.icon}
            <h2 className="mt-2 font-heading text-lg text-mocha">
              {feature.title}
            </h2>
            <p className="mt-1 text-base leading-snug text-muted">{feature.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
