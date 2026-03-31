import { BadgeData } from "../../src/types";

export const STORED_BADGE_DATA: BadgeData = {
  shopId: "X1234567890",
  shopName: "TechStore Berlin",
  locale: "de_DE",
  rating: 4.75,
  ratingText: "EXCELLENT",
  activeReviewCount: 1400,
  dataTimestamp: "2026-03-30T05:00:00Z",
};

export const UPDATED_BADGE_DATA: BadgeData = {
  shopId: "X1234567890",
  shopName: "TechStore Berlin",
  locale: "de_DE",
  rating: 4.82,
  ratingText: "EXCELLENT",
  activeReviewCount: 1437,
  dataTimestamp: "2026-03-31T05:00:00Z",
};

export const IDENTICAL_BADGE_DATA: BadgeData = {
  ...STORED_BADGE_DATA,
  // Only dataTimestamp differs — should NOT trigger regeneration
  dataTimestamp: "2026-03-31T05:00:00Z",
};

export const NEW_SHOP_BADGE_DATA: BadgeData = {
  shopId: "X0987654321",
  shopName: "Fashion Hub London",
  locale: "en_GB",
  rating: 4.56,
  ratingText: "EXCELLENT",
  activeReviewCount: 892,
  dataTimestamp: "2026-03-31T05:00:00Z",
};
