import type { ContactData, MapSettingsData, CtaBannerData } from "@/type/section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { SectionHeader } from "@/components/common/Motion";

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
    <div className="section-shell">
      <SectionHeader kicker={contact.ui.visitLabel} title={`${settings.prefix} ${settings.title}`} />
      <div className="detail-map map-section-frame">
        <iframe
          title={contact.mapLocationName}
          loading="lazy"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
        />
      </div>
      <div className="mt-6 sm:mt-8">
        <CtaBanner data={cta} contact={contact} />
      </div>
    </div>
  );
}
