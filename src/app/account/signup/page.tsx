import Link from "next/link";
import { redirect } from "next/navigation";
import { signUpAction } from "@/app/actions/auth";
import { AuthForm } from "@/components/auth/AuthForm";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { getCurrentUser } from "@/lib/auth";
import { safeNextPath } from "@/lib/site-url";

export const instant = false;

export const metadata = {
  title: "Create account",
  description: "Create a ForrHer account to save helpful items.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next, "/account");
  const user = await getCurrentUser();
  if (user) redirect(next);

  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl text-mocha">Create account</h1>
      <p className="mt-3 text-base text-muted">
        Create an account with Google, or with email and password. We only
        collect what we need to support your account.
      </p>
      <div className="mt-8 space-y-4">
        <GoogleAuthButton label="Continue with Google" next={next} />
        <p className="text-center text-sm text-muted">or use email</p>
        <AuthForm
          action={signUpAction}
          submitLabel="Create account"
          pendingLabel="Creating…"
        />
      </div>
      <p className="mt-6 text-base text-muted">
        Already have an account?{" "}
        <Link
          href={
            next === "/account"
              ? "/account/login"
              : `/account/login?next=${encodeURIComponent(next)}`
          }
          className="text-mocha underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}
