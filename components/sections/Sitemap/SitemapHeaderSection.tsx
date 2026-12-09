import type { SitemapHeaderData } from "@/type/section";
import { SectionHeader } from "@/components/common/Motion";

export default function SitemapHeaderSection({ data }: { data: SitemapHeaderData }) {
  return <SectionHeader kicker={data.tagline} title={data.title} description={data.description} />;
}
