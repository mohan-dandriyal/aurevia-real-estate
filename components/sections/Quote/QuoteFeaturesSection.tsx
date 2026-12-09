import { Handshake } from "lucide-react";
import type { QuoteFeaturesData } from "@/type/section";
import FeatureStrip from "../Common/FeatureStrip";

export default function QuoteFeaturesSection({ data }: { data: QuoteFeaturesData }) {
  return <FeatureStrip features={data.features} fallbackIcon={Handshake} />;
}
