import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import Link from "next/link";
import type { CareerJobsData } from "@/type/section";
import { SectionHeader, Stagger, StaggerItem } from "@/components/common/Motion";

export default function CareerListSection({ data }: { data: CareerJobsData }) {
  return (
    <section className="bg-bg-alt section-space">
      <div className="section-shell">
        <SectionHeader kicker={data.ui.tagline} title={data.ui.title} />
        <Stagger as="ul" className="career-grid" gap={0.1}>
          {data.careers.map((job) => (
            <StaggerItem as="li" key={job.id} lift sheen className="career-list-job-card group">
              <div className="flex min-w-0 items-start gap-4">
                <span className="career-job-icon" aria-hidden="true">
                  <Briefcase size={21} className="transition-transform duration-500 group-hover:rotate-[-10deg]" />
                </span>
                <div className="min-w-0">
                  <p className="home-label">{job.department}</p>
                  <h3>{job.title}</h3>
                  <p className="career-job-desc">{job.desc}</p>
                </div>
              </div>

              <div className="career-job-footer">
                <ul className="career-job-meta">
                  <li>
                    <MapPin size={15} aria-hidden="true" />
                    {job.location}
                  </li>
                  <li>
                    <Briefcase size={15} aria-hidden="true" />
                    {job.jobType}
                  </li>
                </ul>
                <Link href={`${data.ui.detailBasePath}/${job.id}`} className="home-text-link group/apply">
                  {data.ui.applyText}
                  <span className="sr-only">: {job.title}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/apply:-translate-y-0.5 group-hover/apply:translate-x-0.5"
                  />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
