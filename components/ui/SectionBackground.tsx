"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionBackgroundProps {
  image: string;
  /** Photo opacity, 0–1. */
  opacity?: number;
  /** Colour the gradient fades to; matches the section background. */
  tone?: "wine" | "wine-deep";
  className?: string;
}

const overlays = {
  wine: "from-wine via-wine/40 to-wine",
  "wine-deep": "from-wine-deep via-wine-deep/40 to-wine-deep",
};

/** Faded, greyscale parallax photo behind dark sections. Place it first inside a `relative overflow-hidden` parent. */
export default function SectionBackground({ image, opacity = 0.25, tone = "wine-deep", className = "absolute inset-0" }: SectionBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover grayscale" style={{ opacity }} />
      </motion.div>
      <div className={`absolute inset-0 bg-gradient-to-b ${overlays[tone]}`} />
      <div className="grain absolute inset-0" />
    </div>
  );
}
