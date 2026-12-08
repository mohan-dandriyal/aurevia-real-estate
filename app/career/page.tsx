import data from "@/data/data.json";
import CareerIntroSection from "@/components/sections/Career/CareerIntroSection";
import CareerListSection from "@/components/sections/Career/CareerListSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
const sections = data.categories.Realestate.sections;
export default function Career() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateCareersPageBanner1}
      />
      <CareerIntroSection
        data={sections.CareerIntro.variants.CareerIntroSection}
      />
      <CareerListSection
        data={sections.OpenPositions.variants.RealEstateCareerJobs1}
      />
    </>
  );
}
