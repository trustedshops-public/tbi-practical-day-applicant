import { BadgeData, DiffResult } from "../types";

/**
 * Compares incoming badge data with the currently stored version
 * to determine whether the badge JS file needs to be regenerated.
 *
 * We only regenerate when user-visible fields change — not on every
 * timestamp update. This keeps CloudFront cache invalidations to a
 * minimum (they cost money and take time to propagate).
 *
 * TODO 2: Implement this function.
 *
 * Requirements:
 *   - Compare these fields: rating, ratingText, activeReviewCount, shopName
 *   - Do NOT trigger a regeneration for changes to: dataTimestamp, locale
 *     (locale changes require a separate migration process)
 *   - If `existing` is null (first time we see this shop), return
 *     hasChanges: true with changedFields: ["new shop"]
 *   - Return a DiffResult with:
 *     - hasChanges: true/false
 *     - changedFields: list of field names that differ
 *       (e.g. ["rating", "activeReviewCount"])
 */
export function diffBadgeData(
  incoming: BadgeData,
  existing: BadgeData | null
): DiffResult {
  // Your implementation here
  throw new Error("Not implemented");
}
