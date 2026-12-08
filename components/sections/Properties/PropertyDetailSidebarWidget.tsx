import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PropertyItem, PropertyDetailSidebarData } from "@/type/section";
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
    <aside className="grid min-w-0 gap-5 border border-border bg-bg-alt p-5 sm:p-7 lg:sticky lg:top-24">
      <div>
        <p className="section-kicker">{data.saleBadge}</p>
        <h2 className="mt-2">{property.price}</h2>
      </div>
      <dl className="text-sm">
        {metrics.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3 border-t border-border py-3">
            <dt className="text-text-light">{label}</dt>
            <dd className="text-right font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-3">
        <Link href={data.contactUrl} className={pill}>
          {data.offerText}<ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <Link href={data.contactUrl} className="py-2 text-center text-sm font-bold text-accent underline underline-offset-4">
          {data.contactText}
        </Link>
      </div>
    </aside>
  );
}
