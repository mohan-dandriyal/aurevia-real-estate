import { Check } from "lucide-react";
import type { ServiceItem, ServiceDetailSettingsData } from "@/type/section";
import { FadeUp, ParallaxFrame, SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function ServiceDetailContentSection({
  service,
  data,
}: {
  service: ServiceItem;
  data: ServiceDetailSettingsData;
}) {
  if (!service) return null;

  return (
    <div className="detail-panel service-detail-wrapper">
      <ParallaxFrame range={6} className="detail-hero-photo">
        <HomeImage src={service.detailImage} alt={service.title} sizes="(min-width: 1024px) 66vw, 95vw" />
      </ParallaxFrame>

      <Stagger className="detail-prose" gap={0.08}>
        <FadeUp as="p">{service.description1}</FadeUp>
        <FadeUp as="p">{service.description2}</FadeUp>
      </Stagger>

      <Stagger className="detail-callout" gap={0.07}>
        <SplitHeading as="h3" text={data.benefitsTitle} className="detail-subtitle" />
        <FadeUp as="p" className="mt-3 text-text-light">{data.benefitsDescription}</FadeUp>
        <ul className="detail-checklist">
          {service.benefits.map((item) => (
            <FadeUp as="li" key={item}>
              <span aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              {item}
            </FadeUp>
          ))}
        </ul>
      </Stagger>

      <section aria-labelledby="service-process-title" className="mt-8">
        <SplitHeading as="h3" id="service-process-title" text={data.processTitle} className="detail-subtitle" />
        <p className="mb-5 mt-3 text-sm leading-relaxed text-text-light">{service.processDesc}</p>
        <Stagger as="ol" className="detail-steps" gap={0.1}>
          {service.processSteps.map((step, index) => (
            <StaggerItem as="li" key={step.title} lift className="group">
              <span className="home-journey-badge" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-sm leading-relaxed text-text-light">{data.closingText}</p>
      </section>
    </div>
  );
}
