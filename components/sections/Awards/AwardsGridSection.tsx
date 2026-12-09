import { Award } from "lucide-react";
import type { AwardsData } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";

export default function AwardsGridSection({ data }: { data: AwardsData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.ui.subtitle} title={data.ui.title} description={data.ui.description} />
        <Stagger as="ul" className="award-grid" gap={0.08}>
          {data.awards.map((award) => (
            <StaggerItem as="li" key={`${award.year}-${award.title}`} lift sheen className="award-card group">
              <span className="award-card-icon" aria-hidden="true">
                <Award className="transition-transform duration-500 group-hover:rotate-[18deg] group-hover:scale-110" />
              </span>
              <div className="min-w-0">
                <p className="home-label">{award.year}</p>
                <h3>{award.title}</h3>
                <p className="award-card-desc">{award.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
