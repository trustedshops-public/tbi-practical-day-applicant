import { BadgeData, BadgeDataStore } from "../types";

/**
 * In-memory mock of the RDS badge data store.
 *
 * In production this would be a PostgreSQL client. For the exercise,
 * data lives in a Map. You don't need to modify this file.
 *
 * The store is pre-seeded with one shop's data so we can test
 * the "data changed" vs "data unchanged" paths.
 */
export class MockBadgeDataStore implements BadgeDataStore {
  public readonly data: Map<string, BadgeData>;

  constructor(seed: BadgeData[] = []) {
    this.data = new Map(seed.map((d) => [d.shopId, d]));
  }

  async get(shopId: string): Promise<BadgeData | null> {
    return this.data.get(shopId) ?? null;
  }

  async put(badgeData: BadgeData): Promise<void> {
    this.data.set(badgeData.shopId, badgeData);
  }
}

/**
 * Pre-seeded store with stale data for X1234567890 (rating 4.75, not 4.82)
 * so the diff logic should detect a change.
 */
export function createSeededStore(): MockBadgeDataStore {
  return new MockBadgeDataStore([
    {
      shopId: "X1234567890",
      shopName: "TechStore Berlin",
      locale: "de_DE",
      rating: 4.75,
      ratingText: "EXCELLENT",
      activeReviewCount: 1400,
      dataTimestamp: "2026-03-30T05:00:00Z",
    },
  ]);
}
