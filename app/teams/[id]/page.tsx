import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TeamDetailSection from "@/components/sections/Team/TeamDetailSection";
const sections = data.categories.Realestate.sections;
export default async function TeamDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const teams = sections.TeamMembers.variants.TeamGrid.teams;
  const member = teams.find((item) => item.id === id);
  if (!member) notFound();
  const base = sections.PageBanner.variants.RealEstateTeamDetailPageBanner1;
  const banner = {
    ...base,
    title: member.name,
    backgroundImage: member.bannerImage,
    breadcrumbs: [...base.breadcrumbs, { label: member.name }],
  };
  return (
    <>
      <PageBanner data={banner} />
      <section className="bg-surface section-space">
        <TeamDetailSection
          member={member}
          data={sections.TeamDetailSettings.variants.TeamDetailSection}
        />
      </section>
    </>
  );
}
