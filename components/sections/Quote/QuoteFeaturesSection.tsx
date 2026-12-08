import type { QuoteFeaturesData } from "@/type/section";
import React from "react";

function QuoteIcon({ type }: { type: string }) {
  if (type === "secure")
    return (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    );
  if (type === "clock")
    return (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    );
  if (type === "building")
    return (
      <>
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v8Z" />
        <path d="M18 20h2a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2Z" />
      </>
    );
  return (
    <>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87" />
    </>
  );
}

export default function QuoteFeaturesSection({
  data,
}: {
  data: QuoteFeaturesData;
}) {
  return (
    <section className="quote-features-section bg-bg-alt section-space">
      <div className="section-container section-shell">
        <div className="grid-responsive-4 quote-features-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [background-color:var(--color-surface)] [border:1px_solid_var(--color-border)] [border-radius:16px] [box-shadow:0_4px_24px_rgba(0,0,0,0.03)] [padding:32px]">
          {data.features.map((feature) => (
            <div
              key={feature.title}
              className="feature-item quote-feature-item [display:flex] [align-items:center] [gap:20px] max-[992px]:[border-right:none] max-[992px]:[padding:0]"
            >
              <div className="quote-feature-icon-wrap [width:64px] [height:64px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <QuoteIcon type={feature.icon} />
                </svg>
              </div>
              <div>
                <div className="quote-feature-title [font-weight:700] [margin-bottom:6px] [font-size:1.05rem] [color:var(--color-text)]">
                  {feature.title}
                </div>
                <div className="quote-feature-desc [font-size:0.9rem] [color:var(--color-text-light)] [line-height:1.5]">
                  {feature.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
