const CANONICAL_SITE_URL = "https://forrher.com";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (process.env.VERCEL_ENV === "production") {
    return CANONICAL_SITE_URL;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

/** Only allow same-site relative paths for post-auth redirects. */
export function safeNextPath(value: string | null | undefined, fallback = "/account") {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }
  return value;
}

export function getAuthCallbackUrl(next = "/account") {
  const safeNext = safeNextPath(next);
  return `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(safeNext)}`;
}
