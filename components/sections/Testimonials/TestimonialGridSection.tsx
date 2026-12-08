import type { TestimonialData } from "@/type/section";
import React from "react";

export default function TestimonialGridSection({
  data,
}: {
  data: TestimonialData;
}) {
  return (
    <>
      <section className="testigrid-section bg-bg-alt section-space">
        <div className="section-container section-shell">
          <div className="testigrid-header mb-8 border-b border-border pb-6 text-left">
            <div className="testigrid-subtitle section-kicker mb-3">
              {data.gridSubtitle}
            </div>
            <h2 className="testigrid-title [margin-bottom:24px]">
              {data.gridTitle}
            </h2>
            <div className="heading-decorator hidden">
              <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div>
              <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div>
            </div>
            <p className="testigrid-desc max-w-prose text-sm leading-relaxed text-text-light">
              {data.gridDescription}
            </p>
          </div>

          <div className="testigrid-container grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {data.testimonials.map((t, i: number) => (
              <div
                key={i}
                className="testigrid-card flex h-full min-w-0 flex-col rounded-lg border border-border bg-surface p-6 sm:first:col-span-2 sm:first:bg-accent-soft"
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  className="testigrid-quote-icon [fill:var(--color-accent)] [margin-bottom:20px]"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="testigrid-text mb-5 flex-1 font-heading text-2xl font-medium leading-snug text-text">
                  {t.content}
                </p>

                <div className="testigrid-author-area flex items-center gap-3 border-t border-border pt-4">
                  <div>
                    <div className="testigrid-author-name [font-weight:700] [font-size:1.05rem] [color:var(--color-text)] [margin-bottom:4px]">
                      {t.name}
                    </div>
                    <div className="testigrid-author-role [font-size:0.85rem] [color:var(--color-text-light)] [margin-bottom:8px]">
                      {t.role}
                    </div>
                    <div className="testigrid-rating [color:var(--color-accent)] [font-size:1rem] [display:flex] [gap:2px]">
                      {"★".repeat(t.rating)}
                      {"☆".repeat(5 - t.rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
