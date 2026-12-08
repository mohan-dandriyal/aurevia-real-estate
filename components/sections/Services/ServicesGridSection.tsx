import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServicesOverviewData, ServiceItem } from "@/type/section";
import { Photo } from "../Home/HomeMotion";

export default function ServicesGridSection({
  data,
  services = [],
}: {
  data: ServicesOverviewData;
  services?: ServiceItem[];
}) {
  return (
    <section className="section-shell section-space service-directory">
      <div className="service-directory-intro">
        <h2 className="section-heading">How we can help</h2>
        <p>{data.description}</p>
      </div>
      <ul className="service-directory-links">
        {services.map((service) => (
          <li key={service.id}>
            <Link href={`${data.detailBasePath}/${service.id}`} className="group">
              <div className="service-directory-photo">
                <Photo src={service.image} alt="" sizes="(max-width: 639px) 95vw, 48vw" />
              </div>
              <div className="service-directory-caption">
                <div><h3>{service.title}</h3><p>{service.desc}</p></div>
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
