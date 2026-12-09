import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ChevronRight } from "lucide-react";
import type { PageBannerData } from "@/type/section";
import { SplitHeading } from "@/components/common/Motion";

export default function PageBanner({ data, children }: { data: PageBannerData; children?: ReactNode }) {
  const { backgroundImage, backgroundImageAlt, breadcrumbLabel, breadcrumbs, title } = data;

  return (
    <section className="property-page-banner">
      {backgroundImage && (
        <div className="property-page-banner-media">
          <Image
            src={backgroundImage}
            alt={backgroundImageAlt ?? ""}
            fill
            sizes="100vw"
            className="object-cover"
            loading="eager"
            fetchPriority="high"
            unoptimized={/^https?:/.test(backgroundImage)}
          />
        </div>
      )}

      <div className="property-page-banner-grid section-shell">
        <div className="property-page-banner-copy">
          <nav aria-label={breadcrumbLabel} className="property-page-banner-crumbs">
            {breadcrumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="contents">
                {index > 0 && <ChevronRight size={13} className="shrink-0 opacity-70" aria-hidden="true" />}
                {crumb.url ? (
                  <Link href={crumb.url} className="hover:underline hover:underline-offset-4">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <SplitHeading as="h1" onLoad delay={0.12} text={title} className="[overflow-wrap:anywhere]" />

          {children && <div className="property-page-banner-extra">{children}</div>}
        </div>

        <span className="property-page-banner-cue" aria-hidden="true">
          <ArrowDown size={18} />
        </span>
      </div>
    </section>
  );
}
