export default function DemoBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 bg-cream/95 px-3 py-1 text-[0.65rem] font-bold tracking-[0.18em] text-wine uppercase ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
      {label}
    </span>
  );
}
