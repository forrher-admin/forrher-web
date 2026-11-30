# ForrHer

Women's health education and daily-support website. Calm, practical, non-diagnostic.

## Stack

- Next.js App Router + TypeScript (strict)
- Tailwind CSS
- Supabase (`@supabase/ssr`)
- zod validation
- react-markdown + rehype-sanitize (safe Learn rendering)
- Gemini free tier (Ask ForrHer, optional)
- Resend (Spaces enquiry email, optional)
- Paystack payment links (optional until live URLs are set)

## Setup

1. Copy `.env.example` to `.env.local` and fill in at least:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Optional:

```
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.0-flash
PAYSTACK_LINK_PERIOD_PRIVATE_POUCH=
PAYSTACK_LINK_PERIOD_EVERYDAY_ORGANIZER=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
SPACES_NOTIFY_EMAIL=
```

2. In Supabase Dashboard → **SQL** → New query, run in order:

- `supabase/migrations/20260326_stage2_core.sql`
- `supabase/migrations/20260326_spaces_enquiries.sql`
- `supabase/migrations/20260326_orders.sql`

If a table is not run yet, related UI still degrades gracefully (success/log or empty state).

3. Supabase Auth settings (recommended for launch testing):
   - Authentication → Providers → Email enabled
   - For local testing you may disable “Confirm email” temporarily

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

Health check: [http://localhost:3000/api/health](http://localhost:3000/api/health) should return `{"ok":true}`.

## Features

- **Today**: guided situation flow with personalized Learn/Tool/Shop suggestions
- **Ask ForrHer**: `/ask` AI-assisted search (Gemini when `GEMINI_API_KEY` is set; keyword fallback otherwise) across Today, Learn, Tools, and Shop
- **Tools**: JSON-driven framework with 4 launch tools
- **Shop**: Private Pouch + Everyday Organizer; Paystack buy button when payment-link env vars are set; checkout notes in Account → Orders
- **Spaces**: informational page + enquiry form; optional Resend notify email
- **Learn**: searchable/filterable published articles + related links + admin editor
- **Account**: email/password auth, saved items, orders list, deletion request
- **Privacy**: interim privacy notice

## Paystack next step

Payment links open Paystack and record `checkout_started` for signed-in users. Full paid confirmation needs a Paystack webhook that updates `orders.status` to `paid` — not wired in this pass.

## Scripts

- `npm run dev` — local development
- `npm run lint` — ESLint
- `npm run build` — production build
- `npm run start` — run production build

## Notes

- Health copy in Today/Tools is interim until ForrHer-approved content is provided.
- Never commit `.env.local` or any secret values.
- Keep the Supabase **service role** key server-only; it is not used in the browser app.
