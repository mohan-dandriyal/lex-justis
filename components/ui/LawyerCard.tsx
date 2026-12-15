import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ui } from "@/data/content";
import type { LawyerItem } from "@/types/section";
import DemoBadge from "./DemoBadge";

/** Portrait card used by the home carousel and the lawyers directory. */
export default function LawyerCard({ lawyer, sizes = "(min-width:1024px) 25vw, 80vw" }: { lawyer: LawyerItem; sizes?: string }) {
  return (
    <Link href={`/lawyers/${lawyer.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-wine">
        <Image src={lawyer.image} alt={`${lawyer.name}, demonstration profile`} fill sizes={sizes} className="object-cover grayscale-[60%] transition-all duration-[1.2s] group-hover:scale-105 group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/90 via-wine-deep/10 to-transparent" />
        <DemoBadge label={ui.demoBadge} className="absolute top-4 left-4" />
        <div className="absolute inset-x-0 bottom-0 translate-y-10 p-6 text-white transition-transform duration-500 group-hover:translate-y-0">
          <p className="text-xs tracking-[0.18em] text-gold-light uppercase">{lawyer.role}</p>
          <p className="mt-2 font-serif text-3xl">{lawyer.name}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {ui.viewProfile} <ArrowUpRight className="h-4 w-4" />
          </p>
        </div>
      </div>
    </Link>
  );
}
