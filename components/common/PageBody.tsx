import type { ReactNode } from "react";
import { shell } from "@/components/sections/Home/HomeStyles";

export const editorialGrid =
  "grid items-start gap-6 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)] lg:gap-10";
export const splitGrid =
  "grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-5";

export default function PageBody({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className="interior-section bg-bg-light section-space">
      <div className={`${shell} ${className}`}>{children}</div>
    </section>
  );
}
