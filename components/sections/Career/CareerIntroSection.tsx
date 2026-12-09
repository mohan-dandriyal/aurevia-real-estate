import { Heart, TrendingUp, Star, Users } from "lucide-react";
import type { CareerIntroData } from "@/type/section";
import { FadeUp, ParallaxFrame, SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

const icons = { users: Users, growth: TrendingUp, star: Star } as const;

export default function CareerIntroSection({ data }: { data: CareerIntroData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell company-story">
        <Stagger className="company-story-copy" amount={0.2}>
          <FadeUp as="p" className="section-kicker">{data.tagline}</FadeUp>
          <SplitHeading text={data.title} className="section-heading mt-3" />
          <FadeUp as="p" className="mt-5 max-w-prose text-text-light">{data.description}</FadeUp>
          <ul className="perk-grid">
            {data.perks.map((perk) => {
              const Icon = icons[perk.icon as keyof typeof icons] ?? Heart;
              return (
                <StaggerItem as="li" key={perk.title} lift sheen className="perk-card group">
                  <span className="perk-card-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} className="transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <h3>{perk.title}</h3>
                  <p>{perk.desc}</p>
                </StaggerItem>
              );
            })}
          </ul>
        </Stagger>
        <ParallaxFrame wipe="left" className="company-story-photo career-intro-photo">
          <HomeImage src={data.image} alt={data.imageAlt} sizes="(min-width: 900px) 48vw, 95vw" />
        </ParallaxFrame>
      </div>
    </section>
  );
}
