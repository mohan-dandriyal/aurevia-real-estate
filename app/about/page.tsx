import data from "@/data/data.json";
import AboutWeAreSection from "@/components/sections/About/AboutWeAreSection";
import AchievementsSection from "@/components/sections/About/AchievementsSection";
import HistoryTabsSection from "@/components/sections/About/HistoryTabsSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TeamSection from "@/components/sections/Team/TeamSection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";

const sections = data.categories.Realestate.sections;

export default function About() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateAboutPageBanner1}
      />
      <AboutWeAreSection
        data={sections.AboutStory.variants.RealEstateAboutStory1}
      />
      <AchievementsSection
        data={sections.CompanyStatistics.variants.RealEstateCompanyStatistics1}
      />
      <HistoryTabsSection
        data={sections.HistoryTabs.variants.HistoryTabsSection}
      />
      <TeamSection data={sections.TeamMembers.variants.TeamGrid} />
      <WorkProcessSection
        data={sections.WorkProcess.variants.WorkProcessSection}
      />
    </>
  );
}
