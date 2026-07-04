import Kicker from "@/components/Kicker";

export default function PageIntro({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: React.ReactNode;
  lede: string;
}) {
  return (
    <div className="border-b border-gold/15 bg-ink px-6 pt-36 pb-16 sm:px-10 md:pt-44 md:pb-20 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <Kicker>{kicker}</Kicker>
        <h1 className="max-w-[16ch] font-display text-[clamp(34px,5vw,60px)] leading-[1.12] tracking-[0.02em] text-paper">
          {title}
        </h1>
        <p className="mt-6 max-w-[56ch] text-[15px] font-light leading-[1.8] text-paper/75 sm:text-[17px]">
          {lede}
        </p>
      </div>
    </div>
  );
}
