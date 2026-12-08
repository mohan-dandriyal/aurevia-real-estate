"use client";
import type { TeamData } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function TeamSection({ data }: { data: TeamData }) {
  return (
    <>
      <section className="team-home-section bg-bg-light section-space">
        <div className="section-container section-shell">
          <div className="team-home-header about-section-header text-left">
            <div className="team-home-subtitle section-kicker mb-3">
              {data.subtitle}
            </div>
            <h2 className="team-home-title [font-weight:800] text-text">
              {data.title}
            </h2>
          </div>

          <div className="team-home-grid grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {data.teams.slice(0, 4).map((member, i: number) => (
              <Link
                href={`${data.ui.detailBasePath}/${member.id}`}
                key={i}
                className="team-home-card [display:flex] [flex-direction:column] [align-items:center] [transition:transform_0.3s_ease] [cursor:pointer] [text-decoration:none] hover:[transform:translateY(-10px)]"
              >
                {/* Bordered Image Box (No border radius) */}
                <div className="team-home-img-wrap [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [display:flex]">
                  <div className="team-home-img-inner [width:100%] [height:280px] [overflow:hidden]">
                    {/* Note: since the actual images are missing, using fallback objectFit cover */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="team-home-img [width:100%] [height:100%] [object-fit:cover]"
                    />
                  </div>
                </div>
                {/* Text Below */}
                <div className="team-home-info [padding-top:20px] [text-align:center]">
                  <h4 className="team-home-name [font-size:1.25rem] [font-weight:700] text-text [margin-bottom:8px]">
                    {member.name}
                  </h4>
                  <p className="team-home-role [color:var(--color-accent)] [font-size:0.9rem] [font-weight:600] [margin:0]">
                    {member.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
