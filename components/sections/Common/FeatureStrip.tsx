import { Building2, Clock, Handshake, Heart, ShieldCheck, type LucideIcon } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/common/Motion";

const icons: Record<string, LucideIcon> = {
  secure: ShieldCheck,
  clock: Clock,
  building: Building2,
  handshake: Handshake,
};

/** Row of reassurance features (Book, Quote pages) in the home page card style. */
export default function FeatureStrip({
  features,
  fallbackIcon = Heart,
}: {
  features: Array<{ icon: string; title: string; desc: string }>;
  fallbackIcon?: LucideIcon;
}) {
  return (
    <section className="bg-bg-alt section-space">
      <div className="section-shell">
        <Stagger as="ul" className="feature-strip" gap={0.09}>
          {features.map((feature) => {
            const Icon = icons[feature.icon] ?? fallbackIcon;
            return (
              <StaggerItem as="li" key={feature.title} lift sheen className="feature-strip-card group">
                <span className="feature-strip-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.6} className="transition-transform duration-500 group-hover:scale-110" />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
