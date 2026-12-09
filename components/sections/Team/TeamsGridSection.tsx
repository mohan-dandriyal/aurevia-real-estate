import type { TeamData } from "@/type/section";
import { SectionHeader, Stagger } from "@/components/common/Motion";
import TeamCard from "./TeamCard";

export default function TeamsGridSection({ data }: { data: TeamData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.ui.subtitle} title={data.ui.title} />
        <Stagger as="ul" className="team-grid team-grid-3">
          {data.teams.map((member) => (
            <TeamCard key={member.id} member={member} href={`${data.ui.detailBasePath}/${member.id}`} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
