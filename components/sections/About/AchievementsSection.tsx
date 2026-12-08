import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/common/CountUp";
import type { AchievementsData } from "@/type/section";
import { pill } from "../Home/HomeStyles";

export default function AchievementsSection({ data }: { data: AchievementsData }) {
  return (
    <section className="company-achievements section-space">
      <div className="section-shell">
        <div className="company-achievements-heading">
          <div>
            <p className="section-kicker">{data.tagline}</p>
            <h2 className="mt-3" dangerouslySetInnerHTML={{ __html: data.title }} />
          </div>
          <Link href={data.ctaUrl} className={pill}>{data.ctaText}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <dl className="company-achievements-grid">
          {data.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd><CountUp value={stat.value} />{stat.suffix}{stat.symbol}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
