import type { BlogItem, RecentPostsSettings } from "@/type/section";
import Link from "next/link";

export default function RecentPostsSidebarWidget({
  blogs,
  data,
}: {
  blogs: BlogItem[];
  data: RecentPostsSettings;
}) {
  if (!blogs.length) return null;
  return (
    <div className="recent-posts-sidebar [padding:32px] [background-color:var(--color-surface)] [border-radius:8px] [border:1px_solid_var(--color-border)] [margin-top:40px]">
      <h3 className="recent-posts-title [font-size:1.2rem] [margin-bottom:8px] [font-weight:700] [text-transform:uppercase] [letter-spacing:0.05em]">
        {data.title}
      </h3>
      <div className="recent-posts-divider [width:40px] [height:2px] [background-color:var(--color-accent)] [margin-bottom:24px]" />
      <div className="recent-posts-list [display:flex] [flex-direction:column] [gap:20px]">
        {blogs.slice(0, 3).map((blog) => (
          <Link
            href={`${data.detailBasePath}/${blog.id}`}
            key={blog.id}
            className="recent-post-item [display:flex] [gap:16px] [align-items:center] [text-decoration:none]"
          >
            <div>
              <div className="recent-post-date [font-size:0.75rem] [color:var(--color-accent)] [margin-bottom:4px]">
                {blog.date}
              </div>
              <h4 className="recent-post-title [font-size:0.95rem] [line-height:1.4] [color:var(--color-text)]">
                {blog.title.length > 40
                  ? `${blog.title.substring(0, 40)}...`
                  : blog.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
