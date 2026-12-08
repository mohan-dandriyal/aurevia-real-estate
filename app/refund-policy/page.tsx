import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";
const sections = data.categories.Realestate.sections;
export default function Page() {
  const policy = sections.LegalContent.variants.RealEstateRefundContent1;
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateRefundPolicyPageBanner1}
      />
      <section className="bg-surface section-space">
        <div className="section-shell">
          <PolicyContentSection
            policyData={policy}
            terms={policy.terms}
            introText={policy.introText}
          />
          <div className="mt-10 lg:mt-14">
            <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
          </div>
        </div>
      </section>
    </>
  );
}
