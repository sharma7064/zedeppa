# ZEDEPPA!

Marketing site and store for ZEDEPPA! — hand-picked Himalayan apples from Shimla & Kinnaur, above 2,500 metres.

Built with Next.js (App Router), TypeScript, and Tailwind CSS v4. Checkout runs on Stripe Checkout.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in STRIPE_SECRET_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    page.tsx            Home — cinematic hero + "descent" section
    orchards/           Content page: the growing regions
    apples/             Content page: varieties, pulled from lib/products
    journey/            Content page: harvest-to-delivery timeline
    order/               Product grid, cart, Stripe checkout
      success/, cancel/  Post-checkout redirect pages
    api/checkout/        Creates a Stripe Checkout Session (server-side pricing)
    sitemap.ts, robots.ts
    icon.tsx, apple-icon.tsx   Generated favicon / touch icon
  components/            Nav, Footer, Hero, cart, and shared page primitives
  lib/
    products.ts           Product catalog (source of truth for pricing)
    stripe.ts              Server-side Stripe client
  types/cart.ts
public/images/            Static image assets (hero photo)
```

## Content & catalog

- Product copy, pricing, and variety descriptions live in `src/lib/products.ts` — update
  this file to change what's for sale; the `/apples` and `/order` pages both read from it.
- Page copy on `/orchards`, `/apples`, and `/journey` is placeholder brand copy written to
  match the tone of the original design concept — swap in the client's real facts, figures,
  and photography before launch.
- The hero photo at `public/images/hero-kinner-kailash.jpg` was pulled from the original
  design trial; replace it with a licensed/owned asset before shipping to production.

## Checkout

Checkout uses [Stripe Checkout](https://stripe.com/docs/payments/checkout) in redirect mode.
The `/api/checkout` route looks up prices from `lib/products.ts` server-side — the client
only ever sends product IDs and quantities, never prices, so cart totals can't be tampered
with from the browser.

To test payments locally, use a Stripe test secret key and Stripe's documented test card
numbers (e.g. `4242 4242 4242 4242`, any future expiry, any CVC).

## Scripts

```bash
npm run dev      # start the dev server
npm run build    # production build
npm run start    # run the production build locally
npm run lint     # eslint
```
