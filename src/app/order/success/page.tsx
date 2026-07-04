import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import ClearCartOnMount from "@/components/ClearCartOnMount";
import { getStripe } from "@/lib/stripe";
import { formatPrice } from "@/lib/products";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  let amountTotal: number | null = null;
  let customerEmail: string | null = null;

  if (sessionId && process.env.STRIPE_SECRET_KEY) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(sessionId);
      amountTotal = session.amount_total;
      customerEmail = session.customer_details?.email ?? null;
    } catch {
      // session lookup is best-effort for display purposes only
    }
  }

  return (
    <>
      <ClearCartOnMount />
      <PageIntro
        kicker="Order Confirmed"
        title="Your carton is coming down the mountain."
        lede="Thank you for your order. We'll send tracking details to your email as soon as it leaves the orchard."
      />
      <section className="bg-paper px-6 py-16 text-center text-navy sm:px-10 md:py-20 lg:px-16">
        <div className="mx-auto max-w-lg">
          {amountTotal !== null && (
            <p className="font-display text-2xl">{formatPrice(amountTotal)} charged</p>
          )}
          {customerEmail && (
            <p className="mt-2 text-sm font-light text-[#4A5872]">
              Confirmation sent to {customerEmail}
            </p>
          )}
          <div className="mt-10">
            <Link
              href="/"
              className="inline-block border border-navy px-9 py-4 text-[11px] uppercase tracking-[0.28em] text-navy transition-colors hover:bg-navy hover:text-paper"
            >
              Back to ZEDEPPA!
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
