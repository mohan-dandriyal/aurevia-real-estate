import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import type { CtaBannerData, ContactData } from "@/type/section";
import { FadeUp, SplitHeading, Stagger } from "@/components/common/Motion";

/** Plum call-to-action band, matching the home page "advisory" section. */
export default function CtaBanner({
  data,
  contact,
  link = { href: "/contact", label: "Send a message" },
}: {
  data: CtaBannerData;
  contact?: ContactData;
  link?: { href: string; label: string };
}) {
  const phone = data.phone || contact?.phone1;
  const phoneLink = data.phoneLink || `tel:${phone}`;

  return (
    <Stagger className="cta-banner" amount={0.35}>
      <span className="cta-banner-glow" aria-hidden="true" />
      <div className="cta-banner-copy">
        <FadeUp as="p" className="section-kicker">Talk to an advisor</FadeUp>
        <SplitHeading as="h2" text={`${data.titleStart} ${data.titleHighlight}`} className="cta-banner-title" />
        <FadeUp as="p" className="cta-banner-desc">{data.description}</FadeUp>
      </div>
      <FadeUp className="cta-banner-actions">
        {phone && (
          <a href={phoneLink} className="cta-banner-phone-link">
            <span className="cta-banner-ring" aria-hidden="true">
              <Phone size={18} />
            </span>
            {phone}
          </a>
        )}
        <Link href={link.href} className="home-text-link group">
          {link.label}
          <ArrowUpRight
            size={17}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </FadeUp>
    </Stagger>
  );
}
