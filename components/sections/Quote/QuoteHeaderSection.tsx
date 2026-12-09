import type { QuoteHeaderData } from "@/type/section";
import { SectionHeader } from "@/components/common/Motion";

export default function QuoteHeaderSection({ data }: { data: QuoteHeaderData }) {
  return <SectionHeader kicker={data.tagline} title={data.title} description={data.description} />;
}
