import type { CtaBannerData, ContactData } from "@/type/section";
import React from "react";

export default function CtaBanner({
  data,
  contact,
}: {
  data: CtaBannerData;
  contact?: ContactData;
}) {
  const titleStart = data.titleStart;
  const titleHighlight = data.titleHighlight;
  const description = data.description;
  const phone = data.phone || contact?.phone1;
  const phoneLink = data.phoneLink || `tel:${phone}`;

  return (
    <>
      <div className="cta-banner flex-responsive cta-banner-container [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [background-color:var(--color-accent-soft)] [border:1px_solid_var(--color-border)] [border-radius:8px] [padding:32px_40px] [align-items:center] [justify-content:space-between] [flex-wrap:wrap] [gap:24px] max-[768px]:[text-align:center] max-[768px]:[padding:24px]">
        <div className="cta-banner-content flex-responsive cta-banner-content-inner [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [align-items:center] [gap:24px] [text-align:center] max-[768px]:[text-align:center]">
          <div className="cta-icon-center [width:64px] [height:64px] [background-color:var(--color-surface)] [border-radius:50%] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0] [box-shadow:0_4px_15px_rgba(var(--accent-rgb),0.1)] max-[768px]:[margin:0_auto]">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </div>
          <div>
            <h3 className="cta-banner-title [font-size:1.4rem] [font-weight:700] [color:var(--color-text)] [margin-bottom:8px]">
              {titleStart}{" "}
              <span className="cta-banner-title-highlight [color:var(--color-accent)]">
                {titleHighlight}
              </span>
            </h3>
            <p className="cta-banner-desc [color:var(--color-text-light)] [font-size:0.95rem] [margin:0]">
              {description}
            </p>
          </div>
        </div>

        <a
          href={phoneLink}
          className="cta-banner-phone-link [display:inline-flex] [align-items:center] [gap:10px] [background-color:var(--color-surface)] [border:1px_solid_var(--color-accent)] [color:var(--color-accent)] [padding:12px_24px] [border-radius:4px] [font-weight:600] [font-size:1.05rem] [text-decoration:none] [white-space:nowrap]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          {phone}
        </a>
      </div>
    </>
  );
}
