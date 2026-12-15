import Image from "next/image";
import Accordion from "@/components/ui/Accordion";
import SectionBackground from "@/components/ui/SectionBackground";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ContractClausesData } from "@/types/section";

export default function ContractClauses({ data }: { data: ContractClausesData }) {
  return (
    <section className="relative overflow-hidden bg-wine py-16 text-white lg:py-24">
      <SectionBackground image={data.backgroundImage} tone="wine" />
      <div className="absolute inset-y-0 right-0 hidden w-[38%] lg:block">
        <Image src={data.image} alt="" fill sizes="38vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-wine to-transparent" />
      </div>
      <div className="container-site relative">
        <div className="max-w-2xl">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" />
          <div className="mt-12">
            <Accordion items={data.clauses} tone="light" numbered />
          </div>
        </div>
      </div>
    </section>
  );
}
