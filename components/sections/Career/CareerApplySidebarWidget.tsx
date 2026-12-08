import type { CareerItem, CareerSidebarData } from "@/type/section";
import React from "react";

export default function CareerApplySidebarWidget({
  career,
  data,
}: {
  career: CareerItem;
  data: CareerSidebarData;
}) {
  return (
    <>
      <div className="apply-sidebar [flex:0_0_350px] [background-color:var(--color-surface)] [border-radius:8px] [padding:32px] [border:1px_solid_var(--color-border)] [position:sticky] [top:120px] [height:fit-content]">
        <div className="apply-sidebar-header [text-align:center] [margin-bottom:32px] [border-bottom:1px_solid_var(--color-border)] [padding-bottom:32px]">
          <div className="apply-sidebar-icon-wrap [width:80px] [height:80px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:inline-flex] [align-items:center] [justify-content:center] [margin-bottom:16px]">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
          </div>
          <h3 className="apply-sidebar-title [font-size:1.5rem] [margin-bottom:16px]">
            {career.title}
          </h3>

          <div className="apply-sidebar-meta [display:flex] [align-items:center] [justify-content:center] [gap:16px] [color:var(--color-text-light)] [font-size:0.9rem] [margin-bottom:24px]">
            <div className="apply-sidebar-meta-item [display:flex] [align-items:center] [gap:6px]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              {career.jobType}
            </div>
            <div className="apply-sidebar-meta-item [display:flex] [align-items:center] [gap:6px]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              {career.location}
            </div>
          </div>

          <p className="apply-sidebar-desc [color:var(--color-text-light)] [font-size:0.9rem] [line-height:1.6] [text-align:left]">
            {career.desc}
          </p>
        </div>

        <div className="apply-sidebar-info-list [display:flex] [flex-direction:column] [gap:24px]">
          {[
            {
              label: data.labels.department,
              value: career.department,
              icon: (
                <>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </>
              ),
            },
            {
              label: data.labels.jobType,
              value: career.jobType,
              icon: (
                <>
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </>
              ),
            },
            {
              label: data.labels.experience,
              value: career.experience,
              icon: (
                <>
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </>
              ),
            },
            {
              label: data.labels.education,
              value: career.education,
              icon: (
                <>
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </>
              ),
            },
            {
              label: data.labels.postedOn,
              value: career.postedOn,
              icon: (
                <>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </>
              ),
            },
            {
              label: data.labels.deadline,
              value: career.deadline,
              icon: (
                <>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </>
              ),
            },
          ].map((info, i) => (
            <div
              key={i}
              className="apply-sidebar-info-item [display:flex] [gap:16px]"
            >
              <div className="apply-sidebar-info-icon [color:var(--color-text-light)] [margin-top:4px]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  {info.icon}
                </svg>
              </div>
              <div>
                <div className="apply-sidebar-info-label [font-weight:600] [font-size:0.9rem] [margin-bottom:4px]">
                  {info.label}
                </div>
                <div className="apply-sidebar-info-value [color:var(--color-text-light)] [font-size:0.9rem]">
                  {info.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
