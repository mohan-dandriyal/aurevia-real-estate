import { Star } from "lucide-react";
import type { TestimonialData } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";

export default function TestimonialGridSection({ data }: { data: TestimonialData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.gridSubtitle} title={data.gridTitle} description={data.gridDescription} />
        <Stagger className="home-quotes testimonial-wall" gap={0.1}>
          {data.testimonials.map((t) => (
            <StaggerItem as="figure" key={t.id} lift sheen className="group">
              <span aria-hidden="true" className="testimonial-mark">
                ”
              </span>
              <blockquote>“{t.content}”</blockquote>
              <figcaption>
                <span className="testimonial-rating" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={14} aria-hidden="true" fill={i < t.rating ? "currentColor" : "none"} />
                  ))}
                </span>
                {t.name}
                <span>{t.role}</span>
              </figcaption>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
