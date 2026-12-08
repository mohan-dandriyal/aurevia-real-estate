import PageBody, { editorialGrid } from "@/components/common/PageBody";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ServiceDetailContentSection from "@/components/sections/Services/ServiceDetailContentSection";
import Sidebar from "@/components/sections/Sidebar/Sidebar";
const sections = data.categories.Realestate.sections;
export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const services =
    sections.ServiceListing.variants.RealEstateServiceListing1.services;
  const service = services.find((item) => item.id === id);
  if (!service) notFound();
  const base = sections.PageBanner.variants.RealEstateServiceDetailPageBanner1;
  const banner = {
    ...base,
    title: service.title,
    backgroundImage: service.image,
    breadcrumbs: [...base.breadcrumbs, { label: service.title }],
  };
  return (
    <>
      <PageBanner data={banner} />
      <PageBody className={editorialGrid}>
        <ServiceDetailContentSection
          service={service}
          data={
            sections.ServiceDetailSettings.variants.ServiceDetailContentSection
          }
        />
        <aside className="min-w-0 lg:sticky lg:top-36">
          <Sidebar
            data={{ services }}
            settings={sections.SidebarSettings.variants.ServiceSidebarSettings}
            type="service"
          />
        </aside>
      </PageBody>
    </>
  );
}
