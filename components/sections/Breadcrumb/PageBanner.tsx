import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PageBannerData } from "@/type/section";


export default function PageBanner({ data, children }: { data: PageBannerData; children?: ReactNode }) {
  const { backgroundImage, backgroundImageAlt, breadcrumbLabel, breadcrumbs, title } = data;

  return (
    <section className="property-page-banner">
      <div
        className="property-page-banner-grid section-shell grid"
      >
        <div
          className="property-page-banner-copy"
        >
          <nav
            aria-label={breadcrumbLabel}
            className="mb-4 flex flex-wrap items-center gap-2 text-[.72rem] font-bold uppercase tracking-[.14em] [overflow-wrap:anywhere] sm:text-xs"
          >
            {breadcrumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="contents">
                {index > 0 && (
                  <ChevronRight size={13} className="shrink-0 text-text-light" aria-hidden="true" />
                )}
                {crumb.url ? (
                  <Link href={crumb.url} className="text-text hover:text-accent hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-accent">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="[overflow-wrap:anywhere]">
            {title}
          </h1>
          {children}
        </div>
        {backgroundImage && (
          <div
            className="property-page-banner-media relative overflow-hidden"
          >
            <Image
              src={backgroundImage}
              alt={backgroundImageAlt ?? ""}
              fill
              sizes="100vw"
              className="object-cover"
              loading="eager"
              unoptimized={/^https?:/.test(backgroundImage)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
