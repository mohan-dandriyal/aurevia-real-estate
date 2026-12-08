import type { PropertyItem } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { imageZoom, shell } from "../Home/HomeStyles";

export default function PropertyDetailGallerySection({
  property,
  photoLabel,
}: {
  property: PropertyItem;
  photoLabel: string;
}) {
  const [featured, ...gallery] = [...new Set(property.gallery)]
    .filter((image) => image !== property.image)
    .slice(0, 4);

  if (!featured) return null;

  const photoAlt = (number: number) =>
    photoLabel.replace("{title}", () => property.title).replace("{number}", String(number));

  return (
    <section
      className="border-b border-border bg-bg-light section-space"
      aria-label={property.title}
    >
      <div className={`${shell} grid gap-3 ${gallery.length ? "md:grid-cols-[1.45fr_1fr]" : ""}`}>
        <Reveal className="group relative aspect-[1.8] overflow-hidden rounded-lg bg-bg-alt md:aspect-auto md:min-h-[390px]">
          <Photo
            src={featured}
            alt={photoAlt(1)}
            sizes={gallery.length ? "(max-width: 767px) 95vw, 55vw" : "95vw"}
            className={imageZoom}
          />
        </Reveal>
        {gallery.length > 0 && (
          <div className={`grid gap-3 ${gallery.length > 1 ? "grid-cols-2" : ""}`}>
            {gallery.map((image, index) => (
              <Reveal
                key={image}
                delay={index * 0.05}
                className="group relative aspect-[1.4] overflow-hidden rounded-md bg-bg-alt"
              >
                <Photo
                  src={image}
                  alt={photoAlt(index + 2)}
                  sizes={gallery.length > 1 ? "(max-width: 767px) 46vw, 22vw" : "(max-width: 767px) 95vw, 40vw"}
                  className={imageZoom}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
