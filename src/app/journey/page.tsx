import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import MountainBand from "@/components/MountainBand";

export const metadata: Metadata = {
  title: "The Journey",
  description:
    "From hand-picked branch in Shimla and Kinnaur to your door in 48 hours — the ZEDEPPA! cold-chain journey.",
};

const STEPS = [
  {
    time: "Dawn",
    title: "Hand-picked at the orchard",
    body: "Pickers work the terraces at first light, while the fruit is still cold from the night. Each apple is selected and turned by hand — nothing is shaken from the tree.",
  },
  {
    time: "Morning",
    title: "Packed where it's grown",
    body: "Cartons are filled at the orchard, not at a distant sorting warehouse. Less handling, less bruising, less time between branch and box.",
  },
  {
    time: "Day 1",
    title: "Descent from the ridge",
    body: "From above 2,500 metres, the harvest comes down through Shimla or Kinnaur town by road, moving fast to stay ahead of the heat of the lower valley.",
  },
  {
    time: "Day 2",
    title: "Branch to bowl",
    body: "Cartons reach your door within 48 hours of picking — still crisp with the cold they were grown in.",
  },
];

export default function JourneyPage() {
  return (
    <>
      <PageIntro
        kicker="The Journey"
        title="Forty-eight hours, branch to bowl."
        lede="Altitude gives our apples their flavour. Speed is what keeps that flavour intact by the time it reaches you."
      />

      <section className="bg-paper px-6 py-20 text-navy sm:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <ol className="relative border-l border-navy/20 pl-10">
            {STEPS.map((step, i) => (
              <li key={step.title} className={i === STEPS.length - 1 ? "" : "pb-14"}>
                <span className="absolute -left-[7px] mt-1.5 block h-3.5 w-3.5 rounded-full border-2 border-gold bg-paper" />
                <span className="text-[11px] uppercase tracking-[0.3em] text-gold-deep">
                  {step.time}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl">{step.title}</h2>
                <p className="mt-3 max-w-[55ch] text-[15px] font-light leading-[1.8] text-[#3C4A66] sm:text-[16px]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-16 border-t border-navy/15 pt-16 text-center md:mt-20 md:pt-20">
            <h3 className="mx-auto max-w-xl font-display text-2xl leading-snug sm:text-3xl">
              Harvest season runs September through November.
            </h3>
            <div className="mt-8">
              <Link
                href="/order"
                className="inline-block bg-navy px-9 py-4 text-[11px] uppercase tracking-[0.28em] text-paper transition-colors hover:bg-[#26395F]"
              >
                Order a carton
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MountainBand />
    </>
  );
}
