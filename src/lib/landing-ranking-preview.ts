import snapshot from "@/data/landing-ranking-preview.json";
import type { LandingRankingPreview } from "./ranking-catalog-types";

export function landingRankingPreview(): LandingRankingPreview {
  return snapshot as LandingRankingPreview;
}
