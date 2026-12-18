import Image from "next/image";
import Link from "next/link";
import { FeatureCards } from "@/components/FeatureCards";
import { LogoMark } from "@/components/Logo";
import { ProfessionalNote } from "@/components/ProfessionalNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shopProducts } from "@/content/shop/products";

const popularTopics = [
  { href: "/today?situation=period-started", label: "My period" },
  { href: "/today?situation=something-feels-different", label: "Body changes" },
  { href: "/learn", label: "Self-care" },
  { href: "/today?situation=travelling", label: "Travel kit" },
  { href: "/learn", label: "Wellness" },
] as const;

const trustPoints = [
  {
    title: "Careful, non-diagnostic information",
    icon: (
      <path d="M16 4 6 8v8c0 6 4 10 10 12 6-2 10-6 10-12V8L16 4Zm-4 12 3 3 5-6" />
    ),
  },
  {
    title: "A warm, judgment-free tone",
    icon: (
      <path d="M16 27C6 20 5 14 5 11a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 3-1 9-11 16Z" />
    ),
  },
  {
    title: "Made for phones and real life",
    icon: (
      <>
        <rect x="9" y="3" width="14" height="26" rx="3" />
        <path d="M14 25h4" />
      </>
    ),
  },
  {
    title: "Private and respectful by design",
    icon: (
      <>
        <rect x="6" y="14" width="20" height="14" rx="2" />
        <path d="M10 14V10a6 6 0 0 1 12 0v4" />
      </>
    ),
  },
] as const;

export default function HomePage() {
  const [first, second] = shopProducts;

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-cream via-background to-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-sage/70 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-20 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-16 lg:pb-24">
          <div className="relative z-10">
            <h1 className="forrher-fade-up font-heading text-[2.75rem] leading-[1.02] text-mocha sm:text-6xl lg:text-[4.25rem]">
              What would make today{" "}
              <em className="font-heading italic">easier?</em>
            </h1>
            <svg
              viewBox="0 0 240 12"
              aria-hidden="true"
              className="forrher-fade-up-delay mt-3 h-3 w-48 text-mocha"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M2 8c40-6 110-8 236-2" />
            </svg>
            <p className="forrher-fade-up-delay mt-6 max-w-md text-lg text-text/85">
              Calm guidance, practical tools and a place to start — because you
              deserve to feel informed, confident and cared for.
            </p>

            <div className="forrher-fade-up-delay-2 mt-7 max-w-xl">
              <Link
                href="/ask"
                className="forrher-press flex min-h-14 items-center gap-3 rounded-full border border-border bg-surface py-2 pr-2 pl-5 shadow-[0_10px_30px_rgba(58,20,32,0.08)] hover:border-gold"
              >
                <LogoMark className="h-4 w-6 shrink-0 text-gold" />
                <span className="flex-1 text-base text-muted">
                  Ask ForrHer anything
                  <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-sm text-mocha">
                    Coming soon
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-mocha text-on-primary"
                >
                  &rarr;
                </span>
              </Link>

              <div className="mt-5">
                <h2 className="text-base font-medium text-mocha">
                  Popular topics
                </h2>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {popularTopics.map((topic) => (
                    <li key={topic.label}>
                      <Link
                        href={topic.href}
                        className="forrher-press inline-flex min-h-11 items-center rounded-full border border-gold-light/70 bg-surface/70 px-4 text-base text-text hover:border-gold hover:bg-surface"
                      >
                        {topic.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="forrher-fade-up-delay relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-4 right-4 left-8 bottom-6 rounded-t-[999px] rounded-b-[2rem] bg-olive-soft/60"
            />
            {/* PLACEHOLDER: replace with final ForrHer photography */}
            <div className="relative aspect-[505/392] overflow-hidden rounded-[2rem] shadow-[0_24px_50px_rgba(58,20,32,0.18)]">
              <Image
                src="/home/hero-portrait.jpg"
                alt="A woman resting her cheek on her hand, wrapped in a deep burgundy shawl, smiling softly"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 92vw, 46vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-12 sm:-mt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <FeatureCards />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Link
              href="/shop"
              className="forrher-press group grid h-full overflow-hidden rounded-[1.5rem] bg-mocha text-on-primary sm:grid-cols-2"
            >
              <div className="relative aspect-[4/3] bg-cream-deep sm:aspect-auto sm:min-h-[16rem]">
                <Image
                  src={first?.image ?? "/shop/period-private-pouch-hero.jpg"}
                  alt={first?.imageAlt ?? "ForrHer shop"}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 92vw, 25vw"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-7">
                <p className="text-sm font-medium tracking-[0.14em] text-gold-light uppercase">
                  Coming soon
                </p>
                <h2 className="mt-2 font-heading text-3xl text-on-primary">
                  {first?.name ?? "ForrHer Private Pouch"}
                </h2>
                <p className="mt-3 text-base text-on-primary/85">
                  Carry your essentials with confidence.
                </p>
                <span className="mt-5 inline-flex min-h-11 w-fit items-center rounded-full bg-background px-5 text-base text-mocha">
                  Join the waitlist &rarr;
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal>
            <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-accent-soft p-7 sm:p-9">
              <svg
                viewBox="0 0 120 160"
                aria-hidden="true"
                className="absolute -right-2 -bottom-4 h-44 w-36 text-olive/70"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M60 158C60 110 70 60 100 8" />
                <path d="M62 120c-18-4-30-16-34-32 18 0 30 12 34 32Zm6-30c16-6 24-18 26-34-16 4-26 16-26 34Zm-4-38c-14-6-20-18-20-32 14 4 20 16 20 32Z" />
              </svg>
              <div className="relative max-w-sm">
                <p className="text-sm font-medium tracking-[0.14em] text-gold uppercase">
                  Your wellness. Our priority.
                </p>
                <h2 className="mt-3 font-heading text-3xl text-mocha sm:text-4xl">
                  A safe, supportive space for{" "}
                  <em className="italic">every woman.</em>
                </h2>
                <p className="mt-4 text-base text-text/85">
                  From periods and hygiene to everyday body changes — ForrHer is
                  here to make ordinary days a little easier.
                </p>
                <Link
                  href="/today"
                  className="forrher-press mt-6 inline-flex min-h-11 items-center rounded-full bg-mocha px-6 text-base text-on-primary hover:bg-primary-hover"
                >
                  Explore ForrHer &rarr;
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {trustPoints.map((point) => (
            <li
              key={point.title}
              className="flex items-center gap-3 px-3 py-3 lg:border-l lg:border-border lg:first:border-l-0"
            >
              <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="h-8 w-8 shrink-0 text-mocha"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {point.icon}
              </svg>
              <span className="text-base text-text">{point.title}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-cream/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Shop"
                title="Starter products"
                description="Two pieces made to feel calm in the hand. Both are coming soon — join the waitlist from the product page."
              />
              <Link
                href="/shop"
                className="inline-flex min-h-11 items-center text-base text-mocha underline underline-offset-4"
              >
                View shop
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 space-y-8">
            {first ? (
              <Reveal>
                <Link
                  href={`/shop/${first.slug}`}
                  className="forrher-press group grid overflow-hidden rounded-[1.5rem] border border-border bg-surface lg:grid-cols-[1.05fr_0.95fr]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-cream lg:aspect-auto lg:min-h-[26rem]">
                    <Image
                      src={first.image}
                      alt={first.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <p className="text-sm font-medium tracking-[0.14em] text-gold uppercase">
                      {first.tagline}
                    </p>
                    <h3 className="mt-3 font-heading text-3xl text-mocha sm:text-4xl">
                      {first.name}
                    </h3>
                    <p className="mt-4 text-base text-muted sm:text-lg">
                      {first.summary}
                    </p>
                    <p className="mt-5 font-heading text-xl text-mocha">
                      {first.promise}
                    </p>
                    <span className="mt-6 inline-flex min-h-11 items-center text-base text-mocha underline underline-offset-4">
                      View product
                    </span>
                  </div>
                </Link>
              </Reveal>
            ) : null}

            {second ? (
              <Reveal>
                <Link
                  href={`/shop/${second.slug}`}
                  className="forrher-press group grid overflow-hidden rounded-[1.5rem] border border-border bg-surface lg:grid-cols-[0.95fr_1.05fr]"
                >
                  <div className="order-2 flex flex-col justify-center p-6 sm:p-8 lg:order-1 lg:p-10">
                    <p className="text-sm font-medium tracking-[0.14em] text-gold uppercase">
                      {second.tagline}
                    </p>
                    <h3 className="mt-3 font-heading text-3xl text-mocha sm:text-4xl">
                      {second.name}
                    </h3>
                    <p className="mt-4 text-base text-muted sm:text-lg">
                      {second.summary}
                    </p>
                    <p className="mt-5 font-heading text-xl text-mocha">
                      {second.promise}
                    </p>
                    <span className="mt-6 inline-flex min-h-11 items-center text-base text-mocha underline underline-offset-4">
                      View product
                    </span>
                  </div>
                  <div className="relative order-1 aspect-[4/5] overflow-hidden bg-cream-deep lg:order-2 lg:aspect-auto lg:min-h-[26rem]">
                    <Image
                      src={second.image}
                      alt={second.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </Link>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <ProfessionalNote />
        </Reveal>
      </section>
    </div>
  );
}
