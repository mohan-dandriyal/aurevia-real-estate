import Link from "next/link";
import { BookOpen, ChevronRight, Compass, Home, Shield, Users, Wrench } from "lucide-react";
import type { SitemapGroup } from "@/type/section";
import { Stagger, StaggerItem } from "@/components/common/Motion";

const icons = [Home, Wrench, Users, BookOpen, Shield];

export default function SitemapListSection({ sitemapGroups }: { sitemapGroups: SitemapGroup[] }) {
  return (
    <Stagger as="ul" className="sitemap-grid" gap={0.08}>
      {sitemapGroups.map((group, index) => {
        const Icon = icons[index] ?? Compass;
        return (
          <StaggerItem as="li" key={group.title} lift sheen className="sitemap-card group">
            <span className="sitemap-card-icon" aria-hidden="true">
              <Icon size={20} strokeWidth={1.6} className="transition-transform duration-500 group-hover:scale-110" />
            </span>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={`${link.url}-${link.label}`}>
                  <Link href={link.url} className="group/link">
                    <ChevronRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
