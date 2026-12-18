"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { saveItemAction } from "@/app/actions/saved-items";

type SaveItemButtonProps = {
  isLoggedIn: boolean;
  item: {
    item_type: "article" | "tool" | "today";
    item_key: string;
    title: string;
    href: string;
  };
};

export function SaveItemButton({ isLoggedIn, item }: SaveItemButtonProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!isLoggedIn) {
    const loginHref = `/account/login?next=${encodeURIComponent(item.href)}`;
    return (
      <Link
        href={loginHref}
        className="forrher-press inline-flex min-h-11 items-center justify-center rounded-xl bg-mocha px-4 text-base text-on-primary hover:bg-primary-hover"
      >
        Sign in to save
      </Link>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        disabled={pending || ok}
        onClick={() => {
          startTransition(async () => {
            const result = await saveItemAction(item);
            setOk(result.ok);
            setMessage(result.message);
          });
        }}
        className="forrher-press inline-flex min-h-11 items-center justify-center rounded-xl bg-mocha px-4 text-base text-on-primary hover:bg-primary-hover disabled:opacity-60"
      >
        {pending ? "Saving…" : ok ? "Saved" : "Save for later"}
      </button>
      {message ? (
        <p
          className={`text-sm ${ok ? "text-mocha" : "text-muted"}`}
          role={ok ? "status" : "alert"}
        >
          {message}
          {ok ? (
            <>
              {" "}
              <Link
                href="/account/saved"
                className="underline underline-offset-2"
              >
                View saved items
              </Link>
            </>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
