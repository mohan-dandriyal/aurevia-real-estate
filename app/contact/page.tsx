import data from "@/data/data.json";
import ContactFormSection from "@/components/sections/Contact/ContactFormSection";
import ContactInfoSection from "@/components/sections/Contact/ContactInfoSection";
import MapSection from "@/components/sections/Contact/MapSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PageBody from "@/components/common/PageBody";

const sections = data.categories.Realestate.sections;

export default function Contact() {
  const contact = sections.ContactDetails.variants.RealEstateContactDetails1;

  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateContactPageBanner1}
      />
      <PageBody className="consultation-layout">
        <ContactInfoSection contact={contact} />
        <ContactFormSection
          data={sections.ContactFormSection.variants.RealEstateContactForm1}
        />

      </PageBody>
      <div className="section-space">
        <MapSection
          contact={contact}
          settings={sections.MapSettings.variants.MapSection}
          cta={sections.CtaBanner.variants.CtaBanner}
        />
      </div>
    </>
  );
}
