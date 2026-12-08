"use client";
import type { SitemapGroup } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function SitemapListSection({
  sitemapGroups,
}: {
  sitemapGroups: SitemapGroup[];
}) {
  return (
    <>
      <div className="sitemap-list-grid mx-auto grid max-w-[1200px] gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sitemapGroups.map((group, index: number) => (
          <div
            key={index}
            className="sitemap-group-card [background-color:var(--color-surface)] [border-radius:8px] [padding:32px] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)] [border:1px_solid_var(--color-border)] [display:flex] [flex-direction:column]"
          >
            <div className="sitemap-group-icon-wrap [width:48px] [height:48px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [margin-bottom:20px]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {index === 0 && (
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                )}
                {index === 1 && (
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                )}
                {index === 2 && (
                  <>
                    {" "}
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>{" "}
                  </>
                )}
                {index === 3 && (
                  <>
                    {" "}
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>{" "}
                  </>
                )}
                {index === 4 && (
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                )}
                {index > 4 && <circle cx="12" cy="12" r="10" />}
              </svg>
            </div>

            <h3 className="sitemap-group-title [font-size:1.25rem] [margin-bottom:20px]">
              {group.title}
            </h3>

            <ul className="sitemap-group-list [list-style:none] [padding:0] [margin:0] [display:flex] [flex-direction:column] [gap:12px]">
              {group.links.map((link, i: number) => (
                <li key={i}>
                  <Link
                    href={link.url}
                    className="sitemap-group-link [display:flex] [align-items:center] [gap:8px] [color:var(--color-text-light)] [text-decoration:none] [font-size:0.95rem] [transition:color_0.2s] hover:[color:var(--color-accent)]"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="2"
                    >
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
