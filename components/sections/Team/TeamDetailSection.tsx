"use client";

import { motion, useReducedMotion } from "motion/react";
import type { TeamItem, TeamDetailSettingsData } from "@/type/section";
import { FadeUp, ParallaxFrame, SplitHeading, Stagger, StaggerItem, ease } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

function SkillBar({ label, percent }: { label: string; percent: number }) {
  const reduce = !!useReducedMotion();
  return (
    <div className="skill-bar">
      <div className="skill-bar-label">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div
        className="skill-bar-track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.span
          className="skill-bar-fill"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: percent / 100 }}
          style={reduce ? { scaleX: percent / 100 } : undefined}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.3, ease }}
        />
      </div>
    </div>
  );
}

export default function TeamDetailSection({ member, data }: { member: TeamItem; data: TeamDetailSettingsData }) {
  if (!member) return null;

  const info = [
    { label: data.labels.phone, value: member.phone, href: member.phone ? `tel:${member.phone.replace(/\s+/g, "")}` : "" },
    { label: data.labels.email, value: member.email, href: member.email ? `mailto:${member.email}` : "" },
    { label: data.labels.website, value: member.website, href: member.website },
    { label: data.labels.experience, value: member.experience },
    { label: data.labels.availability, value: member.availability },
  ].filter((item) => item.value);

  const skills = [
    { label: data.skillLabels.construction, percent: member.skills.construction },
    { label: data.skillLabels.architecture, percent: member.skills.architecture },
    { label: data.skillLabels.interiorDesign, percent: member.skills.interiorDesign },
  ];

  return (
    <div className="section-shell">
      <div className="team-profile">
        <ParallaxFrame wipe="left" range={5} className="team-profile-photo">
          <HomeImage src={member.image} alt={member.name} sizes="(min-width: 900px) 40vw, 95vw" />
        </ParallaxFrame>

        <Stagger className="min-w-0" amount={0.2}>
          <FadeUp as="p" className="section-kicker">
            {data.rolePrefix} {member.role}
          </FadeUp>
          <SplitHeading text={member.name} className="section-heading mt-3" />
          <FadeUp as="p" className="mt-5 max-w-prose text-text-light">{member.bio}</FadeUp>
          <FadeUp>
            <dl className="team-profile-info">
              {info.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    {item.href ? (
                      <a href={item.href} className="hover:text-accent hover:underline">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>
          <FadeUp className="mt-6 flex flex-wrap gap-2">
            {data.socials.map((social) => {
              const href = member.socials[social as keyof TeamItem["socials"]];
              return (
                <a key={social} href={href} className="team-social" aria-label={`${member.name} on ${social}`}>
                  {social.charAt(0).toUpperCase()}
                </a>
              );
            })}
          </FadeUp>
        </Stagger>
      </div>

      <div className="team-profile-bottom">
        <Stagger className="min-w-0" gap={0.08}>
          <SplitHeading as="h3" text={data.aboutTitle} className="detail-subtitle" />
          <FadeUp as="p" className="mt-4 text-text-light">{data.aboutParagraph1}</FadeUp>
          <FadeUp as="p" className="mt-4 text-text-light">{data.aboutParagraph2}</FadeUp>
          {member.gallery.length > 0 && (
            <>
              <FadeUp as="p" className="section-kicker mt-8">{data.galleryTitle}</FadeUp>
              <ul className="team-profile-gallery">
                {member.gallery.map((img) => (
                  <StaggerItem as="li" key={img} lift className="group relative aspect-[1.2] overflow-hidden rounded-[var(--site-card-radius)] bg-bg-alt">
                    <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.08]">
                      <HomeImage src={img} alt={data.galleryAlt} sizes="(min-width: 768px) 20vw, 95vw" />
                    </div>
                  </StaggerItem>
                ))}
              </ul>
            </>
          )}
        </Stagger>

        <Stagger className="detail-sidebar-card min-w-0" gap={0.08}>
          <SplitHeading as="h3" text={data.skillsTitle} className="detail-subtitle" />
          <FadeUp as="p" className="mt-3 text-sm text-text-light">{data.skillsDescription}</FadeUp>
          <FadeUp className="mt-6 grid gap-6">
            {skills.map((skill) => (
              <SkillBar key={skill.label} {...skill} />
            ))}
          </FadeUp>
        </Stagger>
      </div>
    </div>
  );
}
