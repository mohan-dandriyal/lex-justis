import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import ContractClauses from "@/components/sections/Contracts/ContractClauses";
import ContractReview from "@/components/sections/Contracts/ContractReview";
import ContractsLibrary from "@/components/sections/Contracts/ContractsLibrary";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contracts", "/agreements-contracts");

export default function AgreementsContractsPage() {
  return (
    <>
      <InnerPageBanner {...banners.contracts} />
      <ContractsLibrary data={sections.ContractsLibrary.variants.JusticeBridgeContractsLibrary1} />
      <ContractClauses data={sections.ContractClauses.variants.JusticeBridgeContractClauses1} />
      <ContractReview data={sections.ContractReview.variants.JusticeBridgeContractReview1} />
    </>
  );
}
