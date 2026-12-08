import data from "@/data/data.json";
import PackageListSection from "@/components/sections/Package/PackageListSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
const sections = data.categories.Realestate.sections;
export default function Package() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstatePackagePageBanner1}
      />
      <PackageListSection
        data={sections.PricingPackages.variants.PricingPackages}
      />
    </>
  );
}
