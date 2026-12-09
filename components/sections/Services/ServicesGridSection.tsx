import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServicesOverviewData, ServiceItem } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function ServicesGridSection({
  data,
  services = [],
}: {
  data: ServicesOverviewData;
  services?: ServiceItem[];
}) {
  return (
    <section className="section-shell section-space">
      <SectionHeader kicker="Our services" title="How we can help" description={data.description} />
      <Stagger as="ul" className="service-directory-links" gap={0.1}>
        {services.map((service, index) => (
          <StaggerItem as="li" key={service.id} lift sheen>
            <Link href={`${data.detailBasePath}/${service.id}`} className="group">
              <div className="service-directory-photo">
                <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.08]">
                  <HomeImage src={service.image} sizes="(max-width: 639px) 95vw, (max-width: 1199px) 48vw, 32vw" />
                </div>
                <span className="service-directory-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="service-directory-caption">
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
                <span className="inner-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
