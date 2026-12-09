import { Building2, Home, Landmark, Layers } from "lucide-react";
import type { PartnersGridData } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";

const icons = { building: Building2, layers: Layers, council: Landmark, home: Home } as const;

export default function PartnersGridSection({ data }: { data: PartnersGridData }) {
  return (
    <section className="bg-bg-alt section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.subtitle} title={data.title} center />
        <Stagger as="ul" className="org-grid" gap={0.08}>
          {data.organizations.map((org) => {
            const Icon = icons[org.icon as keyof typeof icons] ?? Layers;
            return (
              <StaggerItem as="li" key={org.name} lift sheen className="org-card group">
                <span className="org-card-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.5} className="transition-transform duration-500 group-hover:scale-110" />
                </span>
                <p>{org.name}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
