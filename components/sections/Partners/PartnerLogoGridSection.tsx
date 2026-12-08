import Image from "next/image";
import type { PartnerData } from "@/type/section";
import { kicker, shell } from "@/components/sections/Home/HomeStyles";
import { Reveal } from "@/components/sections/Home/HomeMotion";

export default function PartnerLogoGridSection({
  data,
}: {
  data: PartnerData;
}) {
  return (
    <section
      aria-labelledby="partners-heading"
      className="border-b border-border bg-bg-alt section-space"
    >
      <div
        className={`${shell} grid items-start gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-14`}
      >
        <Reveal className="border-t border-border pt-5 lg:pt-7">
          <p className={kicker}>{data.ui.subtitle}</p>
          <h2 id="partners-heading" className="mt-4 max-w-[17ch]">
            {data.ui.title}
          </h2>
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-text-light sm:text-base">
            {data.ui.description}
          </p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-px border border-border bg-border">
          {data.partners.map((partner, index) => (
            <li key={partner.id} className="bg-surface">
              <Reveal
                delay={index * 0.06}
                className="group flex h-full flex-col"
              >
                <div className="grid min-h-28 place-items-center p-4 sm:min-h-44 sm:p-8">
                  <div className="relative h-12 w-full max-w-40 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 sm:h-16">
                    <Image
                      src={`${data.logoBasePath}/${partner.filename}`}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 40vw, 160px"
                      className="object-contain"
                    />
                  </div>
                </div>
                <p className="mt-auto border-t border-border px-3 py-3 text-center text-xs font-bold text-text sm:text-sm">
                  {partner.name}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
