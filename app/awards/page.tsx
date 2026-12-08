import data from "@/data/data.json";
import AwardsGridSection from "@/components/sections/Awards/AwardsGridSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PartnersGridSection from "@/components/sections/Partners/PartnersGridSection";
import StatsSection from "@/components/sections/Stats/StatsSection";

const sections = data.categories.Realestate.sections;

export default function Awards() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateAwardsPageBanner1}
      />
      <AwardsGridSection
        data={sections.AwardsListing.variants.RealEstateAwardsListing1}
      />
      <StatsSection data={sections.Stats.variants.Stats} />
      <PartnersGridSection
        data={sections.RecognitionPartners.variants.PartnersGridSection}
      />
    </>
  );
}
