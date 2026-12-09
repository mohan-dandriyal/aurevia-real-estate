import type { EnquiryFeaturesData } from "@/type/section";
import FeatureStrip from "../Common/FeatureStrip";

export default function EnquiryFeaturesSection({ data }: { data: EnquiryFeaturesData }) {
  return <FeatureStrip features={data.features} />;
}
