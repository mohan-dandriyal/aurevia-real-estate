import { CalendarDays, FileText, KeyRound, ListFilter } from "lucide-react";
import type { WorkProcessData } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

const icons = {
  document: FileText,
  star: ListFilter,
  square: CalendarDays,
  check: KeyRound,
};

export default function WorkProcessSection({ data }: { data: WorkProcessData }) {
  return (
    <section className="work-process-section section-space">
      <div className="section-shell work-process-layout">
        <SectionHeader id="work-process-title" kicker={data.subtitle} title={data.title} />
        <Stagger as="ol" className="work-process-grid" gap={0.12}>
          {data.steps.map((step, index) => {
            const Icon = icons[step.icon as keyof typeof icons] ?? FileText;

            return (
              <StaggerItem as="li" lift sheen className="work-process-card group" key={step.title}>
                {step.image && (
                  <div className="work-process-image overflow-hidden">
                    <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.07]">
                      <HomeImage src={step.image} sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw" />
                    </div>
                  </div>
                )}
                <div className="work-process-card-body">
                  <div className="work-process-card-top" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon size={20} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-[360deg]" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
