import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PartnerLogoGridSection from "@/components/sections/Partners/PartnerLogoGridSection";

const sections = data.categories.Realestate.sections;

export default function Partners() {
  const partners = sections.PartnerGrid.variants.PartnerGrid;
  const cta = sections.CtaBanner.variants.CtaBanner;

  return (
    <>
      <PageBanner data={sections.PageBanner.variants.RealEstatePartnersPageBanner1} />
      <PartnerLogoGridSection data={partners} />
      <section aria-label={partners.ui.contactTitle} className="section-shell section-space">
        <CtaBanner
          data={{
            ...cta,
            titleStart: partners.ui.contactTitle,
            titleHighlight: "",
            description: partners.ui.contactDescription,
          }}
          link={{ href: partners.ui.contactUrl, label: partners.ui.contactLabel }}
        />
      </section>
    </>
  );
}
