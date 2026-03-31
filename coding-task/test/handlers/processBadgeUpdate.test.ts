import { describe, it, expect, beforeEach } from "vitest";
import { handleProcessBadgeUpdate } from "../../src/handlers/processBadgeUpdate";
import { MockBadgeDataStore, createSeededStore } from "../../src/services/mockBadgeDataStore";
import { MockBadgeFileStore } from "../../src/services/mockBadgeFileStore";
import { MockCloudFrontClient } from "../../src/services/mockCloudFrontClient";
import { createSqsEvent, createMalformedSqsEvent } from "../fixtures/sqsEvent";
import { UPDATED_BADGE_DATA, IDENTICAL_BADGE_DATA, NEW_SHOP_BADGE_DATA } from "../fixtures/badgeData";

describe("processBadgeUpdate handler", () => {
  let store: MockBadgeDataStore;
  let fileStore: MockBadgeFileStore;
  let cdn: MockCloudFrontClient;

  beforeEach(() => {
    // Store is pre-seeded with stale data for X1234567890
    store = createSeededStore();
    fileStore = new MockBadgeFileStore();
    cdn = new MockCloudFrontClient();
  });

  it("regenerates badge when data has changed", async () => {
    const event = createSqsEvent(UPDATED_BADGE_DATA);

    const result = await handleProcessBadgeUpdate(event, { store, fileStore, cdn });

    expect(result.updated).toBe(1);
    expect(result.skipped).toBe(0);
    expect(fileStore.files.has("X1234567890")).toBe(true);
    expect(cdn.invalidations).toHaveLength(1);
    expect(cdn.invalidations[0].paths).toContain("/badge/X1234567890.js");
  });

  it("skips regeneration when data is unchanged", async () => {
    const event = createSqsEvent(IDENTICAL_BADGE_DATA);

    const result = await handleProcessBadgeUpdate(event, { store, fileStore, cdn });

    expect(result.updated).toBe(0);
    expect(result.skipped).toBe(1);
    expect(fileStore.files.size).toBe(0);
    expect(cdn.invalidations).toHaveLength(0);
  });

  // ─── TODO: Write the following tests ────────────────────────────

  // TODO 9a: Test that a new shop (not in store) triggers regeneration
  //   - Use NEW_SHOP_BADGE_DATA (shop X0987654321 is not in the seeded store)
  //   - Expect updated: 1, and the store should now contain the new data

  // TODO 9b: Test graceful handling of malformed JSON
  //   - Use createMalformedSqsEvent("not json")
  //   - Should not throw
  //   - Expect errors: 1

  // TODO 9c: Test batch processing with mixed records
  //   - Send a batch with UPDATED_BADGE_DATA + IDENTICAL_BADGE_DATA
  //   - Expect updated: 1, skipped: 1
});
