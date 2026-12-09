"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand, Images } from "lucide-react";
import PhotoLightbox from "@/components/common/PhotoLightbox";
import type { PropertyDetailContentData, PropertyItem } from "@/type/section";
import { Stagger, StaggerItem } from "@/components/common/Motion";

const MAX_PHOTOS = 5;

export default function PropertyDetailGallerySection({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailContentData;
}) {
  const photos = [...new Set([property.image, ...property.gallery])].slice(0, MAX_PHOTOS);
  const total = photos.length;
  const [active, setActive] = useState<number | null>(null);

  const fill = (text: string, number?: number) =>
    text
      .replace("{title}", () => property.title)
      .replace("{number}", String(number ?? ""))
      .replace("{total}", String(total));

  if (!total) return null;

  return (
    <section className="bg-bg-light pt-[var(--section-padding)]" aria-label={property.title}>
      <Stagger className={`section-shell prop-gallery count-${total}`} gap={0.08}>
        {photos.map((src, index) => {
          const isLast = index === total - 1 && total > 1;
          return (
            <StaggerItem key={src} className={`prop-gallery-item ${index === 0 ? "is-featured" : ""}`}>
              <button
                type="button"
                className="prop-gallery-button group"
                onClick={() => setActive(index)}
                aria-label={fill(data.galleryOpenLabel, index + 1)}
              >
                <span className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.06]">
                  <Image
                    src={src}
                    alt={fill(data.galleryPhotoLabel, index + 1)}
                    fill
                    sizes={index === 0 ? "(max-width: 767px) 95vw, 50vw" : "(max-width: 767px) 47vw, 24vw"}
                    className="object-cover"
                    priority={index === 0}
                  />
                </span>
                <span className="prop-gallery-zoom" aria-hidden="true">
                  <Expand size={16} />
                </span>
                {isLast && (
                  <span className="prop-gallery-more" aria-hidden="true">
                    <Images size={18} />
                    {fill(data.viewAllPhotosLabel)}
                  </span>
                )}
              </button>
            </StaggerItem>
          );
        })}
      </Stagger>
      {active !== null && (
        <PhotoLightbox
          photos={photos.map((src, index) => ({
            src,
            alt: fill(data.galleryPhotoLabel, index + 1),
            title: property.title,
            kicker: property.address,
          }))}
          index={active}
          onIndexChange={setActive}
          onClose={() => setActive(null)}
          labels={{
            dialog: fill(data.lightboxLabel),
            close: data.closeLabel,
            previous: data.prevLabel,
            next: data.nextLabel,
            thumb: data.galleryOpenLabel,
          }}
        />
      )}
    </section>
  );
}
