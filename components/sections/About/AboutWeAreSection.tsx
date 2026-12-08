import { Globe2 } from "lucide-react";
import type { AboutStoryData } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { heading, imageZoom, kicker, shell } from "../Home/HomeStyles";

export default function AboutWeAreSection({ data }: { data: AboutStoryData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className={`${shell} company-story`}>
        <Reveal className="company-story-copy">
          <p className={kicker}>{data.tagline}</p>
          <h2 className={`${heading} mt-3`}>{data.title}</h2>
          <p className="mt-4 max-w-prose text-text-light">{data.description}</p>
          <div className="company-story-facts">
            <div>
              <p className="company-story-number">{data.experienceYears}</p>
              <p className="mt-2 text-sm font-semibold" dangerouslySetInnerHTML={{ __html: data.experienceText }} />
            </div>
            <div>
              <Globe2 size={26} className="mb-2 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold">{data.worldwideServicesLabel}</h3>
              <p className="mt-2 text-sm text-text-light">{data.worldwideServicesDescription}</p>
            </div>
          </div>
        </Reveal>
        <Reveal image className="company-story-photo group">
          <Photo src={data.image1} alt={data.ui.image1Alt} sizes="(min-width: 900px) 48vw, 95vw" className={imageZoom} />
        </Reveal>
      </div>
    </section>
  );
}
