"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { BlogListingData } from "@/type/section";
import { Stagger, StaggerItem } from "@/components/common/Motion";
import HomeImage from "../Home/HomeImage";

export default function BlogListSection({ data }: { data: BlogListingData }) {
  const { blogs, ui } = data;
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(blogs.length / ui.itemsPerPage) || 1;
  const visible = blogs.slice((page - 1) * ui.itemsPerPage, page * ui.itemsPerPage);

  return (
    <div className="min-w-0 flex-1">
      <Stagger key={page} as="ul" className="journal-list grid gap-5" gap={0.1} amount={0.05}>
        {visible.map((blog) => (
          <StaggerItem as="li" key={blog.id} lift sheen className="rounded-[var(--site-card-radius)]">
            <article className="journal-entry group overflow-hidden border border-border bg-surface">
              <Link
                href={`${ui.detailBasePath}/${blog.id}`}
                aria-label={blog.title}
                tabIndex={-1}
                className="relative block aspect-[1.45] overflow-hidden bg-bg-alt"
              >
                <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.07]">
                  <HomeImage src={blog.image} sizes="(max-width: 639px) 95vw, 60vw" />
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-5 lg:p-7">
                <p className="home-label flex flex-wrap gap-x-3 gap-y-1">
                  <span>
                    {ui.byLabel} {blog.author}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{blog.date}</span>
                </p>
                <h2 className="journal-entry-title my-3">
                  <Link href={`${ui.detailBasePath}/${blog.id}`} className="hover:underline hover:underline-offset-4">
                    {blog.title}
                  </Link>
                </h2>
                <p className="mb-5 max-w-prose text-sm leading-relaxed text-text-light">{blog.excerpt}</p>
                <Link
                  href={`${ui.detailBasePath}/${blog.id}`}
                  className="home-text-link group/link mt-auto"
                  aria-label={`${ui.readMoreText}: ${blog.title}`}
                >
                  {ui.readMoreText}
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      {pageCount > 1 && (
        <nav aria-label={ui.paginationLabel} className="inner-pagination !justify-start">
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              type="button"
              key={index}
              aria-current={page === index + 1 ? "page" : undefined}
              onClick={() => setPage(index + 1)}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
          <button type="button" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
            {ui.nextPageLabel}
          </button>
        </nav>
      )}
    </div>
  );
}
