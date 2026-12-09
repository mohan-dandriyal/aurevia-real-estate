import { Building2, Star, Trophy, Users } from "lucide-react";
import CountUp from "@/components/common/CountUp";
import type { StatsData } from "@/type/section";
import { Stagger, StaggerItem } from "@/components/common/Motion";

const icons = [Trophy, Star, Users, Building2];

export default function StatsSection({ data }: { data: StatsData }) {
  if (!data.stats.length) return null;

  return (
    <section className="company-achievements section-space" aria-label="Company statistics">
      <div className="section-shell">
        <Stagger as="dl" className="company-achievements-grid !mt-0" gap={0.1}>
          {data.stats.map((stat, index) => {
            const Icon = icons[index % icons.length];
            return (
              <StaggerItem key={stat.label} lift sheen className="company-achievements-stat group">
                <dt>{stat.label}</dt>
                <dd>
                  <CountUp value={stat.value} />
                </dd>
                <Icon
                  size={26}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mb-4 text-[#ecdafa] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                />
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
