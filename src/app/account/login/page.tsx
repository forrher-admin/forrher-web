import Link from "next/link";
import { redirect } from "next/navigation";
import { signInAction } from "@/app/actions/auth";
import { AuthForm } from "@/components/auth/AuthForm";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { getCurrentUser } from "@/lib/auth";
import { safeNextPath } from "@/lib/site-url";

export const instant = false;

export const metadata = {
  title: "Sign in",
  description: "Sign in to your ForrHer account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next, "/account");
  const user = await getCurrentUser();
  if (user) redirect(next);

  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl text-mocha">Sign in</h1>
      <p className="mt-3 text-base text-muted">
        Welcome back. Your saved items stay private to your account.
      </p>
      {params.error === "google" ? (
        <p className="mt-4 text-base text-mocha" role="alert">
          Google sign-in is not available yet. You can use email and password,
          or try again shortly.
        </p>
      ) : null}
      {params.error === "confirm" ? (
        <p className="mt-4 text-base text-mocha" role="alert">
          That confirmation link could not be completed. Please sign in, or
          create the account again if needed.
        </p>
      ) : null}
      <div className="mt-8 space-y-4">
        <GoogleAuthButton label="Sign in with Google" next={next} />
        <p className="text-center text-sm text-muted">or use email</p>
        <AuthForm
          action={signInAction}
          submitLabel="Sign in"
          pendingLabel="Signing in…"
          next={next}
        />
      </div>
      <p className="mt-6 text-base text-muted">
        New here?{" "}
        <Link
          href={
            next === "/account"
              ? "/account/signup"
              : `/account/signup?next=${encodeURIComponent(next)}`
          }
          className="text-mocha underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
    </section>
  );
}
