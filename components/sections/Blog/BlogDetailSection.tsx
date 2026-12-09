import { CalendarDays, MessageCircle, UserRound } from "lucide-react";
import type { BlogItem, BlogDetailData } from "@/type/section";
import { FadeUp, ParallaxFrame, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function BlogDetailSection({ blog, data }: { blog: BlogItem; data: BlogDetailData }) {
  return (
    <article className="detail-panel blog-detail-wrapper">
      <ParallaxFrame range={6} className="detail-hero-photo">
        <HomeImage src={blog.image} alt={blog.title} sizes="(min-width: 1024px) 66vw, 95vw" />
      </ParallaxFrame>

      <Stagger as="ul" className="detail-meta" gap={0.06}>
        <FadeUp as="li">
          <UserRound size={16} aria-hidden="true" />
          {data.authorPrefix} {blog.author}
        </FadeUp>
        <FadeUp as="li">
          <CalendarDays size={16} aria-hidden="true" />
          {blog.date}
        </FadeUp>
        <FadeUp as="li">
          <MessageCircle size={16} aria-hidden="true" />
          {blog.comments} {data.commentsLabel}
        </FadeUp>
      </Stagger>

      <Stagger className="detail-prose" gap={0.08}>
        <FadeUp as="p">{data.paragraph1}</FadeUp>

        <StaggerItem as="figure" className="detail-quote">
          <span className="testimonial-mark" aria-hidden="true">
            ”
          </span>
          <blockquote>{blog.blockquote.text}</blockquote>
          <figcaption>{blog.blockquote.author}</figcaption>
        </StaggerItem>

        <FadeUp as="p">{data.paragraph2}</FadeUp>
      </Stagger>

      <Stagger className="detail-photo-pair" gap={0.12}>
        {[
          [blog.extraImage1, blog.extraImage1Alt],
          [blog.extraImage2, blog.extraImage2Alt],
        ].map(([src, alt]) => (
          <StaggerItem key={src} lift className="group relative aspect-[1.35] overflow-hidden rounded-[var(--site-card-radius)] bg-bg-alt">
            <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.07]">
              <HomeImage src={src} alt={alt} sizes="(min-width: 768px) 32vw, 95vw" />
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Stagger className="detail-prose" gap={0.08}>
        <FadeUp as="p">{data.paragraph3}</FadeUp>
      </Stagger>
    </article>
  );
}
