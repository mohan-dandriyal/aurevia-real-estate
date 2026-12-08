import type { QuoteHeaderData } from "@/type/section";
export default function QuoteHeaderSection({
  data,
}: {
  data: QuoteHeaderData;
}) {
  return (
    <div className="mb-[32px] text-center">
      <div className="section-kicker mb-3 justify-center">{data.tagline}</div>
      <h2 className="mb-[16px]">{data.title}</h2>
      <p className="mx-auto max-w-[500px] text-[var(--color-text-light)]">
        {data.description}
      </p>
    </div>
  );
}
