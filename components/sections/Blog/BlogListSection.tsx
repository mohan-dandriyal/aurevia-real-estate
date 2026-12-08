"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogListingData } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { imageZoom } from "../Home/HomeStyles";

export default function BlogListSection({ data }: { data: BlogListingData }) {
  const { blogs, ui } = data;
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(blogs.length / ui.itemsPerPage) || 1;
  const visible = blogs.slice(
    (page - 1) * ui.itemsPerPage,
    page * ui.itemsPerPage,
  );

  return (
    <div className="min-w-0 flex-1">
      <div key={page} className="journal-list grid gap-4">
        {visible.map((blog, index) => (
          <Reveal
            key={blog.id}
            image
            delay={Math.min(index * 0.07, 0.21)}
            className="h-full"
          >
            <article className="journal-entry overflow-hidden border border-border bg-surface">
              <Link
                href={`${ui.detailBasePath}/${blog.id}`}
                aria-label={blog.title}
                className={`group relative block overflow-hidden bg-bg-alt aspect-[1.45]`}
              >
                <Photo
                  src={blog.image}
                  alt=""
                  sizes="(max-width: 639px) 95vw, 60vw"
                  className={imageZoom}
                />
              </Link>
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-bronze">
                  <span>
                    {ui.byLabel} {blog.author}
                  </span>
                  <span>{blog.date}</span>
                </div>
                <h2 className="my-3 journal-entry-title">
                  <Link
                    href={`${ui.detailBasePath}/${blog.id}`}
                    className="hover:text-bronze"
                  >
                    {blog.title}
                  </Link>
                </h2>
                <p className="mb-4 max-w-prose text-sm leading-relaxed text-text-light">
                  {blog.excerpt}
                </p>
                <Link
                  href={`${ui.detailBasePath}/${blog.id}`}
                  className="mt-auto inline-flex items-center gap-2 border-t border-border pt-3 text-sm font-bold text-accent"
                >
                  {ui.readMoreText} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {pageCount > 1 && (
        <nav aria-label={data.ui.paginationLabel} className="mt-6 flex gap-2">
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              type="button"
              key={index}
              aria-current={page === index + 1 ? "page" : undefined}
              onClick={() => setPage(index + 1)}
              className="size-10 rounded-full border border-border bg-surface text-sm font-bold aria-[current=page]:bg-accent aria-[current=page]:text-white"
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
          <button
            type="button"
            disabled={page === pageCount}
            onClick={() => setPage(page + 1)}
            className="size-10 rounded-full border border-border bg-surface disabled:opacity-40"
          >
            {ui.nextPageLabel}
          </button>
        </nav>
      )}
    </div>
  );
}
