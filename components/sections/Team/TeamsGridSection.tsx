import type { TeamData } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function TeamsGridSection({ data }: { data: TeamData }) {
  const teams = data.teams;
  return (
    <>
      <section className="teams-grid-section bg-bg-light section-space">
        <div className="section-container section-shell">
          <div className="teams-grid-header mb-8 border-b border-border pb-6 text-left">
            <div className="teams-grid-subtitle section-kicker mb-3">
              {data.ui.subtitle}
            </div>
            <h2>{data.ui.title}</h2>
          </div>

          <div className="teams-grid-container grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5">
            {teams.map((member, i: number) => (
              <div
                key={i}
                className="teams-grid-card group overflow-hidden rounded-lg border border-border bg-surface"
              >
                <div className="teams-grid-img-wrap aspect-[1.02] overflow-hidden bg-bg-alt sm:aspect-[1.2]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="teams-grid-img h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>

                <div className="teams-grid-info flex flex-wrap items-center justify-between gap-2 bg-surface p-3 text-text sm:p-5">
                  <div>
                    <h3 className="teams-grid-name font-heading text-2xl font-medium leading-tight sm:text-[1.65rem]">
                      <Link
                        href={`${data.ui.detailBasePath}/${member.id}`}
                        className="teams-grid-name-link [color:inherit] [text-decoration:none]"
                      >
                        {member.name}
                      </Link>
                    </h3>
                    <div className="teams-grid-role mt-1 text-xs text-[var(--color-accent)]">
                      {member.role}
                    </div>
                  </div>

                  <Link
                    href={`${data.ui.detailBasePath}/${member.id}`}
                    className="teams-grid-btn [width:32px] [height:32px] [border-radius:50%] [background-color:var(--color-accent)] [color:#fff] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0] [margin-top:4px]"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
