import { Globe2 } from "lucide-react";
import type { AboutStoryData } from "@/type/section";
import { FadeUp, ParallaxFrame, SplitHeading, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function AboutWeAreSection({ data }: { data: AboutStoryData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell company-story">
        <Stagger className="company-story-copy" amount={0.25}>
          <FadeUp as="p" className="section-kicker">{data.tagline}</FadeUp>
          <SplitHeading text={data.title} className="section-heading mt-3" />
          <FadeUp as="p" className="mt-4 max-w-prose text-text-light">{data.description}</FadeUp>
          <div className="company-story-facts">
            <StaggerItem lift sheen className="company-story-fact">
              <p className="company-story-number">{data.experienceYears}</p>
              <p className="mt-2 text-sm font-semibold" dangerouslySetInnerHTML={{ __html: data.experienceText }} />
            </StaggerItem>
            <StaggerItem lift sheen className="company-story-fact">
              <Globe2 size={26} className="mb-2 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold">{data.worldwideServicesLabel}</h3>
              <p className="mt-2 text-sm text-text-light">{data.worldwideServicesDescription}</p>
            </StaggerItem>
          </div>
        </Stagger>
        <ParallaxFrame wipe="left" className="company-story-photo">
          <HomeImage src={data.image1} alt={data.ui.image1Alt} sizes="(min-width: 900px) 48vw, 95vw" />
        </ParallaxFrame>
      </div>
    </section>
  );
}
