import type { BrochureIntroData } from "@/type/section";
export default function BrochureIntroSection({
  data,
}: {
  data: BrochureIntroData;
}) {
  return (
    <section className="brochure-intro-section bg-bg-light section-space">
      <div className="brochure-intro-container mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 sm:px-8 lg:grid-cols-[.85fr_1fr] lg:gap-12 lg:px-12">
        <div className="brochure-intro-text [flex:1]">
          <div className="brochure-intro-tagline section-kicker mb-3">
            {data.tagline}
          </div>
          <h2 className="brochure-intro-title [margin-bottom:24px]">
            {data.titleStart}
            <br />
            {data.titleEnd}
          </h2>
          <div className="heading-decorator [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px]">
            <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]" />
            <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]" />
          </div>
          <p className="brochure-intro-desc [color:var(--color-text-light)] [font-size:1.05rem] [line-height:1.8] [max-width:500px]">
            {data.description}
          </p>
        </div>
        <div className="brochure-intro-img-col [flex:1] [position:relative] [display:flex] [justify-content:center]">
          <div className="brochure-intro-bg-circle [position:absolute] [top:50%] [left:50%] [transform:translate(-50%,_-50%)] [width:100%] [aspect-ratio:1_/_1] [background-color:rgba(var(--accent-rgb),0.05)] [border-radius:50%] [z-index:0]" />
          <img
            src={data.image}
            alt={data.imageAlt}
            className="brochure-intro-img [width:80%] [position:relative] [z-index:1] [border-radius:8px] [box-shadow:0_20px_40px_rgba(0,0,0,0.1)]"
          />
        </div>
      </div>
    </section>
  );
}
