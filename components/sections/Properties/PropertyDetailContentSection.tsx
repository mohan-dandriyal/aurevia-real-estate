import type { PropertyItem, PropertyDetailContentData } from "@/type/section";
import React from "react";

export default function PropertyDetailContentSection({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailContentData;
}) {
  const paragraphs = property.description.split("\n\n");

  return (
    <>
      <div className="prop-detail-wrapper min-w-0 rounded-lg border border-border bg-surface p-5 sm:p-7 lg:p-9">
        <h2 className="prop-detail-heading prop-heading [font-weight:700] [margin-bottom:24px] [color:var(--color-text)]">
          {property.address}
        </h2>
        <div className="heading-decorator [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]">
          <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div>
          <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div>
        </div>

        {/* Metrics Row */}
        <div className="prop-detail-stats mb-7 flex flex-wrap items-center gap-2 border-y border-border py-4 sm:gap-5">
          <div className="prop-detail-stat-item prop-stat-item [display:flex] [align-items:center] [gap:8px] [font-weight:600] [color:var(--color-text)]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            {property.sqft}
            {data.sqftSuffix}
          </div>
          <div className="prop-detail-stat-item prop-stat-item [display:flex] [align-items:center] [gap:8px] [font-weight:600] [color:var(--color-text)]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            {property.beds} {data.bedsLabel}
          </div>
          <div className="prop-detail-stat-item prop-stat-item [display:flex] [align-items:center] [gap:8px] [font-weight:600] [color:var(--color-text)]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <path d="M2 12h20M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6M9 5a3 3 0 0 1 6 0v7H9V5z" />
            </svg>
            {property.baths} {data.bathsLabel}
          </div>
        </div>

        {/* Description */}
        <div className="prop-detail-desc-container [margin-bottom:40px]">
          {paragraphs.map((p: string, idx: number) => (
            <p
              key={idx}
              className="prop-detail-desc-paragraph [color:var(--color-text-light)] [font-size:1rem] [line-height:1.8] [margin-bottom:20px]"
            >
              {p}
            </p>
          ))}
        </div>

        {/* Google Map */}
        <div className="prop-detail-map-wrapper mt-7 aspect-[1.8] w-full overflow-hidden rounded-lg border border-border bg-bg-alt">
          <iframe
            title={data.mapTitle.replace("{address}", () => property.address)}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            className="prop-detail-map-iframe [border:0] [width:100%] [height:100%]"
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </>
  );
}
