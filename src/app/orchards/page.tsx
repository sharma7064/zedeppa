import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Kicker from "@/components/Kicker";
import MountainBand from "@/components/MountainBand";

export const metadata: Metadata = {
  title: "The Orchards",
  description:
    "Orchards on the high ridgelines of Shimla and Kinnaur, above 2,500 metres — where ZEDEPPA! apples are grown.",
};

const REGIONS = [
  {
    name: "Shimla",
    subtitle: "Where the reputation was built",
    body: "Terraced orchards climb the ridges above the old summer capital, catching long, slow light through the autumn. This is the classic Himalayan apple country — the benchmark every other orchard in the region is still measured against.",
  },
  {
    name: "Kinnaur & the Sangla Valley",
    subtitle: "Where the altitude gets serious",
    body: "Further east, the valley narrows and climbs. Orchards here sit at the edge of what's farmable, wedged between pine forest and bare rock. The growing season is short and unforgiving — which is exactly why the fruit tastes the way it does.",
  },
];

export default function OrchardsPage() {
  return (
    <>
      <PageIntro
        kicker="The Orchards"
        title="Where the trees hold the ridge line."
        lede="Every ZEDEPPA! apple begins on a slope most farms would consider too high, too cold, and too steep to be worth it. That's the point."
      />

      <section className="bg-paper px-6 py-20 text-navy sm:px-10 md:py-28 lg:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
          {REGIONS.map((region) => (
            <div key={region.name}>
              <Kicker>{region.subtitle}</Kicker>
              <h2 className="font-display text-3xl leading-tight sm:text-4xl">{region.name}</h2>
              <p className="mt-5 max-w-[50ch] text-[15px] font-light leading-[1.8] text-[#3C4A66] sm:text-[16px]">
                {region.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-6xl border-t border-navy/15 pt-16 text-center md:mt-24 md:pt-20">
          <h3 className="mx-auto max-w-2xl font-display text-2xl leading-snug sm:text-3xl">
            The mountain sets the terms. We just pick when it says so.
          </h3>
          <div className="mt-8">
            <Link
              href="/journey"
              className="inline-block border border-navy px-9 py-4 text-[11px] uppercase tracking-[0.28em] text-navy transition-colors hover:bg-navy hover:text-paper"
            >
              See the journey down
            </Link>
          </div>
        </div>
      </section>

      <MountainBand />
    </>
  );
}
