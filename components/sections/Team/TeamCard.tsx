import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TeamData } from "@/type/section";
import { StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

type Member = TeamData["teams"][number];

/** Portrait card with a plum caption — the same treatment as the home page journey cards. */
export default function TeamCard({ member, href }: { member: Member; href: string }) {
  return (
    <StaggerItem as="li" lift sheen className="team-card">
      <Link href={href} className="team-card-link group">
        <div className="team-card-photo">
          <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.07]">
            <HomeImage src={member.image} alt={member.name} sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
        </div>
        <div className="team-card-caption">
          <div className="min-w-0">
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
          <ArrowUpRight className="team-card-arrow" size={18} aria-hidden="true" />
        </div>
      </Link>
    </StaggerItem>
  );
}
