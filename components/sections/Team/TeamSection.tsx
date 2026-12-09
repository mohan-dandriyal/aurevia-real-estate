import type { TeamData } from "@/type/section";
import { SectionHeader, Stagger } from "@/components/common/Motion";
import TeamCard from "./TeamCard";

export default function TeamSection({ data }: { data: TeamData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell">
        <SectionHeader
          kicker={data.subtitle}
          title={data.title}
          link={{ href: data.ui.detailBasePath, label: "Meet the full team" }}
        />
        <Stagger as="ul" className="team-grid team-grid-4">
          {data.teams.slice(0, 4).map((member) => (
            <TeamCard key={member.id} member={member} href={`${data.ui.detailBasePath}/${member.id}`} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
