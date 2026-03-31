import { describe, it, expect } from "vitest";
import { diffBadgeData } from "../../src/services/badgeDiff";
import {
  STORED_BADGE_DATA,
  UPDATED_BADGE_DATA,
  IDENTICAL_BADGE_DATA,
  NEW_SHOP_BADGE_DATA,
} from "../fixtures/badgeData";

describe("diffBadgeData", () => {
  it("detects changes when rating and reviewCount differ", () => {
    const result = diffBadgeData(UPDATED_BADGE_DATA, STORED_BADGE_DATA);

    expect(result.hasChanges).toBe(true);
    expect(result.changedFields).toContain("rating");
    expect(result.changedFields).toContain("activeReviewCount");
  });

  it("returns no changes when only dataTimestamp differs", () => {
    const result = diffBadgeData(IDENTICAL_BADGE_DATA, STORED_BADGE_DATA);

    expect(result.hasChanges).toBe(false);
    expect(result.changedFields).toHaveLength(0);
  });

  it("treats null existing data as a new shop", () => {
    const result = diffBadgeData(NEW_SHOP_BADGE_DATA, null);

    expect(result.hasChanges).toBe(true);
    expect(result.changedFields).toContain("new shop");
  });

  // ─── TODO: Write the following tests ────────────────────────────

  // TODO 7a: Test that shopName changes are detected
  //   - Create a BadgeData with a different shopName but same rating/count
  //   - Expect hasChanges: true, changedFields to contain "shopName"

  // TODO 7b: Test that locale changes are NOT detected
  //   - Create a BadgeData with a different locale but same visible fields
  //   - Expect hasChanges: false
});
