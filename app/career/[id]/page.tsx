import { splitGrid } from "@/components/common/PageBody";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import CareerApplyFormSection from "@/components/sections/Career/CareerApplyFormSection";
import CareerApplySidebarWidget from "@/components/sections/Career/CareerApplySidebarWidget";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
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
    <div className="bg-[var(--color-bg-alt)]">
      <PageBanner
        data={{ ...banner, backgroundImage: career.bannerImage }}
      />
      <div className="section-shell section-space">
        <div className="mb-[32px] text-center">
          <h2 className="mb-[16px]">{sidebar.pageTitle}</h2>
          <div className="mx-auto mb-[32px] flex items-center justify-center gap-[6px]">
            <div className="h-[5px] w-[45px] rounded-[10px] bg-[var(--color-accent)]" />
            <div className="h-[8px] w-[8px] rounded-full bg-[var(--color-accent)]" />
          </div>
          <p className="text-[var(--color-text-light)]">
            {sidebar.pageDescription}
          </p>
        </div>
        <div className={splitGrid}>
          <aside className="min-w-0 self-start rounded-lg border border-border bg-bg-light p-3">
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
