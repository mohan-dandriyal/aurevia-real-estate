"use client";
import type { TeamItem, TeamDetailSettingsData } from "@/type/section";
import React from "react";

export default function TeamDetailSection({
  member,
  data,
}: {
  member: TeamItem;
  data: TeamDetailSettingsData;
}) {
  if (!member) return null;

  const info = [
    { label: data.labels.phone, value: member.phone },
    { label: data.labels.email, value: member.email },
    { label: data.labels.website, value: member.website },
    { label: data.labels.experience, value: member.experience },
    { label: data.labels.availability, value: member.availability },
  ];
  const skills = [
    {
      label: data.skillLabels.construction,
      percent: member.skills.construction,
    },
    {
      label: data.skillLabels.architecture,
      percent: member.skills.architecture,
    },
    {
      label: data.skillLabels.interiorDesign,
      percent: member.skills.interiorDesign,
    },
  ];

  return (
    <div className="section-container section-shell">
      <div className="team-detail-container grid items-stretch gap-4 lg:grid-cols-[.85fr_1.15fr] lg:gap-7">
        <div className="team-detail-left [flex:0_0_450px]">
          <div className="team-detail-img-wrap mx-auto w-full max-w-[300px] aspect-[6/5] [border-radius:4px] [overflow:hidden]">
            <img
              src={member.image}
              alt={member.name}
              className="team-detail-img [width:100%] [height:100%] [object-fit:cover]"
            />
          </div>
        </div>
        <div className="team-detail-right [flex:1] [padding-top:20px]">
          <h1 className="team-detail-name [font-size:3rem] [margin-bottom:8px]">
            {member.name}
          </h1>
          <div className="team-detail-role [color:var(--color-text-light)] [font-size:1rem] [margin-bottom:32px]">
            {data.rolePrefix} {member.role}
          </div>
          <p className="team-detail-bio [color:var(--color-text-light)] [line-height:1.8] [margin-bottom:24px] [font-size:1.05rem]">
            {member.bio}
          </p>
          <div className="team-detail-info-list [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:24px]">
            {info.map((item, i) => (
              <div
                key={i}
                className="team-detail-info-item [display:flex] [align-items:center]"
              >
                <div className="team-detail-info-label [width:150px] [font-weight:600] [color:var(--color-text)]">
                  {item.label}:
                </div>
                <div className="team-detail-info-val [color:var(--color-text-light)]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
          <div className="team-detail-social [display:flex] [gap:12px]">
            {data.socials.map((social) => {
              const socialKey = social as keyof TeamItem["socials"];
              return (
                <a
                  key={social}
                  href={member.socials[socialKey]}
                  className="button-hover team-detail-social-btn [width:40px] [height:40px] [border-radius:50%] [background-color:var(--color-bg-alt)] [display:flex] [align-items:center] [justify-content:center] [color:var(--color-text-light)] [transition:all_0.3s_ease] [text-decoration:none] hover:[background-color:var(--color-accent)] hover:[color:#fff]"
                >
                  <div className="[font-size:12px]">
                    {social.charAt(0).toUpperCase()}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-responsive team-detail-bottom [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:32px]">
        <div className="team-detail-bottom-left [flex:1]">
          <h3 className="team-detail-subtitle [font-size:1.5rem] [margin-bottom:24px]">
            {data.aboutTitle}
          </h3>
          <p className="team-detail-desc [color:var(--color-text-light)] [line-height:1.8] [margin-bottom:24px]">
            {data.aboutParagraph1}
          </p>
          <p className="team-detail-desc [color:var(--color-text-light)] [line-height:1.8] [margin-bottom:24px]">
            {data.aboutParagraph2}
          </p>
          {member.gallery.length > 0 && (
            <>
              <h3 className="team-detail-subtitle [font-size:1.5rem] [margin-bottom:24px]">
                {data.galleryTitle}
              </h3>
              <div className="grid-responsive-3 [display:grid] [grid-template-columns:repeat(3,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:16px]">
                {member.gallery.map((img: string, i: number) => (
                  <div
                    key={i}
                    className="team-detail-gallery-item [height:200px] [overflow:hidden]"
                  >
                    <img
                      src={img}
                      alt={data.galleryAlt}
                      className="team-detail-img [width:100%] [height:100%] [object-fit:cover]"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="team-detail-bottom-right [flex:0_0_450px]">
          <h3 className="team-detail-subtitle [font-size:1.5rem] [margin-bottom:24px]">
            {data.skillsTitle}
          </h3>
          <p className="team-detail-desc [color:var(--color-text-light)] [line-height:1.8] [margin-bottom:32px]">
            {data.skillsDescription}
          </p>
          <div className="team-detail-skills [display:flex] [flex-direction:column] [gap:32px]">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="team-detail-skill-header [display:flex] [justify-content:space-between] [margin-bottom:12px] [font-weight:600]">
                  <span>{skill.label}</span>
                  <span>{skill.percent}%</span>
                </div>
                <svg
                  viewBox="0 0 100 6"
                  preserveAspectRatio="none"
                  className="team-detail-skill-bar-bg [height:6px] [width:100%]"
                  aria-hidden="true"
                >
                  <rect
                    x="0"
                    y="0"
                    width="100"
                    height="6"
                    fill="var(--color-bg-alt)"
                  />
                  <rect
                    x="0"
                    y="0"
                    width={skill.percent}
                    height="6"
                    fill="var(--color-accent)"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
