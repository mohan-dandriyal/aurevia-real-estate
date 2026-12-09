import data from "@/data/data.json";
import BrochureIntroSection from "@/components/sections/Brochure/BrochureIntroSection";
import BrochureListSection from "@/components/sections/Brochure/BrochureListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import { SectionHeader } from "@/components/common/Motion";
const sections = data.categories.Realestate.sections;
export default function Brochure() {
  const brochure = sections.BrochureDownload.variants.RealEstateBrochure1;
  const intro = sections.BrochureIntro.variants.BrochureIntroSection;
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateBrochurePageBanner1}
      />
      <BrochureIntroSection data={intro} />
      <section className="bg-[var(--color-bg-alt)] section-space">
        <div className="section-shell">
          <SectionHeader kicker={intro.collectionTitle} title={brochure.sectionTitle} />
          <BrochureListSection data={brochure} />
          <div className="mt-10 lg:mt-14">
            <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
          </div>
        </div>
      </section>
    </>
  );
}
