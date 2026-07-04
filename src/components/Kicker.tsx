export default function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="h-px w-16 bg-gold" />
      <span className="text-[11px] font-medium uppercase tracking-[0.42em] text-gold-deep">
        {children}
      </span>
    </div>
  );
}
