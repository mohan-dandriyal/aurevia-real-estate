import data from "@/data/data.json";
import EnquiryContentSection from "@/components/sections/Enquiry/EnquiryContentSection";
import EnquiryFeaturesSection from "@/components/sections/Enquiry/EnquiryFeaturesSection";
import EnquiryFormSection from "@/components/sections/Enquiry/EnquiryFormSection";
import PageBody from "@/components/common/PageBody";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";

const sections = data.categories.Realestate.sections;

export default function Enquiry() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateEnquiryPageBanner1}
      />
      <PageBody className="consultation-layout">
        <EnquiryContentSection
          data={sections.EnquiryIntro.variants.EnquiryContentSection}
        />
        <EnquiryFormSection
          data={sections.EnquiryFormSection.variants.RealEstateEnquiryForm1}
        />
      </PageBody>
      <EnquiryFeaturesSection
        data={sections.EnquiryFeatures.variants.EnquiryFeaturesSection}
      />
    </>
  );
}
