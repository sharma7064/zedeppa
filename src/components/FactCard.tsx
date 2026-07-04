export default function FactCard({
  value,
  unit,
  title,
  children,
}: {
  value: string;
  unit: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-navy/20 pt-6">
      <div className="font-display text-[clamp(38px,4.6vw,58px)] leading-none text-navy">
        {value}
        <small className="ml-1 text-[0.42em] tracking-[0.14em] text-gold-deep">{unit}</small>
      </div>
      <h3 className="mt-3.5 text-xs font-medium uppercase tracking-[0.3em] text-navy">{title}</h3>
      <p className="mt-2.5 text-[14.5px] font-light leading-[1.75] text-[#4A5872]">{children}</p>
    </div>
  );
}
