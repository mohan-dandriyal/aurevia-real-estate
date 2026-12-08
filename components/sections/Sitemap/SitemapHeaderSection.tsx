import type { SitemapHeaderData } from "@/type/section";
export default function SitemapHeaderSection({
  data,
}: {
  data: SitemapHeaderData;
}) {
  return (
    <div className="sitemap-header-container [text-align:center] [margin-bottom:32px]">
      <div className="sitemap-header-tagline section-kicker mb-3 justify-center">
        {data.tagline}
      </div>
      <h2 className="sitemap-header-title [margin-bottom:16px]">
        {data.title}
      </h2>
      <p className="sitemap-header-desc [color:var(--color-text-light)] [max-width:600px] [margin:0_auto] [line-height:1.6]">
        {data.description}
      </p>
    </div>
  );
}
