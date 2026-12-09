import Image from "next/image";
import type { PartnerData } from "@/type/section";
import { FadeUp, SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";

export default function PartnerLogoGridSection({ data }: { data: PartnerData }) {
  return (
    <section aria-labelledby="partners-heading" className="bg-bg-alt section-space">
      <div className="section-shell grid items-start gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <Stagger className="lg:sticky lg:top-28" amount={0.3}>
          <FadeUp as="p" className="section-kicker">{data.ui.subtitle}</FadeUp>
          <SplitHeading id="partners-heading" text={data.ui.title} className="section-heading mt-4 max-w-[14ch]" />
          <FadeUp as="p" className="mt-4 max-w-[38ch] text-sm leading-relaxed text-text-light sm:text-base">
            {data.ui.description}
          </FadeUp>
        </Stagger>

        <Stagger as="ul" className="partner-logo-grid" gap={0.07}>
          {data.partners.map((partner) => (
            <StaggerItem as="li" key={partner.id} lift sheen className="partner-logo-card group">
              <div className="grid min-h-28 place-items-center p-4 sm:min-h-44 sm:p-8">
                <div className="relative h-12 w-full max-w-40 grayscale transition-[filter,transform] duration-500 group-hover:scale-105 group-hover:grayscale-0 sm:h-16">
                  <Image
                    src={`${data.logoBasePath}/${partner.filename}`}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 40vw, 160px"
                    className="object-contain"
                  />
                </div>
              </div>
              <p>{partner.name}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
