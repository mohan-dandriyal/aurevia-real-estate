import type { HistoryTabsData } from "@/type/section";
import { ParallaxFrame, SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function HistoryTabsSection({ data }: { data: HistoryTabsData }) {
  const cover = data.tabs.find((tab) => tab.id === data.defaultTab) ?? data.tabs[0];

  return (
    <section className="history-section bg-bg-alt section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.subtitle} title={data.title} />

        <div className={`history-layout ${cover ? "has-cover" : ""}`}>
          {cover && (
            <ParallaxFrame className="history-cover">
              <HomeImage src={cover.image} alt={cover.label} sizes="(min-width: 1024px) 50vw, 100vw" />
            </ParallaxFrame>
          )}

          <Stagger as="ol" className="history-timeline" gap={0.14}>
            {data.timeline.map((item) => (
              <StaggerItem as="li" key={item.date} lift sheen className="history-entry">
                <div className="history-entry-photo">
                  <HomeImage src={item.image} alt="" sizes="(min-width: 640px) 160px, 100vw" />
                </div>
                <div className="history-entry-copy">
                  <p className="history-entry-date">{item.date}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
