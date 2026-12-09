import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PropertyItem, PropertyDetailSidebarData } from "@/type/section";
import { FadeUp, Stagger } from "@/components/common/Motion";
import { pill } from "../Home/HomeStyles";

export default function PropertyDetailSidebarWidget({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailSidebarData;
}) {
  const metrics = [
    [data.daysLabel, property.daysOnMarket],
    [data.pricePerSqftLabel, property.pricePerSqft],
    [data.monthlyPaymentLabel, property.monthlyPayment],
  ];

  return (
    <Stagger as="aside" className="detail-sidebar-card is-dark lg:sticky lg:top-28" gap={0.08}>
      <FadeUp>
        <p className="section-kicker">{data.saleBadge}</p>
        <p className="detail-sidebar-price">{property.price}</p>
      </FadeUp>
      <FadeUp>
        <dl className="detail-sidebar-metrics">
          {metrics.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </FadeUp>
      <FadeUp className="grid gap-3">
        <Link href={data.contactUrl} className={`${pill} w-full`}>
          {data.offerText}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <Link href={data.contactUrl} className="py-2 text-center text-sm font-bold underline underline-offset-4 hover:no-underline">
          {data.contactText}
        </Link>
      </FadeUp>
    </Stagger>
  );
}
