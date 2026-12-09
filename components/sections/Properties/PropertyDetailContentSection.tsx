import { Bath, BedDouble, Maximize } from "lucide-react";
import type { PropertyItem, PropertyDetailContentData } from "@/type/section";
import { FadeUp, SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";

export default function PropertyDetailContentSection({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailContentData;
}) {
  const paragraphs = property.description.split("\n\n");
  const facts = [
    { icon: Maximize, value: `${property.sqft.toLocaleString("en-US")} ${data.sqftSuffix.trim()}` },
    { icon: BedDouble, value: `${property.beds} ${data.bedsLabel}` },
    { icon: Bath, value: `${property.baths} ${data.bathsLabel}` },
  ];

  return (
    <div className="detail-panel prop-detail-wrapper">
      <SplitHeading text={property.address} className="detail-panel-title" />

      <Stagger as="ul" className="detail-facts" gap={0.08}>
        {facts.map(({ icon: Icon, value }) => (
          <StaggerItem as="li" key={value} lift>
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            {value}
          </StaggerItem>
        ))}
      </Stagger>

      <Stagger className="detail-prose" gap={0.08}>
        {paragraphs.map((p, idx) => (
          <FadeUp as="p" key={idx}>
            {p}
          </FadeUp>
        ))}
      </Stagger>

      <div className="detail-map">
        <iframe
          title={data.mapTitle.replace("{address}", () => property.address)}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
