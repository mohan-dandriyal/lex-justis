"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";

/** Lenis smooth scrolling for the whole page; skipped when the visitor prefers reduced motion. */
export default function SmoothScroll() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -110 }, autoRaf: true }} />;
}
