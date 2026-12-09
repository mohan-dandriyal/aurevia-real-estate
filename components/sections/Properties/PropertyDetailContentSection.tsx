"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Car,
  CircleCheck,
  Flame,
  GraduationCap,
  Hash,
  Hospital,
  LandPlot,
  Layers,
  MapPin,
  Maximize,
  Navigation,
  ShoppingBag,
  Snowflake,
  Tag,
  TrainFront,
  Trees,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { PropertyItem, PropertyDetailContentData } from "@/type/section";
import { SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";

type TabId = keyof PropertyDetailContentData["tabs"];
const TAB_ORDER: TabId[] = ["overview", "details", "amenities", "nearby", "address"];

const nearbyIcons: Record<string, LucideIcon> = {
  school: GraduationCap,
  hospital: Hospital,
  transit: TrainFront,
  park: Trees,
  shopping: ShoppingBag,
  restaurant: UtensilsCrossed,
};

export default function PropertyDetailContentSection({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailContentData;
}) {
  const [tab, setTab] = useState<TabId>("overview");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const baseId = useId();
  const reduce = !!useReducedMotion();

  const paragraphs = property.description.split("\n\n");
  const L = data.detailLabels;

  const facts = [
    { icon: Maximize, value: `${property.sqft.toLocaleString("en-US")} ${data.sqftSuffix.trim()}` },
    { icon: BedDouble, value: `${property.beds} ${data.bedsLabel}` },
    { icon: Bath, value: `${property.baths} ${data.bathsLabel}` },
  ];

  const details: Array<[LucideIcon, string, string | number]> = [
    [Hash, L.propertyRef, property.propertyRef],
    [Building2, L.propertyType, property.propertyType],
    [Tag, L.status, property.status],
    [Tag, L.price, property.price],
    [Maximize, L.sqft, `${property.sqft.toLocaleString("en-US")} sq ft`],
    [LandPlot, L.lotSize, property.lotSize],
    [BedDouble, L.beds, property.beds],
    [Bath, L.baths, property.baths],
    [Layers, L.floors, property.floors],
    [Calendar, L.yearBuilt, property.yearBuilt],
    [Car, L.garage, property.garage],
    [Flame, L.heating, property.heating],
    [Snowflake, L.cooling, property.cooling],
  ];

  const address = property.addressDetails;
  const addressRows = (Object.keys(data.addressLabels) as Array<keyof typeof address>).map(
    (key) => [data.addressLabels[key], address[key]] as const,
  );

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = TAB_ORDER.indexOf(tab);
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % TAB_ORDER.length;
    if (event.key === "ArrowLeft") next = (index - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = TAB_ORDER.length - 1;
    if (next === null) return;
    event.preventDefault();
    setTab(TAB_ORDER[next]);
    tabRefs.current[TAB_ORDER[next]]?.focus();
  };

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

      <div className="prop-tabs" role="tablist" aria-label={data.tabsLabel}>
        {TAB_ORDER.map((id) => (
          <button
            key={id}
            ref={(node) => {
              tabRefs.current[id] = node;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${id}`}
            aria-controls={`${baseId}-panel-${id}`}
            aria-selected={tab === id}
            tabIndex={tab === id ? 0 : -1}
            className="prop-tab"
            onClick={() => setTab(id)}
            onKeyDown={onTabKey}
          >
            {tab === id && (
              <motion.span
                layoutId={`${baseId}-tab-pill`}
                className="prop-tab-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{data.tabs[id]}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          role="tabpanel"
          id={`${baseId}-panel-${tab}`}
          aria-labelledby={`${baseId}-tab-${tab}`}
          tabIndex={0}
          className="prop-tab-panel"
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -8 }}
          transition={{ duration: 0.3 }}
        >
          {tab === "overview" && (
            <>
              <h2 className="prop-tab-heading">{data.overviewHeading}</h2>
              <div className="detail-prose">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </>
          )}

          {tab === "details" && (
            <>
              <h2 className="prop-tab-heading">{data.detailsHeading}</h2>
              <dl className="prop-detail-grid">
                {details.map(([Icon, label, value]) => (
                  <div key={label}>
                    <dt>
                      <Icon size={16} aria-hidden="true" />
                      {label}
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {tab === "amenities" && (
            <>
              <h2 className="prop-tab-heading">{data.amenitiesHeading}</h2>
              <ul className="prop-amenities">
                {property.amenities.map((item) => (
                  <li key={item}>
                    <CircleCheck size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}

          {tab === "nearby" && (
            <>
              <h2 className="prop-tab-heading">{data.nearbyHeading}</h2>
              <ul className="prop-nearby">
                {property.nearby.map((place) => {
                  const Icon = nearbyIcons[place.category] ?? MapPin;
                  return (
                    <li key={place.name}>
                      <span className="prop-nearby-icon">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="prop-nearby-category">{place.category}</span>
                        <span className="prop-nearby-name">{place.name}</span>
                      </span>
                      <span className="prop-nearby-distance">
                        <Navigation size={13} aria-hidden="true" />
                        {place.distance}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          {tab === "address" && (
            <>
              <h2 className="prop-tab-heading">{data.addressHeading}</h2>
              <dl className="prop-detail-grid">
                {addressRows.map(([label, value]) => (
                  <div key={label}>
                    <dt>
                      <MapPin size={16} aria-hidden="true" />
                      {label}
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="detail-map">
                <iframe
                  title={data.mapTitle.replace("{address}", () => property.address)}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
