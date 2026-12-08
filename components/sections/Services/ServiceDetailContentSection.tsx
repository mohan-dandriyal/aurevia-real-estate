import type { ServiceItem, ServiceDetailSettingsData } from "@/type/section";
import React from "react";

export default function ServiceDetailContentSection({
  service,
  data,
}: {
  service: ServiceItem;
  data: ServiceDetailSettingsData;
}) {
  if (!service) return null;

  return (
    <>
      <div className="service-detail-wrapper min-w-0 rounded-lg border border-border bg-surface p-5 sm:p-7 lg:p-9">
        <div className="service-detail-hero aspect-[1.55] [margin-bottom:24px] [overflow:hidden]">
          <img
            src={service.detailImage}
            alt={service.title}
            className="service-detail-hero-img [width:100%] [height:100%] [object-fit:cover]"
          />
        </div>

        <div className="service-detail-text-block [color:var(--color-text-light)] [line-height:1.8] [font-size:1.05rem] [margin-bottom:24px]">
          <p className="service-detail-paragraph [margin-bottom:20px]">
            {service.description1}
          </p>
          <p>{service.description2}</p>
        </div>

        <div className="service-detail-benefits my-7 rounded-lg bg-bg-alt p-5 lg:p-7">
          <div className="service-detail-benefits-content [flex:1]">
            <h3 className="service-detail-title [font-size:1.5rem] [margin-bottom:24px]">
              {data.benefitsTitle}
            </h3>
            <p className="service-detail-desc [color:var(--color-text-light)] [margin-bottom:24px] [line-height:1.6]">
              {data.benefitsDescription}
            </p>
            <ul className="service-detail-list [list-style:none] [padding:0] [margin:0] [display:flex] [flex-direction:column] [gap:16px]">
              {service.benefits.map((item, i: number) => (
                <li
                  key={i}
                  className="service-detail-list-item [display:flex] [align-items:center] [gap:12px] [color:var(--color-text-light)]"
                >
                  <div className="service-detail-list-icon [color:var(--color-accent)] [width:24px] [height:24px] [border-radius:50%] [border:1px_solid_var(--color-accent)] [display:flex] [align-items:center] [justify-content:center]">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section
          className="border-t border-border pt-6"
          aria-labelledby="service-process-title"
        >
          <h3
            id="service-process-title"
            className="font-heading text-2xl font-bold"
          >
            {data.processTitle}
          </h3>
          <p className="mb-5 mt-3 text-sm leading-relaxed text-text-light">
            {service.processDesc}
          </p>
          <ol className="divide-y divide-border border-y border-border">
            {service.processSteps.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[auto_1fr] items-start gap-4 py-4"
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center bg-accent-soft font-heading text-sm font-bold text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-heading text-lg font-bold">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-text-light">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-text-light">
            {data.closingText}
          </p>
        </section>
      </div>
    </>
  );
}
