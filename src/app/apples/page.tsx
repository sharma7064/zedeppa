import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import MountainBand from "@/components/MountainBand";
import { products, formatPrice } from "@/lib/products";

export const metadata: Metadata = {
  title: "Our Apples",
  description:
    "The apple varieties ZEDEPPA! grows above 2,500 metres in Shimla and Kinnaur, and what altitude does to their flavour.",
};

export default function ApplesPage() {
  return (
    <>
      <PageIntro
        kicker="Our Apples"
        title="Altitude changes everything."
        lede="Thin air, sharp cold, and a slow season conspire to make every one of our varieties taste like a more concentrated version of itself. Here's what we grow, and why."
      />

      <section className="bg-paper px-6 py-20 text-navy sm:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-6xl divide-y divide-navy/15">
          {products.map((product, i) => (
            <div
              key={product.id}
              className="grid grid-cols-1 gap-6 py-12 first:pt-0 last:pb-0 md:grid-cols-[1fr_auto] md:items-center md:gap-10"
            >
              <div>
                <span className="text-[11px] uppercase tracking-[0.3em] text-gold-deep">
                  {String(i + 1).padStart(2, "0")} · {product.origin} · {product.altitude}
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">{product.name}</h2>
                <p className="mt-4 max-w-[55ch] text-[15px] font-light leading-[1.8] text-[#3C4A66] sm:text-[16px]">
                  {product.description}
                </p>
              </div>
              <div className="flex flex-row items-center gap-6 md:flex-col md:items-end md:gap-3">
                <span className="font-display text-2xl text-navy">
                  {formatPrice(product.priceCents)}
                </span>
                <Link
                  href="/order"
                  className="whitespace-nowrap border border-navy px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-navy transition-colors hover:bg-navy hover:text-paper"
                >
                  Order this
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MountainBand />
    </>
  );
}
