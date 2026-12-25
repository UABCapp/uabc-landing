import MirageLanding from "@/components/mirage-landing/landing";
import { landingRankingPreview } from "@/lib/landing-ranking-preview";

export default function HomePage() {
  return <MirageLanding rankingPreview={landingRankingPreview()} />;
}
