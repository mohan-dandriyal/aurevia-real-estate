import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SidebarData, SidebarSettings } from "@/type/section";
import { FadeUp, Stagger } from "@/components/common/Motion";

export default function Sidebar({
  data,
  settings,
  type = "blog",
}: {
  data: SidebarData;
  settings: SidebarSettings;
  type?: "blog" | "service";
}) {
  const categories = type === "service" ? (data.services ?? []).slice(0, 6) : (data.blogCategories ?? []);
  const serviceBase = settings.detailBasePath ?? "";
  const blogBase = settings.listingUrl ?? "";
  const queryKey = settings.queryKey ?? "";

  return (
    <Stagger as="nav" label={settings.title} className="detail-sidebar-card" gap={0.06}>
      <FadeUp as="p" className="section-kicker">{settings.title}</FadeUp>
      <ul className="sidebar-links">
        {categories.map((cat) => (
          <FadeUp as="li" key={cat.id}>
            <Link
              href={type === "service" ? `${serviceBase}/${cat.id}` : `${blogBase}?${queryKey}=${cat.id}`}
              className="group"
            >
              <span>{cat.title}</span>
              {type === "blog" && "count" in cat && cat.count ? (
                <span className="sidebar-count">{cat.count}</span>
              ) : (
                <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </Link>
          </FadeUp>
        ))}
      </ul>
    </Stagger>
  );
}
