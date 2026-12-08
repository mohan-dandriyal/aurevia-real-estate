import type { PartnersGridData } from "@/type/section";
import React from "react";

function OrgIcon({ type }: { type: string }) {
  if (type === "building")
    return (
      <path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4" />
    );
  if (type === "layers")
    return (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    );
  if (type === "council")
    return (
      <path d="M12 2c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm1 5h-2v4H7v2h4v4h2v-4h4v-2h-4V7z" />
    );
  if (type === "home")
    return (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    );
  return <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />;
}

export default function PartnersGridSection({
  data,
}: {
  data: PartnersGridData;
}) {
  return (
    <section className="section-compact partners-section section-space bg-surface">
      <div className="section-container section-shell">
        <div className="partners-header [text-align:center] [margin-bottom:32px]">
          <div className="partners-subtitle section-kicker mb-3 justify-center">
            {data.subtitle}
          </div>
          <h2 className="partners-title [margin-bottom:24px]">{data.title}</h2>
          <div className="heading-decorator center [display:flex] [align-items:center] [gap:6px] [margin:0_auto_32px_auto] [justify-content:center]">
            <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]" />
            <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]" />
          </div>
        </div>
        <div className="grid-responsive-5 mobile-grid-2 partners-grid [display:grid] [grid-template-columns:repeat(5,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:repeat(2,_1fr)] [gap:24px] max-[768px]:[gap:12px]">
          {data.organizations.map((org) => (
            <div
              key={org.name}
              className="org-box [border:1px_solid_var(--color-border)] [border-radius:8px] [padding:32px_16px] [display:flex] [flex-direction:column] [align-items:center] [text-align:center] max-[768px]:[padding:16px_8px]"
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-text)"
                strokeWidth="1.5"
                className="org-box-icon [margin-bottom:16px] max-[768px]:[width:32px] max-[768px]:[height:32px]"
              >
                <OrgIcon type={org.icon} />
              </svg>
              <div className="org-name [font-size:0.85rem] [font-weight:600] [letter-spacing:0.05em] [color:var(--color-text-light)] max-[768px]:[font-size:0.7rem]">
                {org.name.split(" ").map((word: string, index: number) => (
                  <React.Fragment key={`${word}-${index}`}>
                    {word}
                    <br />
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
