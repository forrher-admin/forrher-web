"use client";

import { useActionState } from "react";
import {
  joinWaitlistAction,
  type WaitlistState,
} from "@/app/actions/waitlist";

const initialState: WaitlistState = {};

type WaitlistFormProps = {
  productSlug: string;
  /** When set, skip the email field and join with this address. */
  accountEmail?: string | null;
};

export function WaitlistForm({
  productSlug,
  accountEmail = null,
}: WaitlistFormProps) {
  const [state, formAction, pending] = useActionState(
    joinWaitlistAction,
    initialState,
  );
  const signedInEmail = accountEmail?.trim() || null;

  if (state.success) {
    return (
      <p className="mt-5 text-base text-cream/90" role="status">
        {state.success}
      </p>
    );
  }

  return (
    <form action={formAction} className="mt-5 space-y-3">
      <input type="hidden" name="product_slug" value={productSlug} />
      {signedInEmail ? (
        <>
          <input type="hidden" name="email" value={signedInEmail} />
          <p className="text-base text-cream/90">
            Join as <span className="font-medium text-cream">{signedInEmail}</span>
          </p>
        </>
      ) : (
        <>
          <label
            htmlFor={`waitlist-${productSlug}`}
            className="block text-base"
          >
            Join the waitlist
          </label>
          <input
            id={`waitlist-${productSlug}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Your email"
            className="min-h-11 w-full rounded-xl border border-cream/30 bg-cream px-3 text-base text-text placeholder:text-muted"
          />
        </>
      )}
      {state.error ? (
        <p className="text-sm text-gold" role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="forrher-press inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-gold px-5 text-base text-mocha disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Joining…" : "Join waitlist"}
      </button>
    </form>
  );
}
