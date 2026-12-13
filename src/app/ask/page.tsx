import { ProfessionalNote } from "@/components/ProfessionalNote";
import { PageShell } from "@/components/ui/PageShell";
import { SoftPanel } from "@/components/ui/SoftPanel";

export const metadata = {
  title: "Ask ForrHer",
  description:
    "Coming soon: a private, thoughtful way to get answers to questions women often feel uncomfortable asking.",
};

export default function AskPage() {
  return (
    <PageShell narrow>
      <p className="text-sm font-medium tracking-[0.14em] text-gold uppercase">
        Ask ForrHer · Coming soon
      </p>
      <h1 className="mt-2 font-heading text-3xl text-mocha sm:text-4xl">
        A private, thoughtful way to ask
      </h1>
      <p className="mt-3 text-base text-muted">
        We are building a private, thoughtful way to get answers to the
        questions women often feel uncomfortable asking.
      </p>

      <SoftPanel className="mt-8">
        <p className="text-base text-muted">
          Until then, Today, Tools, and Learn remain the calmest place to start.
          Ask ForrHer will open when it is ready, and it will never be a
          diagnosis.
        </p>
      </SoftPanel>

      <div className="mt-12">
        <ProfessionalNote />
      </div>
    </PageShell>
  );
}
