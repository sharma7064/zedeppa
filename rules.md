# ZEDEPPA! — Project Rules & Conventions

Notes for whoever (human or AI) extends this codebase next. For setup/run instructions see `README.md`; this file is about how the code is organized and what not to break.

## Stack

- Next.js 16, App Router, TypeScript (strict), Tailwind CSS v4 (CSS-based `@theme`, no `tailwind.config.*` file)
- Stripe Checkout (redirect mode) for payments
- No database — the product catalog is a static file, the cart lives in browser `localStorage`

## Sources of truth (don't duplicate these elsewhere)

- **Pricing & catalog** — `src/lib/products.ts` is the only place a price is ever defined. `/apples` and `/order` both render from it. Never hardcode a price string in a component; add/edit a `Product` entry instead.
- **Checkout security** — `src/app/api/checkout/route.ts` re-looks-up every price server-side by product `id`. It never trusts a price sent from the client. Any new checkout/payment path must follow the same pattern — client sends `{id, quantity}` only.
- **Design tokens** — colors and fonts are CSS custom properties + a Tailwind `@theme inline` block in `src/app/globals.css` (`--color-ink`, `--color-gold`, `--font-display`, etc.), fed by `next/font` variables set in `layout.tsx`. Use the generated Tailwind utilities (`bg-ink`, `text-gold-deep`, `font-display`, `font-arabic`...) in components — don't hardcode hex values. A rebrand or palette tweak should only ever touch `globals.css`.

## Conventions

- Server components by default. `"use client"` only where hooks/interactivity require it — currently: `Nav`, `Hero`, `CartProvider`, `OrderClient`, `ClearCartOnMount`.
- Reuse the shared page primitives instead of rewriting the pattern inline on a new page:
  - `PageIntro` — dark banner + kicker + title + lede at the top of every inner page
  - `Kicker` — the small gold-rule label used above headings
  - `FactCard` — the "big number + label + copy" stat block
  - `MountainBand` — the closing SVG ridge graphic
- The hero's cinematic effects (Ken Burns pan, parallax, snow canvas, carved wordmark reveal) are hand-rolled in `Hero.module.css` / `Hero.tsx`, deliberately outside Tailwind — keep hero-only styling there rather than leaking it into `globals.css`.
- Every route under `src/app/*/page.tsx` exports its own `metadata` (title + description). Follow that pattern for new pages so `/sitemap.xml` and SEO stay correct.
- Cart state (`CartProvider`) hydrates from `localStorage` after mount, not during SSR — this is intentional (no `window` on the server), don't "fix" it into a `useState` initializer or you'll get a hydration mismatch.

## Known placeholders — resolve before a real launch

- `public/images/hero-kinner-kailash.jpg` was pulled from the original design-trial CDN link. Replace with a licensed/owned photo.
- Copy on `/orchards`, `/apples`, `/journey` is placeholder brand voice written to match tone, not verified facts about the actual business. Swap in the client's real numbers/story.
- `STRIPE_SECRET_KEY` is not yet set (see `.env.example`) — checkout is wired but untested end-to-end.

## Before committing

- `npm run lint && npx tsc --noEmit && npm run build` should all pass clean.
- If you touched anything visual, load it in an actual browser. This is a design-forward site — don't trust a passing build to mean it looks right.

## Git

- Only commit when explicitly asked. Keep commits scoped to one logical change, don't bundle unrelated work.
