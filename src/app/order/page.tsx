import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import OrderClient from "@/components/OrderClient";

export const metadata: Metadata = {
  title: "Order a Carton",
  description: "Order hand-picked Himalayan apple cartons from ZEDEPPA!, delivered in 48 hours.",
};

export default function OrderPage() {
  return (
    <>
      <PageIntro
        kicker="Order a Carton"
        title="From the ridge to your door in 48 hours."
        lede="Every carton is picked to order during harvest season. Choose a variety below — checkout is quick and secure."
      />
      <section className="bg-paper px-6 py-16 text-navy sm:px-10 md:py-20 lg:px-16">
        <OrderClient />
      </section>
    </>
  );
}
