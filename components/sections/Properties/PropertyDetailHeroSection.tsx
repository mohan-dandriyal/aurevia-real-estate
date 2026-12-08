import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { pill } from "../Home/HomeStyles";
import type { PropertyItem, PropertyDetailHeroData } from "@/type/section";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";

export default function PropertyDetailHeroSection({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailHeroData;
}) {
  return (
    <PageBanner
      data={{
        title: property.title,
        breadcrumbLabel: data.breadcrumbLabel,
        backgroundImage: property.image,
        backgroundImageAlt: "",
        breadcrumbs: [
          { label: data.homeLabel, url: data.homeUrl },
          { label: "Properties", url: "/properties" },
          { label: property.title },
        ],
      }}
    >
      <p className="mt-4 text-sm text-text-light">{property.address}</p>
      <p className="mt-2 font-heading text-xl font-bold text-accent">{property.price}</p>
      <Link href="/book" className={pill + " mt-5"}>
        Book a viewing<ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </PageBanner>
  );
}
