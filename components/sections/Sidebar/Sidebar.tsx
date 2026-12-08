import Link from "next/link";
import type { SidebarData, SidebarSettings } from "@/type/section";

export default function Sidebar({
  data,
  settings,
  type = "blog",
}: {
  data: SidebarData;
  settings: SidebarSettings;
  type?: "blog" | "service";
}) {
  const categories =
    type === "service"
      ? (data.services ?? []).slice(0, 6)
      : (data.blogCategories ?? []);
  const serviceBase = settings.detailBasePath ?? "";
  const blogBase = settings.listingUrl ?? "";
  const queryKey = settings.queryKey ?? "";
  return (
    <div className="sidebar-container [padding:32px] [background-color:var(--color-surface)] [border-radius:8px] [border:1px_solid_var(--color-border)] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)]">
      <div className="sidebar-widget [margin-bottom:24px]">
        <h3 className="sidebar-title [font-size:1.2rem] [margin-bottom:8px] [font-weight:700] [text-transform:uppercase] [letter-spacing:0.05em]">
          {settings.title}
        </h3>
        <div className="sidebar-divider [width:40px] [height:2px] [background-color:var(--color-accent)] [margin-bottom:24px]" />
        <ul className="sidebar-list [list-style:none] [padding:0] [margin:0] [display:flex] [flex-direction:column] [gap:16px]">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={
                  type === "service"
                    ? `${serviceBase}/${cat.id}`
                    : `${blogBase}?${queryKey}=${cat.id}`
                }
                className="sidebar-link [display:flex] [justify-content:space-between] [color:var(--color-text-light)] [font-size:0.95rem] [text-decoration:none]"
              >
                <span className="sidebar-link-inner [display:flex] [align-items:center] [gap:8px] [transition:color_0.2s] hover:[color:var(--color-accent)]">
                  <span className="sidebar-link-icon [color:var(--color-accent)]">
                    »
                  </span>
                  {cat.title}
                </span>
                {type === "blog" && "count" in cat && cat.count && (
                  <span>({cat.count})</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
