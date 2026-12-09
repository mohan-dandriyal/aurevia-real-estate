import type { BrochureIntroData } from "@/type/section";
import { FadeUp, ParallaxFrame, SplitHeading, Stagger } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function BrochureIntroSection({ data }: { data: BrochureIntroData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className="section-shell company-story">
        <Stagger className="company-story-copy" amount={0.3}>
          <FadeUp as="p" className="section-kicker">{data.tagline}</FadeUp>
          <SplitHeading text={`${data.titleStart} ${data.titleEnd}`} className="section-heading mt-3" />
          <FadeUp as="p" className="mt-5 max-w-[46ch] text-text-light">{data.description}</FadeUp>
        </Stagger>
        <ParallaxFrame wipe="left" className="company-story-photo">
          <HomeImage src={data.image} alt={data.imageAlt} sizes="(min-width: 900px) 48vw, 95vw" />
        </ParallaxFrame>
      </div>
    </section>
  );
}
