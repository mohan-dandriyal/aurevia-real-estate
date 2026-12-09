import { Download } from "lucide-react";
import type { BrochureData } from "@/type/section";
import { Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function BrochureListSection({ data }: { data: BrochureData }) {
  return (
    <Stagger as="ul" className="brochure-grid" gap={0.1}>
      {data.brochures.map((brochure) => (
        <StaggerItem as="li" key={brochure.title} lift sheen className="brochure-card group">
          <div className="brochure-card-photo">
            <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.07]">
              <HomeImage src={brochure.image} alt={brochure.title} sizes="(min-width: 1024px) 22vw, (min-width: 480px) 40vw, 95vw" />
            </div>
          </div>
          <div className="brochure-card-copy">
            <h3>{brochure.title}</h3>
            <p>{brochure.desc}</p>
            <a
              href={brochure.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="home-text-link group/dl"
            >
              <Download size={16} aria-hidden="true" className="transition-transform duration-300 group-hover/dl:translate-y-0.5" />
              {data.downloadLabel}
              <span className="sr-only"> {brochure.title} (opens in a new tab)</span>
            </a>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
