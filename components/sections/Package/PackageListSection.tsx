import type { PackageData } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function PackageListSection({ data }: { data: PackageData }) {
  const packages = data.packages;
  return (
    <>
      <section className="pkg-section bg-bg-light section-space">
        <div className="section-container section-shell">
          <div className="pkg-header mb-8 border-b border-border pb-6 text-left">
            <div className="pkg-subtitle section-kicker mb-3">
              {data.ui.subtitle}
            </div>
            <h2 className="pkg-title max-w-prose">{data.ui.title}</h2>
            <div className="heading-decorator hidden">
              <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div>
              <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div>
            </div>
          </div>

          <div className="pkg-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, i: number) => (
              <div
                key={i}
                className={`pkg-card overflow-hidden rounded-lg p-6 lg:p-8 ${pkg.recommended ? "pkg-card-recommended [background-color:var(--color-accent-soft)] [color:var(--color-text)] [box-shadow:0_20px_40px_rgba(0,0,0,0.1)] [border:none]" : "pkg-card-normal [background-color:var(--color-surface)] [color:var(--color-text)] [box-shadow:0_10px_30px_rgba(0,0,0,0.05)] [border:1px_solid_var(--color-border)]"}`}
              >
                {/* Decorative dots background for recommended */}
                {pkg.recommended && <div className="pkg-dots-bg hidden"></div>}

                <div className="pkg-content flex h-full flex-col">
                  <h3
                    className={`pkg-name [font-size:1.25rem] [margin-bottom:32px] [padding-bottom:16px] [display:inline-block] ${pkg.recommended ? "pkg-name-recommended [border-bottom:2px_solid_var(--color-border)]" : "pkg-name-normal [border-bottom:2px_solid_var(--color-border)]"}`}
                  >
                    {pkg.name}
                  </h3>

                  <div className="pkg-price-wrap mb-6 flex flex-wrap items-baseline gap-2 border-b border-border pb-4">
                    <span className="pkg-price font-heading text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-none">
                      {data.ui.priceFormat.replace("{price}", String(pkg.price))}
                    </span>
                    <span
                      className={`pkg-period [font-size:0.9rem] ${pkg.recommended ? "pkg-period-recommended [color:var(--color-text-light)]" : "pkg-period-normal [color:var(--color-text-light)]"}`}
                    >
                      {data.ui.periodSuffix}
                    </span>
                  </div>

                  <ul className="pkg-features mb-6 grid flex-1 gap-3">
                    {pkg.features.map((feat: string, j: number) => (
                      <li
                        key={j}
                        className={`pkg-feature-item [display:flex] [align-items:center] [gap:12px] [font-size:0.95rem] ${pkg.recommended ? "pkg-feature-recommended [color:var(--color-text-light)]" : "pkg-feature-normal [color:var(--color-text-light)]"}`}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="var(--color-accent)"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={data.ui.chooseUrl}
                    className="pkg-choose-btn btn-primary mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
                  >
                    {data.ui.chooseText}{" "}
                    <span className="[margin-left:8px]">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
