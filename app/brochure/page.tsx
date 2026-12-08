import data from "@/data/data.json";
import BrochureIntroSection from "@/components/sections/Brochure/BrochureIntroSection";
import BrochureListSection from "@/components/sections/Brochure/BrochureListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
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
          <div className="mb-[32px] text-center">
            <h2 className="mb-[16px]">{brochure.sectionTitle}</h2>
          </div>
          <BrochureListSection data={brochure} />
          <div className="mt-10 lg:mt-14">
            <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
          </div>
        </div>
      </section>
    </>
  );
}
