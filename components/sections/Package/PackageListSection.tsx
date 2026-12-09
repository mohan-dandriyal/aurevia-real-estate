import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { PackageData } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";

export default function PackageListSection({ data }: { data: PackageData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.ui.subtitle} title={data.ui.title} />
        <Stagger as="ul" className="pkg-grid" gap={0.12}>
          {data.packages.map((pkg) => (
            <StaggerItem
              as="li"
              key={pkg.name}
              lift
              sheen
              className={`pkg-card ${pkg.recommended ? "is-featured" : ""}`}
            >
              <div className="pkg-card-top">
                <h3>{pkg.name}</h3>
                {pkg.recommended && <span className="pkg-badge">Most popular</span>}
              </div>
              <p className="pkg-price">
                <span>{data.ui.priceFormat.replace("{price}", String(pkg.price))}</span>
                <small>{data.ui.periodSuffix}</small>
              </p>
              <ul className="pkg-features">
                {pkg.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={data.ui.chooseUrl} className="pkg-choose button-hover">
                {data.ui.chooseText}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
