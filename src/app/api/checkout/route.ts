import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getProduct } from "@/lib/products";

type CheckoutRequestItem = { id: string; quantity: number };

export async function POST(req: NextRequest) {
  let body: { items?: CheckoutRequestItem[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const requestedItems = Array.isArray(body.items) ? body.items : [];
  if (requestedItems.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const lineItems: Array<{
    price_data: {
      currency: string;
      product_data: { name: string; description: string };
      unit_amount: number;
    };
    quantity: number;
  }> = [];

  for (const requested of requestedItems) {
    const quantity = Math.floor(Number(requested.quantity));
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 99) {
      return NextResponse.json(
        { error: `Invalid quantity for item "${requested.id}"` },
        { status: 400 }
      );
    }

    // Prices are always looked up server-side from our own catalog —
    // never trust a price submitted by the client.
    const product = getProduct(requested.id);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product "${requested.id}"` },
        { status: 400 }
      );
    }

    lineItems.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: product.name,
          description: `${product.weight} · ${product.origin}`,
        },
        unit_amount: product.priceCents,
      },
      quantity,
    });
  }

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ?? req.headers.get("origin") ?? new URL(req.url).origin;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ["IN"] },
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/order/cancel`,
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe did not return a checkout URL" }, { status: 502 });
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout session creation failed", err);
    return NextResponse.json({ error: "Unable to start checkout" }, { status: 502 });
  }
}
