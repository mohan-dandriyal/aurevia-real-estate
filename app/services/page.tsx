import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ServicesGridSection from "@/components/sections/Services/ServicesGridSection";
const sections = data.categories.Realestate.sections;
export default function Services() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateServicesPageBanner1}
      />
      <ServicesGridSection
        data={sections.ServicesOverview.variants.RealEstateServicesOverview1}
        services={
          sections.ServiceListing.variants.RealEstateServiceListing1.services
        }
      />
    </>
  );
}
