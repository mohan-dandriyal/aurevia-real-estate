import type { BlogItem, BlogDetailData } from "@/type/section";
import React from "react";

export default function BlogDetailSection({
  blog,
  data,
}: {
  blog: BlogItem;
  data: BlogDetailData;
}) {
  return (
    <>
      <div className="blog-detail-wrapper min-w-0 rounded-lg border border-border bg-surface p-5 sm:p-7 lg:p-9">
        <div className="blog-detail-hero aspect-[1.55] [border-radius:8px] [overflow:hidden] [margin-bottom:32px]">
          <img
            src={blog.image}
            alt={blog.title}
            className="blog-detail-hero-img [width:100%] [height:100%] [object-fit:cover]"
          />
        </div>

        <div className="flex-responsive blog-detail-meta [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:24px] [color:var(--color-text-light)] [font-size:0.9rem] [margin-bottom:24px] [padding-bottom:24px] [border-bottom:1px_solid_var(--color-border)]">
          <div className="blog-detail-meta-item [display:flex] [align-items:center] [gap:8px]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            {data.authorPrefix} {blog.author}
          </div>
          <div className="blog-detail-meta-item [display:flex] [align-items:center] [gap:8px]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            {blog.date}
          </div>
          <div className="blog-detail-meta-item [display:flex] [align-items:center] [gap:8px]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            {blog.comments} {data.commentsLabel}
          </div>
        </div>

        <div className="blog-detail-content my-6 max-w-[70ch] text-base leading-relaxed text-text-light [&_p]:mb-4">
          <p className="blog-detail-paragraph [margin-bottom:24px]">
            {data.paragraph1}
          </p>

          {/* Blockquote */}
          <blockquote className="blog-detail-blockquote [margin:40px_0] [padding:40px] [background-color:var(--color-bg-alt)] [border-left:4px_solid_var(--color-accent)] [border-radius:0_8px_8px_0] [position:relative]">
            <div className="blog-detail-blockquote-icon [position:absolute] [top:20px] [left:20px] [color:var(--color-accent)] [opacity:0.2]">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"></path>
              </svg>
            </div>
            <p className="blog-detail-blockquote-text [font-size:1.25rem] [font-style:italic] [color:var(--color-text)] [line-height:1.6] [position:relative] [z-index:2] [padding-left:20px]">
              {blog.blockquote.text}
            </p>
            <div className="blog-detail-blockquote-author-area [margin-top:16px] [padding-left:20px]">
              <span className="btn-primary blog-detail-blockquote-author [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] hover:[background-color:var(--color-accent-hover)] hover:[transform:translateY(-2px)] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px] [padding:8px_16px] [font-size:0.8rem] [letter-spacing:0.05em]">
                {blog.blockquote.author}
              </span>
            </div>
          </blockquote>

          <p className="blog-detail-paragraph [margin-bottom:24px]">
            {data.paragraph2}
          </p>

          {/* Side by side images */}
          <div className="grid-responsive-2 blog-detail-extra-images [display:grid] [grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:24px] [margin-bottom:24px]">
            <img
              src={blog.extraImage1}
              alt={blog.extraImage1Alt}
              className="blog-detail-extra-img [width:100%] [border-radius:8px]"
            />
            <img
              src={blog.extraImage2}
              alt={blog.extraImage2Alt}
              className="blog-detail-extra-img [width:100%] [border-radius:8px]"
            />
          </div>

          <p>{data.paragraph3}</p>
        </div>
      </div>
    </>
  );
}
