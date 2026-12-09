import type { PropertyItem } from "@/type/section";
import { ParallaxFrame, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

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
    <section className="bg-bg-light pt-[var(--section-padding)]" aria-label={property.title}>
      <div className={`section-shell grid gap-3 sm:gap-4 ${gallery.length ? "md:grid-cols-[1.45fr_1fr]" : ""}`}>
        <ParallaxFrame range={6} className="aspect-[1.6] rounded-[var(--site-card-radius)] bg-bg-alt md:aspect-auto md:min-h-[420px]">
          <HomeImage src={featured} alt={photoAlt(1)} sizes={gallery.length ? "(max-width: 767px) 95vw, 55vw" : "95vw"} />
        </ParallaxFrame>
        {gallery.length > 0 && (
          <Stagger className={`grid gap-3 sm:gap-4 ${gallery.length > 1 ? "grid-cols-2" : ""}`} gap={0.1}>
            {gallery.map((image, index) => (
              <StaggerItem
                key={image}
                lift
                className={`group relative aspect-[1.3] overflow-hidden rounded-[var(--site-card-radius)] bg-bg-alt ${
                  gallery.length === 3 && index === 0 ? "col-span-2 aspect-[2.2]" : ""
                }`}
              >
                <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.08]">
                  <HomeImage
                    src={image}
                    alt={photoAlt(index + 2)}
                    sizes={gallery.length > 1 ? "(max-width: 767px) 46vw, 22vw" : "(max-width: 767px) 95vw, 40vw"}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
