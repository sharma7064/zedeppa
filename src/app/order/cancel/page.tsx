import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Checkout Cancelled",
  robots: { index: false },
};

export default function OrderCancelPage() {
  return (
    <>
      <PageIntro
        kicker="Checkout Cancelled"
        title="Your carton is still waiting."
        lede="No charge was made. Your cart has been saved if you'd like to try checkout again."
      />
      <section className="bg-paper px-6 py-16 text-center sm:px-10 md:py-20 lg:px-16">
        <Link
          href="/order"
          className="inline-block bg-navy px-9 py-4 text-[11px] uppercase tracking-[0.28em] text-paper transition-colors hover:bg-[#26395F]"
        >
          Return to Order
        </Link>
      </section>
    </>
  );
}
