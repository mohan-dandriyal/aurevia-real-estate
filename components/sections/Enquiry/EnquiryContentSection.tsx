import type { EnquiryIntroData } from "@/type/section";
import { FadeUp, ParallaxFrame, SplitHeading, Stagger } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function EnquiryContentSection({ data }: { data: EnquiryIntroData }) {
  return (
    <Stagger className="consult-intro" amount={0.15}>
      <FadeUp as="p" className="section-kicker">{data.tagline}</FadeUp>
      <SplitHeading
        text={`${data.titleStart} ${data.titleMiddle} ${data.titleHighlight}`}
        className="section-heading mt-3"
      />
      <FadeUp as="p" className="mt-5 max-w-prose text-sm leading-relaxed text-text-light">{data.description1}</FadeUp>
      <FadeUp as="p" className="mt-3 max-w-prose text-sm leading-relaxed text-text-light">{data.description2}</FadeUp>
      <ParallaxFrame range={6} className="consult-intro-photo">
        <HomeImage src={data.image} alt={data.imageAlt} sizes="(min-width: 900px) 40vw, 95vw" />
      </ParallaxFrame>
    </Stagger>
  );
}
