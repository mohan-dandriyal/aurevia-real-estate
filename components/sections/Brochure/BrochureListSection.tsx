import type { BrochureData } from "@/type/section";
import React from "react";

export default function BrochureListSection({ data }: { data: BrochureData }) {
  const brochures = data.brochures;
  return (
    <>
      <div className="brochure-list-grid grid gap-4 lg:grid-cols-2">
        {brochures.map((brochure, i: number) => (
          <div
            key={i}
            className="brochure-list-card grid overflow-hidden rounded-lg border border-border bg-surface min-[480px]:grid-cols-[.78fr_1fr]"
          >
            <div className="brochure-list-img-wrap aspect-[1.65] min-[480px]:aspect-auto min-[480px]:min-h-52">
              <img
                src={brochure.image}
                alt={brochure.title}
                className="brochure-list-img [width:100%] [height:100%] [object-fit:cover]"
              />
            </div>
            <div className="brochure-list-content flex flex-col justify-center p-5 sm:p-6">
              <h3 className="brochure-list-title mb-2 font-heading text-3xl font-medium leading-none">
                {brochure.title}
              </h3>
              <p className="brochure-list-desc [color:var(--color-text-light)] [font-size:0.9rem] [line-height:1.6] [margin-bottom:24px] [flex:1]">
                {brochure.desc}
              </p>
              <a
                href={brochure.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-hover brochure-list-btn inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-bronze transition-colors hover:bg-primary hover:text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                {data.downloadLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
