import { ui } from "@/data/content";

/** Branded placeholder shown while a detail page streams in. */
export default function PageLoader() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-cream">
      <span className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full border border-gold/50" />
        <span className="h-3 w-3 rounded-full bg-gold" />
      </span>
      <span className="font-serif text-2xl text-wine italic">{ui.loading}</span>
    </div>
  );
}
