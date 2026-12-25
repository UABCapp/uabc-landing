export type LandingRankingTeacher = {
  id: string;
  name: string;
  rating_10: number;
  rating_count: number;
};

export type LandingRankingPreview = Record<"Tijuana" | "Mexicali" | "Ensenada", LandingRankingTeacher[]>;
