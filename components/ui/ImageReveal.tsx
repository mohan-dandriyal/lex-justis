"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  from?: "bottom" | "left" | "right";
}

const clips = {
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

const zoom: Variants = {
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Large image that wipes in with a clip-path and settles from a slight zoom.
 * The outer element is observed (it is never clipped, so the viewport check works);
 * the inner layer carries the clip animation. Pass positioning via className.
 */
export default function ImageReveal({ src, alt, className = "relative", sizes = "(min-width: 1024px) 50vw, 100vw", priority, from = "bottom" }: ImageRevealProps) {
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className);
  const wipe: Variants = {
    hidden: { clipPath: clips[from] },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease: [0.77, 0, 0.18, 1] } },
  };
  return (
    <motion.div className={`${positioned ? "" : "relative"} ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div className="absolute inset-0 overflow-hidden" variants={wipe}>
        <motion.div className="absolute inset-0" variants={zoom}>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
