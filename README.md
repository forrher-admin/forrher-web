# ForrHer

Women's health education and daily-support website. Calm, practical, non-diagnostic.

## Stack

- Next.js App Router + TypeScript (strict)
- Tailwind CSS
- Supabase (`@supabase/ssr`)
- zod validation
- react-markdown + rehype-sanitize (safe Learn rendering)
- Gemini free tier (Ask ForrHer, held as coming soon)
- Resend (Spaces enquiry email, optional; also used as custom SMTP for auth mail)
- Paystack payment links (held until checkout is ready)

## Setup

1. Copy `.env.example` to `.env.local` and fill in at least:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=https://forrher.com
```

2. In Supabase Dashboard → **SQL** → New query, run in order:

- `supabase/migrations/20260326_stage2_core.sql`
- `supabase/migrations/20260326_spaces_enquiries.sql`
- `supabase/migrations/20260326_orders.sql`
- `supabase/migrations/20261213_hide_placeholder_articles.sql`
- `supabase/migrations/20261213_shop_waitlist.sql`
- `supabase/migrations/20261218_saved_items_update.sql`

3. Auth settings:

- Authentication → URL configuration
  - Site URL: `https://forrher.com`
  - Redirect URLs: `https://forrher.com/auth/callback`, `https://www.forrher.com/auth/callback`, `http://localhost:3000/auth/callback`
- Authentication → Providers → Email enabled
- Authentication → Providers → Google enabled (needs Google OAuth client ID/secret)
- Authentication → Emails → SMTP: custom SMTP from the ForrHer domain (for example Resend with `ForrHer <hello@forrher.com>`)
- Paste `supabase/email-templates/confirm-signup.html` into the Confirm signup template so the link returns to ForrHer
- Google Cloud → APIs & Services → OAuth consent screen: set **App name** to `ForrHer`, add logo and `forrher.com` as an authorised domain. Google will still show the Supabase host (`….supabase.co`) on the consent screen until a custom Auth domain is set in Supabase (paid plan). That is Google/Supabase branding, not something the website can rename in code.
- Google sign-in does **not** send a ForrHer confirmation email — Google verifies the account. A ForrHer-branded email only goes out for **email/password** sign-up, via Resend SMTP + the Confirm signup template.

4. After you create your first account, promote an admin:

```sql
update public.profiles
set role = 'admin'
where email = 'your-email@example.com';
```

5. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Today**: guided situation flow; period-started begins with how you feel, then tools and a private day journal
- **Ask ForrHer**: coming soon
- **Tools**: JSON-driven framework with 4 launch tools
- **Shop**: catalogue labelled coming soon, with waitlist
- **Spaces**: informational page + enquiry form
- **Learn**: only reviewed articles are shown; unfinished placeholders stay hidden
- **Account**: email/password and Google sign-in, saved items, orders list, deletion request
- **Privacy**: interim privacy notice

## Scripts

- `npm run dev` — local development
- `npm run lint` — ESLint
- `npm run build` — production build
- `npm run start` — run production build

## Notes

- Never commit `.env.local` or any secret values.
- Keep the Supabase **service role** key server-only; it is not used in the browser app.
