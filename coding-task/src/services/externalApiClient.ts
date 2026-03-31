import { ExternalShopReviewData } from "../types";

/**
 * Mock external review aggregation API client.
 *
 * In production this calls a third-party HTTP API. For the exercise,
 * it returns static data. You don't need to modify this file.
 */

const MOCK_RESPONSES: Map<string, ExternalShopReviewData> = new Map([
  [
    "X1234567890",
    {
      tsId: "X1234567890",
      shop_info: {
        displayName: "TechStore Berlin",
        targetMarketUrl: "https://www.trustedshops.de/bewertung/info_X1234567890.html",
        languageISO: "de_DE",
      },
      qualityIndicators: {
        reviewIndicator: {
          overallMark: 4.82,
          overallMarkDescription: "EXCELLENT",
          activeReviewCount: 1437,
          totalReviewCount: 1802,
        },
      },
      lastUpdated: "2026-03-31T05:00:00Z",
    },
  ],
  [
    "X0987654321",
    {
      tsId: "X0987654321",
      shop_info: {
        displayName: "Fashion Hub London",
        languageISO: "en_GB",
      },
      qualityIndicators: {
        reviewIndicator: {
          overallMark: 4.56,
          overallMarkDescription: "EXCELLENT",
          activeReviewCount: 892,
          totalReviewCount: 1105,
        },
      },
      lastUpdated: "2026-03-31T05:00:00Z",
    },
  ],
  [
    "X1111111111",
    {
      tsId: "X1111111111",
      shop_info: {
        displayName: "Möbel & Mehr",
        languageISO: "de_DE",
      },
      qualityIndicators: {
        reviewIndicator: {
          overallMark: 3.21,
          overallMarkDescription: "FAIR",
          activeReviewCount: 214,
          totalReviewCount: 310,
        },
      },
      lastUpdated: "2026-03-31T05:00:00Z",
    },
  ],
]);

const SHOP_IDS = Array.from(MOCK_RESPONSES.keys());

export async function fetchAllShopIds(): Promise<string[]> {
  return SHOP_IDS;
}

export async function fetchShopReviewData(
  shopId: string
): Promise<ExternalShopReviewData | null> {
  await new Promise((resolve) => setTimeout(resolve, 5));
  return MOCK_RESPONSES.get(shopId) ?? null;
}
