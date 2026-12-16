"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Scale } from "lucide-react";
import Button from "@/components/ui/Button";
import type { LinkData } from "@/types/section";
import Breadcrumbs from "./Breadcrumbs";

const ease = [0.22, 1, 0.36, 1] as const;

export interface InnerPageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  image: string;
  imageAlt?: string;
  /** CSS object-position for the photo, e.g. "top" for portraits. */
  imagePosition?: string;
  breadcrumbs: LinkData[];
  /** Short text shown in the notch over the photo (e.g. "01"); a scale icon is shown when omitted. */
  badge?: string;
  primaryAction?: LinkData;
  secondaryAction?: LinkData;
  /** Extra line under the description (article meta, etc.). */
  meta?: ReactNode;
  /** Content layered on the photo (e.g. a demo-profile badge). */
  imageOverlay?: ReactNode;
}

/**
 * The one banner used by every inner page: content on a wine panel to the left,
 * a photo on the right, and the same height on every page.
 */
export default function InnerPageBanner({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt = "",
  imagePosition = "center",
  breadcrumbs,
  badge,
  primaryAction,
  secondaryAction,
  meta,
  imageOverlay,
}: InnerPageBannerProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-wine text-white">
      <div className="line-pattern absolute inset-y-0 left-0 w-full opacity-30 lg:w-1/2" aria-hidden="true" />
      <div className="grid lg:min-h-[520px] lg:grid-cols-2">
        <div className="container-site relative flex flex-col justify-center py-10 lg:mr-0 lg:max-w-[683px] lg:py-12 lg:pr-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <Breadcrumbs items={breadcrumbs} />
          </motion.div>
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }} className="eyebrow mt-8 lg:mt-10">
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="text-3xl sm:text-5xl xl:text-[4.75rem] [overflow-wrap:anywhere] mt-4 leading-[1.08]"
          >
            {title} {highlight && <span className="text-highlight">{highlight}</span>}
          </motion.h1>
          {description && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.35 }} className="mt-6 max-w-xl font-serif text-xl leading-snug text-white/80 italic lg:text-2xl">
              {description}
            </motion.p>
          )}
          {meta && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.45 }} className="mt-5 text-sm text-white/60">
              {meta}
            </motion.div>
          )}
          {(primaryAction || secondaryAction) && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease }} className="mt-9 flex flex-wrap gap-4">
              {primaryAction && <Button href={primaryAction.url}>{primaryAction.label}</Button>}
              {secondaryAction && (
                <Button href={secondaryAction.url} variant="outline-light">
                  {secondaryAction.label}
                </Button>
              )}
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ clipPath: "inset(0 0 0 100%)" }}
          animate={{ clipPath: "inset(0 0 0 0%)" }}
          transition={{ duration: 1.3, ease: [0.77, 0, 0.18, 1] }}
          className="relative h-[300px] overflow-hidden sm:h-[380px] lg:h-full"
        >
          <motion.div style={{ y: imageY }} className="absolute -inset-y-[8%] inset-x-0">
            <motion.div className="absolute inset-0" initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }}>
              <Image src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-wine/25 to-transparent" aria-hidden="true" />
          {imageOverlay}
          <span className="absolute bottom-0 left-0 flex h-20 min-w-20 items-center justify-center bg-wine px-6 font-serif text-5xl text-gold-light italic lg:h-28 lg:min-w-28 lg:px-8 lg:text-6xl">
            {badge ?? <Scale className="h-8 w-8 lg:h-10 lg:w-10" aria-hidden="true" />}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
