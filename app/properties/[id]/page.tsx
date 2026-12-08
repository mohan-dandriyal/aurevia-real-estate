import PageBody, { editorialGrid } from "@/components/common/PageBody";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PropertyDetailContentSection from "@/components/sections/Properties/PropertyDetailContentSection";
import PropertyDetailGallerySection from "@/components/sections/Properties/PropertyDetailGallerySection";
import PropertyDetailHeroSection from "@/components/sections/Properties/PropertyDetailHeroSection";
import PropertyDetailSidebarWidget from "@/components/sections/Properties/PropertyDetailSidebarWidget";
const sections = data.categories.Realestate.sections;
export default async function PropertyDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const properties =
    sections.PropertyCatalog.variants.RealEstatePropertyCatalog1.properties;
  const property = properties.find((item) => item.id === id);
  if (!property) notFound();
  const detail = sections.PropertyDetailContent.variants.PropertyDetailContentSection;
  return (
    <>
      <PropertyDetailHeroSection
        property={property}
        data={sections.PropertyDetailHero.variants.PropertyDetailHeroSection}
      />
      <PropertyDetailGallerySection property={property} photoLabel={detail.galleryPhotoLabel} />
      <PageBody className={editorialGrid}>
        <PropertyDetailContentSection
          property={property}
          data={detail}
        />
        <PropertyDetailSidebarWidget
          property={property}
          data={
            sections.PropertyDetailSidebar.variants.PropertyDetailSidebarWidget
          }
        />
      </PageBody>
    </>
  );
}
