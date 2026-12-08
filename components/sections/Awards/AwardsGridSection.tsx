import type { AwardsData } from "@/type/section";
import { Award } from "lucide-react";

export default function AwardsGridSection({ data }: { data: AwardsData }) {
  const awards = data.awards;
  return (
    <>
      <section className="awards-section bg-bg-light section-space">
        <div className="section-container section-shell">
          <div className="awards-header mb-8 border-b border-border pb-7 text-left">
            <div className="awards-subtitle section-kicker mb-3">
              {data.ui.subtitle}
            </div>
            <h2 className="awards-title mb-2">{data.ui.title}</h2>
            <div className="heading-decorator hidden">
              <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div>
              <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div>
            </div>
            <p className="awards-desc max-w-prose text-sm leading-relaxed text-text-light">
              {data.ui.description}
            </p>
          </div>

          <div className="awards-grid grid gap-3 md:grid-cols-2">
            {awards.map((award, i) => (
              <div
                key={i}
                className="award-card grid grid-cols-[64px_1fr] content-start items-center gap-x-4 rounded-lg border border-border bg-surface p-4 sm:grid-cols-[95px_1fr] sm:p-5"
              >
                <div className="award-img-box row-span-3 grid aspect-square place-items-center overflow-hidden rounded-md bg-bg-alt p-2">
                  <Award className="size-7 text-accent sm:size-9" aria-hidden="true" />
                </div>
                <div className="award-year text-xs font-bold tracking-widest text-bronze">
                  {award.year}
                </div>
                <div className="award-divider hidden"></div>
                <h3 className="award-title font-heading text-2xl font-medium leading-none">
                  {award.title}
                </h3>
                <p className="award-desc mt-2 text-xs leading-relaxed text-text-light">
                  {award.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
