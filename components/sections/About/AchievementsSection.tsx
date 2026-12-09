import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/common/CountUp";
import type { AchievementsData } from "@/type/section";
import { FadeUp, SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";
import { pill } from "../Home/HomeStyles";

export default function AchievementsSection({ data }: { data: AchievementsData }) {
  return (
    <section className="company-achievements section-space">
      <div className="section-shell">
        <Stagger as="header" className="company-achievements-heading" amount={0.4}>
          <div>
            <FadeUp as="p" className="section-kicker">{data.tagline}</FadeUp>
            <SplitHeading text={data.title} className="section-heading mt-3" />
          </div>
          <FadeUp>
            <Link href={data.ctaUrl} className={pill}>
              {data.ctaText}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </FadeUp>
        </Stagger>
        <Stagger as="dl" className="company-achievements-grid" gap={0.1}>
          {data.stats.map((stat) => (
            <StaggerItem key={stat.label} lift sheen className="company-achievements-stat">
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} />
                {stat.suffix}
                {stat.symbol}
              </dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
