import { CalendarDays, FileText, KeyRound, ListFilter } from "lucide-react";
import type { WorkProcessData } from "@/type/section";
import HomeImage from "../Home/HomeImage";
import { Reveal } from "../Home/HomeMotion";

const icons = {
  document: FileText,
  star: ListFilter,
  square: CalendarDays,
  check: KeyRound,
};

export default function WorkProcessSection({ data }: { data: WorkProcessData }) {
  return (
    <section className="work-process-section section-space" aria-labelledby="work-process-title">
      <div className="section-shell work-process-layout">
        <Reveal as="header" className="about-section-header">
          <p className="section-kicker mb-3">{data.subtitle}</p>
          <h2 id="work-process-title">{data.title}</h2>
        </Reveal>
        <ol className="work-process-grid">
          {data.steps.map((step, index) => {
            const Icon = icons[step.icon as keyof typeof icons] ?? FileText;

            return (
              <Reveal as="li" className="work-process-card" key={step.title}>
                {step.image && (
                  <div className="work-process-image">
                    <HomeImage src={step.image} sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw" />
                  </div>
                )}
                <div className="work-process-card-body">
                  <div className="work-process-card-top" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
