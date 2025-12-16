import type { Review, ReviewStats } from "./types";

export function calcReviewStats(reviews: Review[]): ReviewStats {
  const approved = reviews.filter((r) => r.status === "approved");

  const stats: ReviewStats = {
    average: 0,
    count: approved.length,
    stars: {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    },
  };

  if (approved.length === 0) {
    return stats;
  }

  let sum = 0;

  for (const { rating } of approved) {
    sum += rating;
    stats.stars[rating]++;
  }

  stats.average = Number((sum / approved.length).toFixed(2));

  return stats;
}
