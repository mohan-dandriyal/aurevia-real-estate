import type { EnquiryFeaturesData } from "@/type/section";
import React from "react";

function FeatureIcon({ type }: { type: string }) {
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
      <path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4" />
    );
  return (
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  );
}

export default function EnquiryFeaturesSection({
  data,
}: {
  data: EnquiryFeaturesData;
}) {
  return (
    <section className="enquiry-features-section [background-color:var(--color-surface)] section-space [position:relative] [z-index:10]">
      <div className="section-container section-shell">
        <div className="grid-responsive-4 enquiry-features-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [background-color:var(--color-surface)] [border-radius:16px] [padding:32px_40px] [box-shadow:0_10px_40px_rgba(0,0,0,0.05)] [border:1px_solid_rgba(0,0,0,0.04)]">
          {data.features.map((feature, i: number) => (
            <div
              key={feature.title}
              className={`enquiry-features-item [display:flex] [align-items:center] [gap:16px] max-[992px]:[border-right:none] max-[992px]:[padding-right:0] max-[992px]:[padding-left:0] ${i !== data.features.length - 1 ? "[border-right:1px_solid_rgba(0,0,0,0.06)] [padding-right:24px]" : ""} ${i !== 0 ? "[padding-left:24px]" : ""}`}
            >
              <div className="enquiry-features-icon-wrap [width:48px] [height:48px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.08)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <FeatureIcon type={feature.icon} />
                </svg>
              </div>
              <div>
                <div className="enquiry-features-title [font-weight:700] [margin-bottom:4px] [font-size:0.95rem] [color:var(--color-text)]">
                  {feature.title}
                </div>
                <div className="enquiry-features-desc [font-size:0.85rem] [color:var(--color-text-light)] [line-height:1.4]">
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
