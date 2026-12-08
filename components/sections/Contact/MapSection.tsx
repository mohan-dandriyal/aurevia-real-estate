import type {
  ContactData,
  MapSettingsData,
  CtaBannerData,
} from "@/type/section";
import React from "react";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

export default function MapSection({
  contact,
  settings,
  cta,
}: {
  contact: ContactData;
  settings: MapSettingsData;
  cta: CtaBannerData;
}) {
  return (
    <>
      <div className="section-container map-section-container section-shell">
        <h2 className="map-section-heading mb-6">
          {settings.prefix}{" "}
          <span className="map-section-highlight [color:var(--color-accent)]">
            {settings.title}
          </span>
        </h2>

        <div className="map-section-iframe-box [width:100%] [height:400px] [background-color:var(--color-bg-alt)] [border-radius:8px] [overflow:hidden] [position:relative] [margin-bottom:24px]">
          <iframe
            className="map-section-iframe [width:100%] [height:100%] [border:none]"
            title={contact.mapLocationName}
            loading="lazy"
            scrolling="no"
            marginHeight={0}
            marginWidth={0}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          ></iframe>
        </div>

        <CtaBanner data={cta} contact={contact} />
      </div>
    </>
  );
}
