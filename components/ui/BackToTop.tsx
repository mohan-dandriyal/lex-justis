"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";

export default function BackToTop({ label }: { label: string }) {
  const lenis = useLenis();
  const toTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));
  return (
    <button
      type="button"
      onClick={toTop}
      className="group inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-white/60 uppercase hover:text-gold-light"
    >
      {label}
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-white">
        <ArrowUp className="h-4 w-4" />
      </span>
    </button>
  );
}
