import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import GalleryGridSection from "@/components/sections/Gallery/GalleryGridSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
const sections = data.categories.Realestate.sections;
export default function Gallery() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateGalleryPageBanner1}
      />
      <GalleryGridSection
        data={sections.GalleryCollection.variants.RealEstateGalleryCollection1}
      />
      <section className="bg-surface section-space">
        <div className="section-shell">
          <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
        </div>
      </section>
    </>
  );
}
