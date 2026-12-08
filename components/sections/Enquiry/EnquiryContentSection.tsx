import type { EnquiryIntroData } from "@/type/section";
export default function EnquiryContentSection({
  data,
}: {
  data: EnquiryIntroData;
}) {
  return (
    <div className="enquiry-content-wrapper min-w-0 overflow-hidden border border-border bg-bg-alt p-6 text-text sm:p-8 lg:p-10">
      <div className="enquiry-content-tagline section-kicker mb-3">
        <span className="enquiry-content-tagline-icon [color:var(--color-accent)] [opacity:0.5]" />
        {data.tagline}
      </div>
      <h2 className="enquiry-content-title mb-6">
        {data.titleStart}
        <br />
        {data.titleMiddle}{" "}
        <span className="enquiry-content-title-highlight text-[var(--color-accent)]">
          {data.titleHighlight}
        </span>
      </h2>
      <p className="enquiry-content-desc my-5 max-w-prose text-sm leading-relaxed text-text-light">
        {data.description1}
        <br />
        <br />
        {data.description2}
      </p>
      <div className="enquiry-content-img-wrapper aspect-[1.45] overflow-hidden rounded-2xl bg-primary">
        <img
          src={data.image}
          alt={data.imageAlt}
          className="enquiry-content-img [width:100%] [height:100%] [object-fit:cover]"
        />
      </div>
    </div>
  );
}
