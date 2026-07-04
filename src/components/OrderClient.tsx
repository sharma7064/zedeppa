"use client";

import { useState } from "react";
import { products, formatPrice, type Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="flex flex-col border border-navy/15 p-7">
      <span
        className="mb-4 inline-block h-1.5 w-12 rounded-full"
        style={{ background: product.accent }}
        aria-hidden="true"
      />
      <span className="text-[11px] uppercase tracking-[0.3em] text-gold-deep">
        {product.origin} · {product.altitude}
      </span>
      <h3 className="mt-2 font-display text-2xl text-navy">{product.name}</h3>
      <p className="mt-3 flex-1 text-sm font-light leading-[1.75] text-[#4A5872]">
        {product.description}
      </p>
      <div className="mt-6 flex items-center justify-between">
        <div>
          <div className="font-display text-xl text-navy">{formatPrice(product.priceCents)}</div>
          <div className="text-xs uppercase tracking-[0.2em] text-[#8A93A8]">{product.weight}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            addItem(product);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1400);
          }}
          className="border border-navy px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-navy transition-colors hover:bg-navy hover:text-paper"
        >
          {added ? "Added" : "Add to Carton"}
        </button>
      </div>
    </div>
  );
}

function CartPanel() {
  const { items, setQuantity, removeItem, subtotalCents } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkout = async () => {
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({ id: item.id, quantity: item.quantity })),
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Unable to start checkout");
      }
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  };

  return (
    <div className="sticky top-28 border border-navy/15 bg-white/40 p-7">
      <h2 className="font-display text-xl text-navy">Your Carton</h2>

      {items.length === 0 ? (
        <p className="mt-4 text-sm font-light text-[#8A93A8]">
          Nothing here yet — add a carton to begin.
        </p>
      ) : (
        <ul className="mt-5 flex flex-col gap-5">
          {items.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm text-navy">{item.name}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8A93A8]">
                  {formatPrice(item.priceCents)} each
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="h-6 w-6 border border-navy/30 text-navy"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm text-navy">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    className="h-6 w-6 border border-navy/30 text-navy"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-sm text-navy">
                  {formatPrice(item.priceCents * item.quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="text-xs uppercase tracking-[0.2em] text-[#8A93A8] underline-offset-2 hover:underline"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-navy/15 pt-5">
        <span className="text-xs uppercase tracking-[0.24em] text-navy">Subtotal</span>
        <span className="font-display text-xl text-navy">{formatPrice(subtotalCents)}</span>
      </div>

      {error && <p className="mt-3 text-xs text-apple">{error}</p>}

      <button
        type="button"
        disabled={items.length === 0 || submitting}
        onClick={checkout}
        className="mt-5 w-full bg-navy py-4 text-[11px] uppercase tracking-[0.28em] text-paper transition-colors hover:bg-[#26395F] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {submitting ? "Redirecting…" : "Checkout"}
      </button>
      <p className="mt-3 text-center text-[11px] uppercase tracking-[0.2em] text-[#8A93A8]">
        Secure payment via Stripe
      </p>
    </div>
  );
}

export default function OrderClient() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1fr_340px]">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <CartPanel />
    </div>
  );
}
