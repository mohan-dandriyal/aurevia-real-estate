import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogItem, RecentPostsSettings } from "@/type/section";
import { FadeUp, Stagger } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function RecentPostsSidebarWidget({ blogs, data }: { blogs: BlogItem[]; data: RecentPostsSettings }) {
  if (!blogs.length) return null;

  return (
    <Stagger className="detail-sidebar-card" gap={0.08}>
      <FadeUp as="p" className="section-kicker">{data.title}</FadeUp>
      <ul className="recent-post-list">
        {blogs.slice(0, 3).map((blog) => (
          <FadeUp as="li" key={blog.id}>
            <Link href={`${data.detailBasePath}/${blog.id}`} className="recent-post group">
              <span className="recent-post-photo">
                <span className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110">
                  <HomeImage src={blog.image} sizes="72px" />
                </span>
              </span>
              <span className="min-w-0">
                <span className="home-label block">{blog.date}</span>
                <span className="recent-post-title">{blog.title}</span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </FadeUp>
        ))}
      </ul>
    </Stagger>
  );
}
