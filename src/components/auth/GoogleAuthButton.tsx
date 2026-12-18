import { signInWithGoogleAction } from "@/app/actions/auth";

export function GoogleAuthButton({
  label,
  next = "/account",
}: {
  label: string;
  next?: string;
}) {
  return (
    <form action={signInWithGoogleAction}>
      <input type="hidden" name="next" value={next} />
      <button
        type="submit"
        className="forrher-press inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border bg-surface px-4 text-base text-text hover:bg-cream"
      >
        {label}
      </button>
    </form>
  );
}
