import { splitGrid } from "@/components/common/PageBody";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import CareerApplyFormSection from "@/components/sections/Career/CareerApplyFormSection";
import CareerApplySidebarWidget from "@/components/sections/Career/CareerApplySidebarWidget";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import { SectionHeader } from "@/components/common/Motion";
const sections = data.categories.Realestate.sections;
export default async function CareerDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const careers = sections.OpenPositions.variants.RealEstateCareerJobs1.careers;
  const career = careers.find((item) => item.id === id);
  if (!career) notFound();
  const sidebar = sections.CareerApplySidebar.variants.CareerApplySidebarWidget;
  const banner = sections.PageBanner.variants.RealEstateCareerDetailPageBanner1;
  return (
    <div className="bg-bg-alt">
      <PageBanner
        data={{ ...banner, backgroundImage: career.bannerImage }}
      />
      <div className="section-shell section-space">
        <SectionHeader kicker={career.title} title={sidebar.pageTitle} description={sidebar.pageDescription} />
        <div className={splitGrid}>
          <aside className="min-w-0 self-start">
            <CareerApplySidebarWidget career={career} data={sidebar} />
          </aside>
          <CareerApplyFormSection
            data={
              sections.CareerApplyFormSection.variants
                .RealEstateCareerApplyForm1
            }
          />
        </div>
      </div>
    </div>
  );
}
