import Link from "next/link";
import Hero from "@/components/Hero";
import Kicker from "@/components/Kicker";
import FactCard from "@/components/FactCard";
import MountainBand from "@/components/MountainBand";

const EXPLORE = [
  {
    href: "/orchards",
    title: "The Orchards",
    body: "Where our trees stand — the ridgelines of Shimla and Kinnaur, above 2,500 metres.",
  },
  {
    href: "/apples",
    title: "Our Apples",
    body: "The varieties we grow, and why altitude changes everything about how they taste.",
  },
  {
    href: "/journey",
    title: "The Journey",
    body: "From hand-picked branch to your doorstep in 48 hours — how the cold chain works.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="relative bg-paper px-6 text-navy sm:px-10 lg:px-16" id="valley">
        <div className="mx-auto max-w-6xl py-20 sm:py-28 md:py-32">
          <Kicker>The Descent</Kicker>
          <h2 className="max-w-[18ch] font-display text-[clamp(34px,5vw,64px)] leading-[1.12] tracking-[0.02em]">
            Grown above the clouds.
            <br />
            Delivered <em className="not-italic text-gold-deep">below them.</em>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] font-light leading-[1.8] text-[#3C4A66] sm:text-[17px]">
            On the high slopes of Shimla and Kinnaur, winter comes early and the sun works
            slowly. That struggle is the secret — cold nights turn starch into honey, thin air
            deepens the blush, and every apple earns its sweetness the hard way.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10 md:mt-20 md:gap-16">
            <FactCard value="2,500" unit="M+" title="The Altitude">
              Our orchards sit where most farming ends. Above 2,500 metres, apples ripen weeks
              slower — and taste years better.
            </FactCard>
            <FactCard value="−4" unit="°C NIGHTS" title="The Cold">
              Sharp mountain nights lock in crunch and convert starch to natural sugars. No cold
              storage can imitate a Himalayan autumn.
            </FactCard>
            <FactCard value="48" unit="HOURS" title="The Journey">
              Hand-picked at dawn, packed at the orchard, and sent down the valley. From our
              branch to your bowl in two days.
            </FactCard>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-6 md:mt-20">
            <Link
              href="/order"
              className="inline-block bg-navy px-9 py-4 text-[11px] uppercase tracking-[0.28em] text-paper transition-colors hover:bg-[#26395F]"
            >
              Order a carton
            </Link>
            <span className="text-xs uppercase tracking-[0.24em] text-[#8A93A8]">
              Harvest season · September — November
            </span>
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 pb-20 sm:px-10 md:pb-28 lg:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
          {EXPLORE.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block border border-navy/15 p-8 transition-colors hover:border-gold"
            >
              <span className="text-[11px] uppercase tracking-[0.3em] text-gold-deep">
                Explore
              </span>
              <h3 className="mt-3 font-display text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#4A5872]">
                {item.body}
              </p>
              <span className="mt-5 inline-block text-xs uppercase tracking-[0.2em] text-navy group-hover:text-gold-deep">
                Read more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <MountainBand />
    </>
  );
}
