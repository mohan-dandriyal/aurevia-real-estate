import type { CareerJobsData } from "@/type/section";
import { Briefcase, MapPin } from "lucide-react";
import Link from "next/link";

export default function CareerListSection({ data }: { data: CareerJobsData }) {
  return (
    <section className="career-list-section bg-bg-alt section-space">
      <div className="section-shell">
        <header className="mb-7 border-b border-border pb-6">
          <p className="section-kicker mb-3">{data.ui.tagline}</p>
          <h2>{data.ui.title}</h2>
        </header>

        <ul className="grid gap-4 lg:grid-cols-2">
          {data.careers.map((job) => (
            <li
              key={job.id}
              className="career-list-job-card flex min-w-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-5 sm:p-7"
            >
              <div className="flex min-w-0 items-start gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Briefcase size={23} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-text-light">{job.desc}</p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-light">
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={16} className="shrink-0" aria-hidden="true" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Briefcase size={16} className="shrink-0" aria-hidden="true" />
                    {job.jobType}
                  </span>
                </div>

                <Link
                  href={`${data.ui.detailBasePath}/${job.id}`}
                  className="btn-secondary inline-flex shrink-0 items-center rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent whitespace-nowrap"
                >
                  {data.ui.applyText}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
