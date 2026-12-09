"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Bath, BedDouble, Maximize } from "lucide-react";
import type { PropertyCatalogData } from "@/type/section";
import { Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function PropertyListSection({ data }: { data: PropertyCatalogData }) {
  const { properties, ui } = data;
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(properties.length / ui.itemsPerPage));
  const visible = properties.slice((page - 1) * ui.itemsPerPage, page * ui.itemsPerPage);

  return (
    <div className="min-w-0">
      <Stagger key={page} as="ul" className="catalog-results-list" gap={0.09} amount={0.05}>
        {visible.map((property, index) => (
          <StaggerItem as="li" key={property.id} lift sheen>
            <Link href={`${ui.detailBasePath}/${property.id}`} className="prop-list-card catalog-result group">
              <div className="catalog-result-image relative overflow-hidden bg-bg-alt">
                <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.08]">
                  <HomeImage
                    src={property.image}
                    sizes={index === 0 ? "(max-width: 959px) 95vw, 60vw" : "(max-width: 639px) 95vw, 45vw"}
                  />
                </div>
                <span className="catalog-result-price">{property.price}</span>
              </div>
              <div className="catalog-result-copy flex flex-1 flex-col gap-3 p-4 lg:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="home-label mb-2">{property.location}</p>
                    <h2>{property.title}</h2>
                  </div>
                  <span className="inner-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <p className="text-sm text-text-light">{property.address}</p>
                <ul className="catalog-result-facts mt-auto">
                  <li>
                    <Maximize size={15} aria-hidden="true" />
                    {property.sqft.toLocaleString("en-US")} sq ft
                  </li>
                  <li>
                    <BedDouble size={15} aria-hidden="true" />
                    {property.beds} {ui.bedsSuffix}
                  </li>
                  <li>
                    <Bath size={15} aria-hidden="true" />
                    {property.baths} {ui.bathsSuffix}
                  </li>
                </ul>
                <p className="sr-only">
                  {ui.priceLabel}: {property.price}
                </p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
      {pageCount > 1 && (
        <nav aria-label={ui.paginationLabel} className="inner-pagination">
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              type="button"
              key={index}
              aria-current={page === index + 1 ? "page" : undefined}
              onClick={() => setPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button type="button" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
            {ui.nextPageLabel}
          </button>
        </nav>
      )}
    </div>
  );
}
