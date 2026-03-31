import { BadgeData, ExternalShopReviewData } from "../types";

/**
 * Transforms raw external API data into our normalized BadgeData model.
 *
 * The external API response has a nested, inconsistently-named structure.
 * This function flattens and normalizes it into the shape we store in RDS
 * and use to generate badge JS files.
 *
 * TODO 1: Implement this function.
 *
 * Requirements:
 *   - Map tsId → shopId
 *   - Map shop_info.displayName → shopName
 *   - Map shop_info.languageISO → locale
 *   - Map qualityIndicators.reviewIndicator.overallMark → rating
 *     (round to 2 decimal places)
 *   - Map qualityIndicators.reviewIndicator.overallMarkDescription → ratingText
 *   - Map qualityIndicators.reviewIndicator.activeReviewCount → activeReviewCount
 *   - Map lastUpdated → dataTimestamp
 *
 * Edge cases to handle:
 *   - If overallMark has more than 2 decimal places, round it
 *     (e.g. 4.8199999 → 4.82)
 *   - If displayName is an empty string, throw an Error with a message
 *     including the shop ID
 */
export function transformToBadgeData(
  external: ExternalShopReviewData
): BadgeData {
  // Your implementation here
  throw new Error("Not implemented");
}
