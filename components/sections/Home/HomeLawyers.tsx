"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Button from "@/components/ui/Button";
import LawyerCard from "@/components/ui/LawyerCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { useMounted } from "@/lib/useMounted";
import type { HomeLawyersData, LawyerItem } from "@/types/section";

export default function HomeLawyers({ data, lawyers }: { data: HomeLawyersData; lawyers: LawyerItem[] }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const mounted = useMounted();

  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous lawyer" onClick={() => swiper?.slidePrev()} 
            className="flex cursor-pointer h-12 w-12 items-center justify-center rounded-full border border-wine/20 text-wine transition-colors hover:bg-wine hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </button>
            
            <button type="button" aria-label="Next lawyer" onClick={() => swiper?.slideNext()}
             className="flex cursor-pointer h-12 w-12 items-center justify-center rounded-full border border-wine/20 text-wine transition-colors hover:bg-wine hover:text-white">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {!mounted ? (
          <div className="mt-8 flex gap-6 overflow-hidden">
            {lawyers.slice(0, 4).map((lawyer) => (
              <div key={lawyer.slug} className="w-full shrink-0 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]">
                <LawyerCard lawyer={lawyer} />
              </div>
            ))}
          </div>
        ) : (
        <Swiper
          modules={[A11y, Autoplay]}
          onSwiper={setSwiper}
          autoplay={{ delay: 5000, pauseOnMouseEnter: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 }, 1280: { slidesPerView: 4 } }}
          className="!mt-8"
        >
          {lawyers.map((lawyer) => (
            <SwiperSlide key={lawyer.slug}>
              <LawyerCard lawyer={lawyer} />
            </SwiperSlide>
          ))}
        </Swiper>
        )}

        <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          {/* <div className="relative h-px w-full max-w-md bg-wine/10">
            <span className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-500" style={{ width: `${Math.max(12, progress * 100)}%` }} />
          </div> */}
          <div />
          <Button href={data.link.url} variant="outline">
            {data.link.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
