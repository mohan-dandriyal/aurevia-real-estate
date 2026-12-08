import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TeamsGridSection from "@/components/sections/Team/TeamsGridSection";
const sections = data.categories.Realestate.sections;
export default function Teams() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateTeamsPageBanner1}
      />
      <TeamsGridSection data={sections.TeamMembers.variants.TeamGrid} />
    </>
  );
}
